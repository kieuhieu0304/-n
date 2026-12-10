require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const { ensureSchema } = require('./ensure-schema');
const { aiStatus } = require('./ai-suggest');
const { sweepOrphans } = require('./uploads');

const app = express();
app.use(cors());

// Tải ảnh lên: đặt TRƯỚC bộ đọc JSON chung vì có giới hạn dung lượng riêng (3MB, chỉ admin)
app.use('/api/admin/upload', require('./routes/upload'));
app.use(express.json());

// API
app.use('/api/auth', require('./routes/auth'));
app.use('/api', require('./routes/public'));
app.use('/api/appointments', require('./routes/appointments'));
app.use('/api/admin', require('./routes/admin'));
app.use('/api/notifications', require('./routes/notifications'));
app.use('/api/reviews', require('./routes/reviews'));
app.use('/api/medicines', require('./routes/medicines'));
app.use('/api/symptoms', require('./routes/symptoms'));

// Giao diện (HTML/CSS/JS) và ảnh tải lên nằm trong thư mục public
app.use(express.static(path.join(__dirname, 'public')));

app.use((req, res) => res.status(404).json({ message: 'Không tìm thấy đường dẫn' }));
app.use((err, req, res, next) => {
  if (err && err.type === 'entity.too.large') return res.status(413).json({ message: 'Dữ liệu gửi lên quá lớn' });
  res.status(400).json({ message: 'Dữ liệu gửi lên không hợp lệ' });
});

const PORT = process.env.PORT || 3000;
ensureSchema()
  .then(() => app.listen(PORT, () => {
    console.log(`Server chạy tại http://localhost:${PORT}`);
    console.log(aiStatus());
    // Dọn ảnh không dùng: lúc khởi động và mỗi 6 giờ
    const sweep = () => sweepOrphans().then((n) => { if (n) console.log(`Đã dọn ${n} ảnh không dùng.`); }).catch((e) => console.warn('[Ảnh] Lỗi dọn ảnh:', e.message));
    sweep();
    setInterval(sweep, 6 * 60 * 60 * 1000);
  }))
  .catch((err) => { console.error('Lỗi khởi tạo CSDL:', err.message); process.exit(1); });
