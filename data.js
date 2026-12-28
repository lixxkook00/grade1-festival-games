/* NỘI DUNG BÀI HỌC — thầy cô có thể sửa hoặc thêm từ, câu ở tệp này. */

// hinh: hình minh hoạ, tieng: tiếng chính, tu: cả từ, am: âm đầu, van: vần
const TU_VUNG = [
  { hinh: "🐟", tieng: "cá", tu: "con cá", am: "c" },
  { hinh: "🐓", tieng: "gà", tu: "con gà", am: "g" },
  { hinh: "🐕", tieng: "chó", tu: "con chó", am: "ch" },
  { hinh: "🐈", tieng: "mèo", tu: "con mèo", am: "m", van: "eo" },
  { hinh: "🐄", tieng: "bò", tu: "con bò", am: "b" },
  { hinh: "🐘", tieng: "voi", tu: "con voi", am: "v", van: "oi" },
  { hinh: "🐅", tieng: "hổ", tu: "con hổ", am: "h" },
  { hinh: "🐇", tieng: "thỏ", tu: "con thỏ", am: "th" },
  { hinh: "🐢", tieng: "rùa", tu: "con rùa", am: "r", van: "ua" },
  { hinh: "🐍", tieng: "rắn", tu: "con rắn", am: "r", van: "ăn" },
  { hinh: "🦀", tieng: "cua", tu: "con cua", am: "c", van: "ua" },
  { hinh: "🦐", tieng: "tôm", tu: "con tôm", am: "t", van: "ôm" },
  { hinh: "🦋", tieng: "bướm", tu: "con bướm", am: "b", van: "ươm" },
  { hinh: "🦆", tieng: "vịt", tu: "con vịt", am: "v", van: "it" },
  { hinh: "🐎", tieng: "ngựa", tu: "con ngựa", am: "ng", van: "ưa" },
  { hinh: "🐜", tieng: "kiến", tu: "con kiến", am: "k", van: "iên" },
  { hinh: "🐒", tieng: "khỉ", tu: "con khỉ", am: "kh" },
  { hinh: "🐸", tieng: "ếch", tu: "con ếch", van: "êch" },
  { hinh: "🐝", tieng: "ong", tu: "con ong", van: "ong" },
  { hinh: "🍊", tieng: "cam", tu: "quả cam", am: "c", van: "am" },
  { hinh: "🍌", tieng: "chuối", tu: "quả chuối", am: "ch", van: "uôi" },
  { hinh: "🍇", tieng: "nho", tu: "chùm nho", am: "nh" },
  { hinh: "🌽", tieng: "ngô", tu: "bắp ngô", am: "ng" },
  { hinh: "🥚", tieng: "trứng", tu: "quả trứng", am: "tr", van: "ưng" },
  { hinh: "🏠", tieng: "nhà", tu: "ngôi nhà", am: "nh" },
  { hinh: "🌳", tieng: "cây", tu: "cái cây", am: "c", van: "ây" },
  { hinh: "⭐", tieng: "sao", tu: "ngôi sao", am: "s", van: "ao" },
  { hinh: "🌙", tieng: "trăng", tu: "mặt trăng", am: "tr", van: "ăng" },
  { hinh: "🌧️", tieng: "mưa", tu: "trời mưa", am: "m", van: "ưa" },
  { hinh: "🔔", tieng: "chuông", tu: "cái chuông", am: "ch", van: "uông" },
  { hinh: "🥁", tieng: "trống", tu: "cái trống", am: "tr", van: "ông" },
  { hinh: "🚲", tieng: "xe", tu: "xe đạp", am: "x" },
  { hinh: "👂", tieng: "tai", tu: "cái tai", am: "t", van: "ai" },
  { hinh: "👒", tieng: "mũ", tu: "cái mũ", am: "m" },
  { hinh: "🕯️", tieng: "nến", tu: "cây nến", am: "n", van: "ên" },
  { hinh: "📖", tieng: "sách", tu: "quyển sách", am: "s", van: "ach" }
];

// Các tiếng dùng cho bài dấu thanh
const TIENG_CO_DAU = ["cá", "gà", "chó", "mèo", "bò", "hổ", "thỏ", "rùa", "khỉ", "nhà", "mũ", "nến", "trứng", "ngựa"];

