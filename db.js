require('dotenv').config();
const sql = require('mssql');

const config = {
  server: process.env.DB_SERVER || 'localhost',
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME || 'clinic',
  options: {
    encrypt: false,
    trustServerCertificate: true
  },
  pool: { max: 10, min: 0, idleTimeoutMillis: 30000 }
};
// Dùng instance có tên (ví dụ SQLEXPRESS) thì không đặt port
if (process.env.DB_INSTANCE) config.options.instanceName = process.env.DB_INSTANCE;
else config.port = Number(process.env.DB_PORT || 1433);

const poolPromise = new sql.ConnectionPool(config)
  .connect()
  .then((pool) => { console.log('Đã kết nối SQL Server'); return pool; })
  .catch((err) => {
    console.error('KHÔNG kết nối được SQL Server:', err.message);
    console.error('Kiểm tra lại file .env, TCP/IP, chế độ đăng nhập SQL Server (xem README).');
    process.exit(1);
  });

// Chạy câu lệnh với tham số có tên: query('SELECT * FROM users WHERE id=@id', { id: 1 })
async function run(text, params, tx) {
  const pool = await poolPromise;
  const request = tx ? new sql.Request(tx) : pool.request();
  for (const [key, value] of Object.entries(params || {})) {
    request.input(key, value === undefined ? null : value);
  }
  const result = await request.query(text);
  return result.recordset || [];
}

function query(text, params) {
  return run(text, params, null);
}

// Chạy nhiều câu lệnh trong 1 giao dịch: lỗi thì tự rollback
async function transaction(work) {
  const pool = await poolPromise;
  const tx = new sql.Transaction(pool);
  await tx.begin();
  try {
    const result = await work((text, params) => run(text, params, tx));
    await tx.commit();
    return result;
  } catch (err) {
    try { await tx.rollback(); } catch (e) { /* bỏ qua */ }
    throw err;
  }
}

module.exports = { query, transaction };
