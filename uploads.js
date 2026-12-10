// Quản lý file ảnh đã tải lên (public/uploads): xóa ảnh không còn ai dùng
const fs = require('fs');
const path = require('path');
const { query } = require('./db');

const DIR = path.join(__dirname, 'public', 'uploads');
fs.mkdirSync(DIR, { recursive: true });

// Chỉ xử lý file do chức năng tải ảnh tạo ra (tên ngẫu nhiên 24 ký tự hex). Ảnh khác (link ngoài, /img/...) không bao giờ bị xóa.
const URL_RE = /^\/uploads\/[0-9a-f]{24}\.jpg$/;
const FILE_RE = /^[0-9a-f]{24}\.jpg$/;
const isUploadUrl = (u) => typeof u === 'string' && URL_RE.test(u);

async function isReferenced(url) {
  const r = await query(
    `SELECT (SELECT COUNT(*) FROM articles WHERE image_url = @u) + (SELECT COUNT(*) FROM medicines WHERE image_url = @u) AS n`,
    { u: url });
  return r[0].n > 0;
}

// Xóa file ảnh nếu không còn bài viết/thuốc nào đang dùng. Trả về true nếu đã xóa.
async function removeIfUnused(url) {
  if (!isUploadUrl(url)) return false;
  try {
    if (await isReferenced(url)) return false;
    await fs.promises.unlink(path.join(DIR, path.basename(url)));
    return true;
  } catch (err) {
    if (err.code !== 'ENOENT') console.warn('[Ảnh] Không xóa được', url, '-', err.message);
    return false;
  }
}

// Quét thư mục uploads, xóa file không được bài viết/thuốc nào dùng.
// minAgeMs: chỉ xóa file đã tồn tại đủ lâu (mặc định 1 giờ) để không xóa nhầm ảnh vừa tải lên mà chưa kịp bấm Lưu.
async function sweepOrphans(minAgeMs = 60 * 60 * 1000) {
  const rows = await query(
    `SELECT image_url FROM articles WHERE image_url IS NOT NULL
     UNION SELECT image_url FROM medicines WHERE image_url IS NOT NULL`);
  const used = new Set(rows.map((r) => path.basename(String(r.image_url))));
  let removed = 0;
  for (const f of await fs.promises.readdir(DIR)) {
    if (!FILE_RE.test(f) || used.has(f)) continue;
    const full = path.join(DIR, f);
    const st = await fs.promises.stat(full);
    if (Date.now() - st.mtimeMs < minAgeMs) continue;
    await fs.promises.unlink(full);
    removed++;
  }
  return removed;
}

module.exports = { DIR, isUploadUrl, removeIfUnused, sweepOrphans };