// Vần dễ nhầm với từng vần
const VAN_GAN_GIONG = {
  eo: ["ao", "êu", "oe"], oi: ["ôi", "ai", "oe"], ua: ["ưa", "au", "uôi"], "ăn": ["an", "ăm", "ên"],
  "ôm": ["om", "ôn", "am"], "ươm": ["ươn", "uôm", "am"], it: ["ip", "ich", "at"], "ưa": ["ua", "ưu", "ơi"],
  "iên": ["iêm", "ên", "in"], "êch": ["ach", "êt", "ich"], ong: ["ông", "on", "ung"], am: ["ăm", "an", "om"],
  "uôi": ["ui", "ươi", "ôi"], "ưng": ["ung", "ưn", "ăng"], "ây": ["ay", "âu", "ai"], ao: ["eo", "au", "oa"],
  "ăng": ["ang", "ăn", "âng"], "uông": ["ương", "uôn", "ông"], "ông": ["ong", "ôn", "ung"], ai: ["ay", "oi", "ia"],
  "ên": ["en", "iên", "êm"], ach: ["êch", "at", "anh"]
};

// _ là chỗ trống
const CHINH_TA = [
  ["con _ò", "c", "k"], ["lá _ờ", "c", "k"], ["cái _ẹo", "k", "c"], ["con _iến", "k", "c"],
  ["_ể chuyện", "k", "c"], ["cái _ính", "k", "c"], ["con _á", "c", "k"], ["thước _ẻ", "k", "c"],
  ["con _à", "g", "gh"], ["khúc _ỗ", "g", "gh"], ["con _ấu", "g", "gh"], ["cái _ế", "gh", "g"],
  ["_i bài", "gh", "g"], ["con _ẹ", "gh", "g"], ["_ép hình", "gh", "g"], ["nhà _a", "g", "gh"],
  ["bắp _ô", "ng", "ngh"], ["đi _ủ", "ng", "ngh"], ["con _ựa", "ng", "ngh"], ["_à voi", "ng", "ngh"],
  ["_ỉ hè", "ngh", "ng"], ["_e nhạc", "ngh", "ng"], ["củ _ệ", "ngh", "ng"], ["con _é", "ngh", "ng"],
  ["_ẻ ô", "k", "c"], ["_á khô", "c", "k"], ["bờ _è", "k", "c"], ["_ế gỗ", "gh", "g"], ["đồ _ỗ", "g", "gh"], ["_é nhà", "gh", "g"], ["bé _ủ", "ng", "ngh"], ["_ã ba", "ng", "ngh"], ["_e kể", "ngh", "ng"]
];

// Dấu | ngăn các cụm từ. Mỗi câu chỉ nên có một cách sắp xếp đúng.
const CAU = [
  "Bé|đi|học.", "Mẹ|nấu|cơm.", "Con mèo|bắt|chuột.", "Cả nhà|ăn|cơm.", "Bố|đưa bé|đến trường.",
  "Em|yêu|trường em.", "Chim|hót|trên cành cây.", "Cô giáo|dạy em|tập viết.", "Ông|tưới cây|trong vườn.",
  "Hoa phượng|nở|đỏ rực.", "Bạn Lan|đọc|sách.", "Đàn cá|bơi|trong hồ.", "Bà|kể chuyện|cho bé|nghe.",
  "Bạn Nam|đá bóng|ở|sân trường.", "Mùa hè|trời|nắng to.", "Em|chào|cô giáo."
];

// Bài toán có lời văn: a và b là hai số trong bài
const BAI_TOAN = [
  { h: "🍊", cong: true, de: (a, b) => `Lan có ${a} quả cam. Mẹ cho thêm ${b} quả. Lan có tất cả mấy quả cam?` },
  { h: "🐓", cong: true, de: (a, b) => `Trong sân có ${a} con gà. Có thêm ${b} con chạy đến. Trong sân có tất cả mấy con gà?` },
  { h: "✏️", cong: true, de: (a, b) => `Hộp thứ nhất có ${a} bút chì. Hộp thứ hai có ${b} bút chì. Cả hai hộp có mấy bút chì?` },
  { h: "🌸", cong: true, de: (a, b) => `Mai hái ${a} bông hoa. Nam hái ${b} bông hoa. Cả hai bạn hái mấy bông hoa?` },
  { h: "🐦", cong: false, de: (a, b) => `Trên cành có ${a} con chim. Có ${b} con bay đi. Trên cành còn lại mấy con chim?` },
  { h: "🎈", cong: false, de: (a, b) => `Bé có ${a} quả bóng bay. Có ${b} quả bị vỡ. Bé còn lại mấy quả bóng bay?` },
  { h: "🍌", cong: false, de: (a, b) => `Đĩa có ${a} quả chuối. Cả nhà ăn ${b} quả. Đĩa còn lại mấy quả chuối?` },
  { h: "🚗", cong: false, de: (a, b) => `Bến có ${a} ô tô. Có ${b} ô tô rời bến. Bến còn lại mấy ô tô?` }
];

const DO_VAT_DEM = [["🍎", "quả táo"], ["🐟", "con cá"], ["🌸", "bông hoa"], ["⭐", "ngôi sao"], ["🎈", "quả bóng bay"], ["🐥", "con gà con"], ["🚗", "ô tô"], ["🦋", "con bướm"]];
