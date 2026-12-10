function httpError(status, message) {
  const err = new Error(message);
  err.status = status;
  return err;
}

const isDuplicate = (err) => err && (err.number === 2627 || err.number === 2601);
const isFkViolation = (err) => err && err.number === 547;

function sendError(res, err) {
  if (err.status) return res.status(err.status).json({ message: err.message });
  if (isDuplicate(err)) return res.status(409).json({ message: 'Dữ liệu đã tồn tại' });
  if (isFkViolation(err)) return res.status(400).json({ message: 'Dữ liệu đang được sử dụng, không thể thực hiện' });
  console.error(err);
  res.status(500).json({ message: 'Lỗi máy chủ' });
}

// Bọc handler async để lỗi tự được trả về dạng JSON
const wrap = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch((err) => sendError(res, err));

// 2026-11-20 -> 20/11/2026
const fmtDateVN = (s) => {
  const [y, m, d] = String(s).split('-');
  return `${d}/${m}/${y}`;
};

// Che bớt họ tên khi hiển thị công khai: "Nguyễn Văn An" -> "Nguyễn V. A."
function maskName(full) {
  const parts = String(full || '').trim().split(/\s+/);
  if (parts.length < 2) return parts[0] || 'Bệnh nhân';
  return [parts[0], ...parts.slice(1).map((p) => p[0].toUpperCase() + '.')].join(' ');
}

// Tạo thông báo cho một người dùng. q là hàm query (hoặc hàm query trong giao dịch)
async function notify(q, userId, message, link) {
  await q('INSERT INTO notifications (user_id, message, link) VALUES (@uid, @message, @link)',
    { uid: userId, message: message.slice(0, 300), link: link || null });
}

module.exports = { httpError, isDuplicate, isFkViolation, sendError, wrap, fmtDateVN, maskName, notify };
