// Tự tạo các bảng mới nếu chưa có (chạy mỗi lần khởi động server, an toàn khi chạy lại)
const { query } = require('./db');
const ddl = require('./schema-extra');

async function ensureSchema() {
  for (const sql of ddl) await query(sql);
}

module.exports = { ensureSchema };
