// Gợi ý chuyên khoa dựa trên luật từ khóa (rule-based). Không phải chẩn đoán.
// Mỗi từ khóa có "trọng số"; chuyên khoa nào tổng điểm cao nhất sẽ được gợi ý.

const RULES = [
  { specialty: 'Nội tổng quát', keywords: {
    'đau đầu': 2, 'chóng mặt': 2, 'mệt mỏi': 2, 'sốt': 2, 'đau bụng': 3, 'tiêu chảy': 3, 'buồn nôn': 2, 'nôn': 2,
    'ợ chua': 3, 'đầy bụng': 3, 'khó tiêu': 3, 'táo bón': 3, 'đau dạ dày': 3, 'trào ngược': 3, 'huyết áp': 3,
    'tiểu đường': 3, 'hồi hộp': 2, 'mất ngủ': 2, 'đau lưng': 1, 'đau khớp': 2, 'sụt cân': 2, 'cảm cúm': 2,
    'cảm lạnh': 2, 'ho': 1, 'khó thở': 1, 'tức ngực': 2, 'đau ngực': 2 } },
  { specialty: 'Nhi khoa', keywords: {
    'trẻ em': 4, 'trẻ': 3, 'bé': 3, 'em bé': 4, 'con tôi': 3, 'con mình': 3, 'con em': 3, 'cháu': 2,
    'sơ sinh': 4, 'trẻ sơ sinh': 4, 'biếng ăn': 3, 'quấy khóc': 3 } },
  { specialty: 'Da liễu', keywords: {
    'mẩn ngứa': 4, 'ngứa': 3, 'nổi mề đay': 4, 'mề đay': 4, 'phát ban': 4, 'nổi mẩn': 4, 'mụn': 4,
    'mụn trứng cá': 4, 'nám da': 3, 'viêm da': 4, 'khô da': 3, 'bong tróc da': 3, 'rụng tóc': 3, 'gàu': 2,
    'zona': 4, 'ghẻ': 4, 'vảy nến': 4, 'dị ứng da': 3, 'sưng ngứa': 3, 'mọc nước': 2, 'sẹo': 2,
    'nấm da': 3, 'hắc lào': 4, 'lang ben': 4, 'nấm móng': 3, 'chàm': 3 } },
  { specialty: 'Tai Mũi Họng', keywords: {
    'đau họng': 4, 'viêm họng': 4, 'ngạt mũi': 4, 'nghẹt mũi': 4, 'sổ mũi': 4, 'chảy mũi': 4, 'viêm xoang': 4,
    'đau tai': 4, 'ù tai': 3, 'nghe kém': 3, 'giảm thính lực': 3, 'chảy máu cam': 3, 'khàn tiếng': 4,
    'mất tiếng': 4, 'nuốt đau': 3, 'viêm amidan': 4, 'amidan': 3, 'hắt hơi': 2, 'ho khan': 2, 'ho có đờm': 2,
    'ngáy': 2, 'viêm mũi': 4, 'dị ứng mũi': 3, 'ho': 2 } }
];

// Dấu hiệu nguy hiểm: luôn cảnh báo đi cấp cứu
const RED_FLAGS = ['đau ngực', 'khó thở', 'không thở được', 'ngất', 'ngất xỉu', 'bất tỉnh', 'co giật', 'nôn ra máu', 'ho ra máu',
  'đi ngoài ra máu', 'chảy máu nhiều', 'liệt', 'méo miệng', 'nói ngọng', 'đột quỵ', 'ngộ độc', 'đau tim', 'tím tái', 'cứng cổ'];

// Hai cách chuẩn hóa văn bản (bao quanh bằng khoảng trắng để so khớp theo từ):
//  - Có dấu: dùng khi người dùng gõ tiếng Việt có dấu -> phân biệt được "ngạt" (mũi) và "ngất" (xỉu)
//  - Không dấu: dùng khi người dùng gõ toàn chữ không dấu
function normAccent(s) {
  return ' ' + String(s).toLowerCase().normalize('NFC').replace(/[^\p{L}\p{N}]+/gu, ' ').trim() + ' ';
}
function normAscii(s) {
  const t = String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd')
    .replace(/[^a-z0-9]+/g, ' ').trim();
  return ' ' + t + ' ';
}

// Từ khóa dễ nhầm khi bỏ dấu (ví dụ "ngất" và "ngạt", "ngáy" và "ngay"): chỉ khớp khi người dùng gõ có dấu
const ASCII_SKIP = new Set(['ngất', 'ngáy']);

const compile = (label, weight) => ({ label, weight, acc: normAccent(label), asc: normAscii(label), skipAscii: ASCII_SKIP.has(label) });
const compiled = RULES.map((r) => ({
  specialty: r.specialty,
  list: Object.entries(r.keywords).map(([label, weight]) => compile(label, weight))
}));
const flags = RED_FLAGS.map((label) => compile(label, 0));

function analyze(text) {
  const ascii = !/[^\x00-\x7F]/.test(text); // toàn ký tự không dấu?
  const t = ascii ? normAscii(text) : normAccent(text);
  const hit = (k) => !(ascii && k.skipAscii) && t.includes(ascii ? k.asc : k.acc);

  const urgent = flags.filter(hit).map((f) => f.label);
  const scored = compiled.map((r) => {
    const found = r.list.filter(hit);
    return { specialty: r.specialty, score: found.reduce((s, k) => s + k.weight, 0), keywords: found.map((k) => k.label) };
  }).filter((x) => x.score >= 2).sort((a, b) => b.score - a.score);

  // Giữ tối đa 2 gợi ý; gợi ý thứ hai phải đạt ít nhất nửa điểm của gợi ý đầu
  const matches = scored.filter((x, i) => i === 0 || (i === 1 && x.score >= scored[0].score / 2));
  return { urgent, matches };
}

module.exports = { analyze };
