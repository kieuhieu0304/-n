// Dọn thủ công mọi ảnh không dùng:  npm run clean-uploads
// (khác với tự động dọn: lệnh này xóa cả ảnh vừa tải lên mà chưa lưu vào bài viết/thuốc nào)
require('dotenv').config();
const { sweepOrphans } = require('./uploads');
sweepOrphans(0).then((n) => { console.log(`Đã xóa ${n} ảnh không dùng.`); process.exit(0); })
  .catch((e) => { console.error(e.message); process.exit(1); });
