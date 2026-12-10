// Tạo dữ liệu mẫu: 1 admin, 4 chuyên khoa, 3 bác sĩ, khung giờ 7 ngày tới
require('dotenv').config();
const bcrypt = require('bcryptjs');
const { query, transaction } = require('./db');
const articles = require('./seed-articles');
const { ensureSchema } = require('./ensure-schema');

// Ngày theo giờ máy (tránh lệch múi giờ của toISOString)
function localISO(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

// Chia khoảng giờ thành các khung 30 phút: [['08:00','08:30'], ...]
function halfHourSlots(from, to) {
  const toMin = (t) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3));
  const fmt = (m) => String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
  const out = [];
  for (let m = toMin(from); m + 30 <= toMin(to); m += 30) out.push([fmt(m), fmt(m + 30)]);
  return out;
}

async function addUser(full_name, email, hash, role) {
  const exist = await query('SELECT id FROM users WHERE email = @email', { email });
  if (exist.length) return null;
  const rows = await query(
    'INSERT INTO users (full_name, email, password_hash, role) OUTPUT INSERTED.id VALUES (@full_name, @email, @hash, @role)',
    { full_name, email, hash, role }
  );
  return rows[0].id;
}

async function main() {
  await ensureSchema(); // tạo các bảng mới nếu chưa có
  const hash = await bcrypt.hash('123456', 10);
  await addUser('Quản trị viên', 'admin@clinic.com', hash, 'admin');

  const specialties = [
    ['Nội tổng quát', 'Khám và điều trị các bệnh nội khoa thông thường'],
    ['Nhi khoa', 'Khám và chăm sóc sức khỏe trẻ em'],
    ['Da liễu', 'Điều trị các bệnh về da, tóc, móng'],
    ['Tai Mũi Họng', 'Khám và điều trị bệnh tai, mũi, họng']
  ];
  for (const [name, description] of specialties) {
    await query(
      'IF NOT EXISTS (SELECT 1 FROM specialties WHERE name = @name) INSERT INTO specialties (name, description) VALUES (@name, @description)',
      { name, description }
    );
  }
  const sp = await query('SELECT id FROM specialties ORDER BY id');

  const doctors = [
    ['BS. Nguyễn Văn An', 'bsan@clinic.com', sp[0].id, 12],
    ['BS. Trần Thị Bình', 'bsbinh@clinic.com', sp[1].id, 8],
    ['BS. Lê Minh Châu', 'bschau@clinic.com', sp[2].id, 10]
  ];
  for (const [name, email, specialty_id, exp] of doctors) {
    const userId = await addUser(name, email, hash, 'doctor');
    if (userId) {
      await query(
        'INSERT INTO doctors (user_id, specialty_id, bio, experience_years) VALUES (@uid, @sid, @bio, @exp)',
        { uid: userId, sid: specialty_id, bio: 'Bác sĩ giàu kinh nghiệm, tận tâm với bệnh nhân.', exp }
      );
    }
  }

  // Làm mới lịch trống từ hôm nay (giữ nguyên các khung đã có lịch hẹn)
  await query(`DELETE FROM schedules WHERE is_booked = 0 AND work_date >= CAST(GETDATE() AS date)
               AND id NOT IN (SELECT schedule_id FROM appointments)`);

  // 30 ngày tới (trừ Chủ nhật), mỗi 30 phút: sáng 8h-11h30, chiều 13h30-17h
  const docs = await query('SELECT id FROM doctors');
  const slots = [...halfHourSlots('08:00', '11:30'), ...halfHourSlots('13:30', '17:00')];
  const dates = [];
  for (let i = 0; i < 30; i++) {
    const d = new Date();
    d.setDate(d.getDate() + i);
    if (d.getDay() !== 0) dates.push(localISO(d));
  }
  await transaction(async (q) => {
    for (const doc of docs) {
      for (const date of dates) {
        for (const [start, end] of slots) {
          await q(
            `IF NOT EXISTS (SELECT 1 FROM schedules WHERE doctor_id = @did AND work_date = @date AND start_time = @start)
               INSERT INTO schedules (doctor_id, work_date, start_time, end_time) VALUES (@did, @date, @start, @end)`,
            { did: doc.id, date, start, end }
          );
        }
      }
    }
  });
  console.log(`Đã tạo lịch: ${dates.length} ngày x ${slots.length} khung giờ x ${docs.length} bác sĩ.`);

  // Bảng bài viết (tạo nếu chưa có) + bài mẫu
  await query(`IF OBJECT_ID('articles', 'U') IS NULL
CREATE TABLE articles (
  id INT IDENTITY(1,1) PRIMARY KEY,
  category VARCHAR(10) NOT NULL CHECK (category IN ('drug', 'herb', 'disease', 'body')),
  title NVARCHAR(200) NOT NULL,
  summary NVARCHAR(500) NULL,
  content NVARCHAR(MAX) NOT NULL,
  author NVARCHAR(100) NULL,
  image_url NVARCHAR(500) NULL,
  icon NVARCHAR(10) NULL,
  updated_at DATE NOT NULL DEFAULT CAST(GETDATE() AS date)
);
`);
  for (const a of articles) {
    await query(
      `IF NOT EXISTS (SELECT 1 FROM articles WHERE title = @title)
         INSERT INTO articles (category, title, summary, content, author, icon, updated_at)
         VALUES (@category, @title, @summary, @content, @author, @icon, @date)`,
      a
    );
  }
  console.log(`Đã tạo ${articles.length} bài viết mẫu.`);

  // Danh mục thuốc mẫu + tồn kho ban đầu
  const medicines = [
    ['Paracetamol 500mg', 'viên', 500, 1000, 'Giảm đau, hạ sốt'],
    ['Amoxicillin 500mg', 'viên', 300, 2500, 'Kháng sinh - chỉ dùng khi có chỉ định'],
    ['Loratadin 10mg', 'viên', 200, 1500, 'Kháng histamin, chống dị ứng'],
    ['Cetirizin 10mg', 'viên', 200, 1500, 'Kháng histamin, chống dị ứng'],
    ['Omeprazol 20mg', 'viên', 250, 2000, 'Giảm tiết axit dạ dày'],
    ['Vitamin C 500mg', 'viên', 400, 800, 'Bổ sung vitamin C'],
    ['Oresol', 'gói', 150, 3000, 'Bù nước và điện giải'],
    ['Nước muối sinh lý 0,9%', 'chai', 100, 5000, 'Rửa mũi, vệ sinh'],
    ['Xịt mũi Xylometazolin', 'lọ', 60, 35000, 'Giảm nghẹt mũi (dùng ngắn ngày)'],
    ['Salbutamol 2mg', 'viên', 100, 1200, 'Giãn phế quản'],
    ['Kem Hydrocortison 1%', 'tuýp', 50, 18000, 'Bôi ngoài da, chống viêm nhẹ'],
    ['Men vi sinh', 'gói', 120, 4500, 'Hỗ trợ tiêu hóa']
  ];
  for (const [name, unit, stock, price, note] of medicines) {
    const exist = await query('SELECT id FROM medicines WHERE name = @name', { name });
    if (exist.length) continue;
    const r = await query(
      'INSERT INTO medicines (name, unit, stock, price, note) OUTPUT INSERTED.id VALUES (@name, @unit, @stock, @price, @note)',
      { name, unit, stock, price, note });
    await query('INSERT INTO stock_movements (medicine_id, quantity_change, reason) VALUES (@mid, @qty, @reason)',
      { mid: r[0].id, qty: stock, reason: 'Nhập kho ban đầu' });
  }
  console.log(`Danh mục thuốc: ${medicines.length} loại.`);

  // Tài khoản bệnh nhân demo
  await addUser('Nguyễn Văn Bệnh', 'benhnhan@clinic.com', hash, 'patient');

  console.log('Đã tạo dữ liệu mẫu.');
  console.log('Admin: admin@clinic.com / 123456');
  console.log('Bác sĩ: bsan@clinic.com / 123456');
  console.log('Bệnh nhân: benhnhan@clinic.com / 123456');
  process.exit(0);
}

main().catch((err) => { console.error(err); process.exit(1); });
