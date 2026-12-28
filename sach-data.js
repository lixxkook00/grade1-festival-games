/* NỘI DUNG THEO SÁCH GIÁO KHOA
   Bộ Kết nối tri thức với cuộc sống, dùng chung toàn quốc từ năm học 2026–2027.
   Số bài và tên bài theo sách. Từ, câu và đoạn đọc dưới đây do trò chơi tự soạn. */

/* ---------- TOÁN 1: 41 bài ---------- */
const SACH_TOAN = [
  ["Các số từ 0 đến 10", { 1: "Các số 0, 1, 2, 3, 4, 5", 2: "Các số 6, 7, 8, 9, 10", 3: "Nhiều hơn, ít hơn, bằng nhau", 4: "So sánh số", 5: "Mấy và mấy", 6: "Luyện tập chung" }],
  ["Làm quen với một số hình phẳng", { 7: "Hình vuông, hình tròn, hình tam giác, hình chữ nhật", 8: "Thực hành lắp ghép, xếp hình", 9: "Luyện tập chung" }],
  ["Phép cộng, phép trừ trong phạm vi 10", { 10: "Phép cộng trong phạm vi 10", 11: "Phép trừ trong phạm vi 10", 12: "Bảng cộng, bảng trừ trong phạm vi 10", 13: "Luyện tập chung" }],
  ["Làm quen với một số hình khối", { 14: "Khối lập phương, khối hộp chữ nhật", 15: "Vị trí, định hướng trong không gian", 16: "Luyện tập chung" }],
  ["Ôn tập học kì 1", { 17: "Ôn tập các số trong phạm vi 10", 18: "Ôn tập phép cộng, phép trừ trong phạm vi 10", 19: "Ôn tập hình học", 20: "Ôn tập chung" }],
  ["Các số đến 100", { 21: "Số có hai chữ số", 22: "So sánh số có hai chữ số", 23: "Bảng các số từ 1 đến 100", 24: "Luyện tập chung" }],
  ["Độ dài và đo độ dài", { 25: "Dài hơn, ngắn hơn", 26: "Đơn vị đo độ dài", 27: "Thực hành ước lượng và đo độ dài", 28: "Luyện tập chung" }],
  ["Phép cộng, phép trừ (không nhớ) trong phạm vi 100", { 29: "Cộng số có hai chữ số với số có một chữ số", 30: "Cộng số có hai chữ số với số có hai chữ số", 31: "Trừ số có hai chữ số cho số có một chữ số", 32: "Trừ số có hai chữ số cho số có hai chữ số", 33: "Luyện tập chung" }],
  ["Thời gian, giờ và lịch", { 34: "Xem giờ đúng trên đồng hồ", 35: "Các ngày trong tuần", 36: "Thực hành xem lịch và giờ", 37: "Luyện tập chung" }],
  ["Ôn tập cuối năm", { 38: "Ôn tập các số và phép tính trong phạm vi 10", 39: "Ôn tập các số và phép tính trong phạm vi 100", 40: "Ôn tập hình học và đo lường", 41: "Ôn tập chung" }]
];

/* ---------- TIẾNG VIỆT 1, TẬP MỘT: 83 bài ----------
   am: âm mới, van: chữ nguyên âm hoặc vần mới, dau: dấu thanh mới
   tu: từ luyện đọc, chỉ dùng âm, vần, dấu đã học tới bài đó. Có hình thì đặt hình ở trước. */
const SACH_TV = {
  1: { van: "a", tu: "" },
  2: { am: "b", dau: "huyền", tu: "ba|bà" },
  3: { am: "c", dau: "sắc", tu: "ca|cà|🐟 cá" },
  4: { van: "e ê", tu: "👶 bé|bè|bế|bê|bế bé" },
  6: { van: "o", dau: "hỏi", tu: "🐄 bò|bó|bỏ|cò|cỏ" },
  7: { van: "ô", dau: "nặng", tu: "cô|cổ|bố|bộ|cọ|cô bé" },
  8: { am: "d đ", tu: "🐐 dê|dế|da|đá|đỏ|đổ|đò|ô đỏ" },
  9: { van: "ơ", dau: "ngã", tu: "bờ|cờ|đỡ|dỡ|cỡ|bờ đê|đỡ bé" },
  11: { am: "k", van: "i", tu: "bi|🎃 bí đỏ|kẻ|kể|dì|đi bộ|bờ kè" },
  12: { am: "h l", tu: "🍃 lá|hồ|🐅 hổ|hè|🚩 lá cờ|lọ|🍐 lê|🍁 lá đỏ|hồ cá" },
  13: { van: "u ư", tu: "☂️ dù|🦉 cú|củ|hũ|đủ|đu đủ|dữ|hư" },
  14: { am: "ch kh", tu: "🐕 chó|chú|chợ|chè|khế|🐒 khỉ|kho|khô|chị|chữ|cá khô" },
  16: { am: "m n", tu: "mẹ|👒 mũ|🎀 nơ|mỏ|nụ|na|🍜 mì|bố mẹ|🚤 ca nô|cá mè" },
  17: { am: "g gi", tu: "🐓 gà|gỗ|gõ|🧺 giỏ|giò|giá đỗ|cụ già|đồ gỗ" },
  18: { am: "gh nh", tu: "ghế|ghé|ghi|ghẹ|🏠 nhà|nhớ|nhỏ|🍇 nho|ghế gỗ|ghi nhớ" },
  19: { am: "ng ngh", tu: "nghé|nghệ|nghỉ hè|nghe|🌽 ngô|😴 ngủ|ngà|ngõ|củ nghệ|bỡ ngỡ" },
  21: { am: "r s", tu: "rổ|rá|rễ|số|sẻ|🐚 sò|📒 sổ|su su|cá rô|rổ rá" },
  22: { am: "t tr", tu: "tổ|tủ|tre|cá trê|🚗 ô tô|lá tre|🦁 sư tử|trẻ|tổ cò|tủ gỗ" },
  23: { am: "th", van: "ia", tu: "🐇 thỏ|✉️ lá thư|thợ|thả|bìa|🍽️ đĩa|mía|🥄 thìa|chia|lá tía tô" },
  24: { van: "ua ưa", tu: "🦀 cua|🐢 rùa|dưa|🌧️ mưa|🐎 ngựa|🥛 sữa|🥥 dừa|🚪 cửa|🔥 lửa|🥢 đũa|🍅 cà chua|múa|cửa sổ" },
  26: { am: "ph qu", tu: "phố|phà|🍜 phở bò|🎁 quà|quạ|quê|🍐 quả lê|🥥 quả dừa|🍍 quả dứa|quả khế|☕ cà phê|🥑 quả bơ|phố cổ" },
  27: { am: "v x", tu: "ve|vẽ|📓 vở|🎫 vé|xe|xô|xe bò|🐚 vỏ sò|vở vẽ|vỉa hè|thị xã" },
  28: { van: "y", tu: "ý|y tá|chú ý|y tế|quý|quỳ|quý giá|dã quỳ" },
  31: { van: "an ăn ân", tu: "bàn ghế|ngan|đàn|quả nhãn|🐍 rắn|khăn|chăn|sân|cân|🦶 chân|gần|bạn thân|quả mận|củ sắn" },
  32: { van: "on ôn ơn", tu: "con cá|nón lá|ngon|con chồn|🐖 con lợn|lớn|khôn lớn|sơn ca|cơn mưa|hòn đá|trốn|bồn" },
  33: { van: "en ên in un", tu: "lá sen|đèn|🕯️ ngọn nến|chín|con giun|🕷️ con nhện|mũ len|🐶 cún con|bên|nhìn|khen|vun" },
  34: { van: "am ăm âm", tu: "🍊 quả cam|tám|nằm|chăm chỉ|tằm|🍄 nấm|mầm|tấm|củ sâm|hầm|tăm|năm" },
  36: { van: "om ôm ơm", tu: "🦐 con tôm|🍚 cơm|đom đóm|chó đốm|chôm chôm|mâm cơm|thơm|xóm|rơm|khóm" },
  37: { van: "em êm im um", tu: "🍦 que kem|👶 em bé|đệm|đêm|🐦 con chim|❤️ tim|chim sẻ|tủm tỉm|🍇 chùm nho|cúm|tím|xem" },
  38: { van: "ai ay ây", tu: "👂 tai|🦌 con nai|vải|✋ bàn tay|✈️ máy bay|☁️ đám mây|🌳 cây|nhảy dây|gà gáy|thầy|ngày|hai" },
  39: { van: "oi ôi ơi", tu: "🐘 con voi|cái còi|cái chổi|nồi|đồ chơi|🎁 gói quà|👟 đôi giày|xôi|trời|nói|🦇 con dơi|🏊 bơi lội" },
  41: { van: "ui ưi", tu: "⛰️ đồi núi|👜 cái túi|vui|bụi|👃 cái mũi|✉️ gửi thư|ngửi|chui|bó củi|cúi" },
  42: { van: "ao eo", tu: "⭐ ngôi sao|🐈 con mèo|🍬 cái kẹo|chào|cao|🍎 quả táo|👕 cái áo|chèo đò|leo|cô giáo|📰 tờ báo|✂️ cái kéo|khéo tay" },
  43: { van: "au âu êu", tu: "bó rau|cau|🐃 con trâu|quả bầu|con sếu|cây cầu|🎣 câu cá|🐻 con gấu|lau nhà|kêu|màu đỏ|🕊️ chim bồ câu" },
  44: { van: "iu ưu", tu: "cái rìu|🐑 con cừu|dịu|xíu|mưu trí|cứu|quả lựu|lưu|địu bé" },
  46: { van: "ac ăc âc", tu: "bác sĩ|con vạc|mắc áo|🦎 tắc kè|quả gấc|bậc|sa mạc|lắc|giấc ngủ|🎵 nhạc|thác" },
  47: { van: "oc ôc uc ưc", tu: "🐿️ con sóc|🐌 con ốc|cái cốc|bó cúc|🦑 con mực|học|đọc|🎲 xúc xắc|thức dậy|sức|lộc" },
  48: { van: "at ăt ât", tu: "🥣 cái bát|🎤 hát|👀 đôi mắt|☀️ mặt trời|đất|mật|cắt|bãi cát|gió mát|lật đật|gặt" },
  49: { van: "ot ôt ơt", tu: "🥕 cà rốt|🌶️ quả ớt|chim hót|cột cờ|quả nhót|lá lốt|cái thớt|🎾 cái vợt|ngọt|một|bột" },
  51: { van: "et êt it", tu: "🦜 con vẹt|🦆 con vịt|tết|quả mít|⚡ sấm sét|dệt vải|hít thở|🧹 quét nhà|kết bạn|🥩 thịt" },
  52: { van: "ut ưt", tu: "✏️ bút chì|mứt|sút|nứt|ngón út|hút bụi|chim cút|vút|dứt" },
  53: { van: "ap ăp âp", tu: "🚲 xe đạp|🎒 cặp da|🌽 bắp ngô|cải bắp|🦈 cá mập|múa sạp|🗼 cái tháp|nắp|tấp nập|gấp|đắp chăn" },
  54: { van: "op ôp ơp", tu: "họp|🐅 con cọp|📦 cái hộp|tốp ca|🏫 lớp học|lốp xe|tia chớp|hộp sữa|góp|lợp" },
  56: { van: "ep êp ip up", tu: "đôi dép|👨‍🍳 đầu bếp|kịp|búp bê|cá chép|nhịp|xếp|giúp đỡ|đẹp|túp lều" },
  57: { van: "anh ênh inh", tu: "🍋 quả chanh|🥖 bánh mì|cánh|xanh|bệnh|lênh đênh|👓 cái kính|💻 máy tính|đỉnh núi|anh|hình|nhanh nhẹn" },
  58: { van: "ach êch ich", tu: "📚 sách vở|🐸 con ếch|khách|🍵 tách trà|📅 tờ lịch|chim chích|mũi hếch|gạch|thích|vạch" },
  59: { van: "ang ăng âng", tu: "vàng|🌕 mặt trăng|măng tre|nắng|🏢 nhà tầng|cây bàng|cái thang|🦷 cái răng|làng|nâng|cái bảng|🕸️ mạng nhện" },
  61: { van: "ong ông ung ưng", tu: "🐝 con ong|⚽ quả bóng|🥁 cái trống|dòng sông|🥚 quả trứng|rừng|sừng|cái võng|bánh chưng|thùng|trung thu|con công" },
  62: { van: "iêc iên iêp", tu: "🎪 rạp xiếc|🐜 con kiến|🏖️ bãi biển|💡 đèn điện|💵 tiền|rau diếp|công việc|cô tiên|tấm thiếp|viên bi|tiệc" },
  63: { van: "iêng iêm yên", tu: "siêng năng|👄 cái miệng|củ riềng|kiếm|điểm|chim yến|yên xe|yên ngựa|cồng chiêng|tiếng|diêm" },
  64: { van: "iêt iêu yêu", tu: "✍️ viết|biết|🌡️ nhiệt kế|thả diều|chiều|nhiều|đáng yêu|yêu quý|thời tiết|hiểu" },
  66: { van: "uôi uôm", tu: "🍌 quả chuối|🧂 muối|suối|cá đuối|⛵ cánh buồm|nhuộm vải|đuôi|tuổi|nuôi|🦟 con muỗi" },
  67: { van: "uôc uôt", tu: "💊 viên thuốc|cái cuốc|ngọn đuốc|🐭 con chuột|buộc|tuốt lúa|🥒 dưa chuột|lem luốc" },
  68: { van: "uôn uông", tu: "chuồn chuồn|🔔 cái chuông|🧶 cuộn len|luống rau|buồng chuối|muốn|🛶 cái xuồng|uống sữa|rau muống|buồn" },
  69: { van: "ươi ươu", tu: "😄 mỉm cười|lưới|tưới cây|người|mười|quả bưởi|con hươu|chim khướu|sưởi" },
  71: { van: "ươc ươt", tu: "💧 nước|📏 cái thước|cái lược|🏄 lướt ván|vượt|ướt|bước|được|mượt" },
  72: { van: "ươm ươp", tu: "🦋 con bướm|quả mướp|giàn mướp|hạt cườm|ướp|ươm cây|lượm|nườm nượp" },
  73: { van: "ươn ương", tu: "khu vườn|con lươn|lượn|cái gương|🛣️ con đường|🌻 hướng dương|🛏️ cái giường|🦴 khúc xương|nương rẫy|thương|sườn đồi" },
  74: { van: "oa oe", tu: "🌸 bông hoa|🌹 hoa hồng|khoe|🔑 chìa khoá|hoạ sĩ|🏢 toà nhà|chích choè|múa xoè|🔊 cái loa|khoẻ" },
  76: { van: "oan oăn oat oăt", tu: "bé ngoan|cái khoan|hoạt hình|tóc xoăn|xoắn|🚂 đoàn tàu|thoát|lưu loát|nhọn hoắt|loắt choắt|bài toán|liên hoan" },
  77: { van: "oai uê uy", tu: "🍠 củ khoai|🥭 quả xoài|📱 điện thoại|hoa huệ|vạn tuế|thuê|🚢 tàu thuỷ|huy hiệu|🏅 huy chương|luỹ tre|suy nghĩ|thoải mái" },
  78: { van: "uân uât", tu: "mùa xuân|tuần|🎖️ huân chương|khuân vác|sản xuất|xuất phát|nghệ thuật|mĩ thuật|luật|chuẩn bị|ảo thuật" },
  79: { van: "uyên uyêt", tu: "⛵ con thuyền|quyển truyện|🏐 bóng chuyền|kể chuyện|⛄ người tuyết|🌙 trăng khuyết|quyết tâm|khuyên|băng tuyết|duyệt binh" }
};
// Những từ có hình dễ nhầm với nhau, không đặt chung trong một câu hỏi
const HINH_GAN = ["bông hoa,hoa hồng,hướng dương,hoa huệ,bó cúc,nụ", "con chim,chim sẻ,con vẹt,chim bồ câu,con công,chim cút,chim yến,cú,sẻ", "nhà,nhà tầng,toà nhà,lớp học,cửa", "bé,em bé", "quà,gói quà", "lê,quả lê", "dừa,quả dừa", "mì,phở bò", "nho,chùm nho", "hổ,con cọp", "ca nô,tàu thuỷ,cánh buồm,con thuyền,cái xuồng", "sò,vỏ sò", "sổ,vở,sách vở,tờ báo", "mặt trăng,trăng khuyết", "ngô,bắp ngô", "lá,lá đỏ,cây", "lá thư,gửi thư", "chó,cún con", "sữa,cái cốc", "chân,bàn tay", "huy chương,huân chương", "cà phê,tách trà", "bút chì,viết", "mưa,đám mây,sấm sét", "cái bát,cơm,đĩa", "bãi biển,đồi núi", "bơi lội,lướt ván", "cái miệng,mỉm cười"].map(x => x.split(","));

/* ---------- TIẾNG VIỆT 1, TẬP HAI: 8 chủ điểm ----------
   doc: [đoạn đọc, [câu hỏi, đáp án đúng, sai, sai, câu làm chứng trong đoạn], ...] */
const SACH_TV2 = [
  { ten: "Tôi và các bạn", cau: ["Các bạn|chơi|rất vui.", "Hai bạn|cùng nhau|đến trường.", "Em|chia kẹo|cho bạn.", "Lan|giúp|bạn học bài."], doc: [
    ["Giờ ra chơi, Nam bị ngã. Lan chạy đến đỡ bạn dậy. Nam cười và cảm ơn Lan.", ["Ai bị ngã?", "Nam", "Lan", "cô giáo", "Nam bị ngã"], ["Lan đã làm gì?", "đỡ bạn dậy", "đi về nhà", "ngồi đọc sách", "Lan chạy đến đỡ bạn dậy"]],
    ["Mai quên mang bút chì. Hoa cho Mai mượn một chiếc. Hai bạn cùng vẽ một ngôi nhà to.", ["Mai quên mang gì?", "bút chì", "quyển vở", "cái mũ", "Mai quên mang bút chì"], ["Hai bạn cùng vẽ gì?", "ngôi nhà", "con mèo", "ông trăng", "Hai bạn cùng vẽ một ngôi nhà to"]],
    ["Lớp em có bạn mới tên là Sơn. Sơn hơi rụt rè. Các bạn rủ Sơn cùng đá bóng.", ["Bạn mới tên là gì?", "Sơn", "Nam", "Tú", "bạn mới tên là Sơn"], ["Các bạn rủ Sơn làm gì?", "đá bóng", "nhảy dây", "tập hát", "Các bạn rủ Sơn cùng đá bóng"]]] },
  { ten: "Mái ấm gia đình", cau: ["Bà|kể chuyện|cho bé|nghe.", "Bố|tưới cây|trong vườn.", "Cả nhà|ăn cơm|rất vui.", "Em|quạt mát|cho bà."], doc: [
    ["Buổi tối, mẹ nấu cơm, bố rửa rau. Bé dọn bát đũa. Cả nhà ăn cơm rất vui.", ["Ai rửa rau?", "bố", "mẹ", "bé", "bố rửa rau"], ["Bé làm gì?", "dọn bát đũa", "nấu cơm", "rửa rau", "Bé dọn bát đũa"]],
    ["Bà bị đau chân. Minh lấy nước cho bà uống. Bà khen Minh ngoan.", ["Bà bị đau ở đâu?", "chân", "tay", "răng", "Bà bị đau chân"], ["Minh lấy gì cho bà?", "nước", "bánh", "cái quạt", "Minh lấy nước cho bà uống"]],
    ["Em của Hà mới biết đi. Hà cầm tay em, đi từng bước. Em cười khanh khách.", ["Em của Hà mới biết làm gì?", "đi", "đọc", "bơi", "Em của Hà mới biết đi"], ["Hà cầm gì của em?", "tay", "áo", "mũ", "Hà cầm tay em"]]] },
  { ten: "Mái trường mến yêu", cau: ["Cô giáo|dạy em|tập viết.", "Trống trường|vang lên|rộn rã.", "Chúng em|xếp hàng|vào lớp.", "Hoa phượng|nở|đỏ rực."], doc: [
    ["Sân trường có cây phượng già. Mùa hè, hoa nở đỏ rực. Chúng em ngồi dưới gốc cây đọc sách.", ["Sân trường có cây gì?", "cây phượng", "cây dừa", "cây chuối", "Sân trường có cây phượng già"], ["Chúng em làm gì dưới gốc cây?", "đọc sách", "đá cầu", "nằm ngủ", "Chúng em ngồi dưới gốc cây đọc sách"]],
    ["Trống trường vang lên. Chúng em xếp hàng vào lớp. Cô giáo mỉm cười chào cả lớp.", ["Cái gì vang lên?", "trống trường", "còi xe", "tiếng hát", "Trống trường vang lên"], ["Cô giáo làm gì?", "chào cả lớp", "kể chuyện", "tưới cây", "Cô giáo mỉm cười chào cả lớp"]],
    ["Thư viện trường em có nhiều sách. Em thích nhất truyện tranh. Đọc xong, em cất sách lên giá.", ["Em thích nhất sách gì?", "truyện tranh", "sách toán", "từ điển", "Em thích nhất truyện tranh"], ["Đọc xong, em cất sách ở đâu?", "trên giá", "dưới đất", "trong cặp", "em cất sách lên giá"]]] },
  { ten: "Điều em cần biết", cau: ["Em|rửa tay|trước khi ăn.", "Đèn đỏ|thì xe|dừng lại.", "Em|đội mũ|khi đi nắng.", "Bé|đánh răng|mỗi tối."], doc: [
    ["Đèn đỏ, xe dừng lại. Đèn xanh, xe được đi. Em nắm tay mẹ qua đường.", ["Đèn đỏ thì xe làm gì?", "dừng lại", "đi tiếp", "chạy nhanh", "Đèn đỏ, xe dừng lại"], ["Đèn nào thì xe được đi?", "đèn xanh", "đèn đỏ", "đèn ngủ", "Đèn xanh, xe được đi"]],
    ["Trước khi ăn, em rửa tay bằng xà phòng. Em lau tay khô rồi mới ngồi vào bàn.", ["Em rửa tay khi nào?", "trước khi ăn", "lúc đi ngủ", "khi đi học", "Trước khi ăn, em rửa tay"], ["Em rửa tay bằng gì?", "xà phòng", "cát", "sữa", "em rửa tay bằng xà phòng"]],
    ["Bi ở nhà một mình. Có người lạ gõ cửa. Bi không mở cửa và gọi điện cho mẹ.", ["Ai gõ cửa?", "người lạ", "ông bà", "cô giáo", "Có người lạ gõ cửa"], ["Bi gọi điện cho ai?", "mẹ", "người lạ", "bạn Nam", "gọi điện cho mẹ"]]] },
  { ten: "Bài học từ cuộc sống", cau: ["Kiến|chăm chỉ|tha mồi.", "Rùa|về đích|trước thỏ.", "Bé|xin lỗi|mẹ.", "Đông người|thì việc|nhanh xong."], doc: [
    ["Thỏ chạy nhanh nên coi thường rùa. Thỏ nằm ngủ giữa đường. Rùa đi mãi nên về đích trước.", ["Ai về đích trước?", "rùa", "thỏ", "sóc", "Rùa đi mãi nên về đích trước"], ["Thỏ làm gì giữa đường?", "nằm ngủ", "ăn cỏ", "hái hoa", "Thỏ nằm ngủ giữa đường"]],
    ["Mùa hè, kiến chăm chỉ tha mồi. Mùa đông đến, kiến có nhiều thức ăn.", ["Kiến tha mồi vào mùa nào?", "mùa hè", "mùa đông", "mùa xuân", "Mùa hè, kiến chăm chỉ tha mồi"], ["Mùa đông, kiến có gì?", "nhiều thức ăn", "nhiều hoa", "áo mới", "kiến có nhiều thức ăn"]],
    ["Tí làm vỡ lọ hoa. Tí nhận lỗi với mẹ. Mẹ khen Tí thật thà.", ["Tí làm vỡ cái gì?", "lọ hoa", "cái bát", "cái cốc", "Tí làm vỡ lọ hoa"], ["Mẹ khen Tí thế nào?", "thật thà", "khéo tay", "cao lớn", "Mẹ khen Tí thật thà"]]] },
  { ten: "Thiên nhiên kì thú", cau: ["Chim|hót|trên cành cây.", "Đàn cá|bơi|trong hồ.", "Cầu vồng|hiện ra|sau mưa.", "Voi|uống nước|bằng vòi."], doc: [
    ["Voi là con vật to lớn. Voi dùng vòi để uống nước và lấy thức ăn.", ["Voi dùng gì để uống nước?", "vòi", "tai", "chân", "Voi dùng vòi để uống nước"], ["Voi là con vật thế nào?", "to lớn", "bé tí", "biết bay", "Voi là con vật to lớn"]],
    ["Cơn mưa vừa tạnh, cầu vồng hiện ra. Cầu vồng có bảy màu rất đẹp.", ["Cầu vồng hiện ra khi nào?", "mưa vừa tạnh", "lúc nửa đêm", "khi có bão", "Cơn mưa vừa tạnh, cầu vồng hiện ra"], ["Cầu vồng có mấy màu?", "bảy", "năm", "ba", "Cầu vồng có bảy màu"]],
    ["Chim én bay về khi mùa xuân đến. Én làm tổ bằng bùn và rơm.", ["Chim én bay về vào mùa nào?", "mùa xuân", "mùa hè", "mùa đông", "Chim én bay về khi mùa xuân đến"], ["Én làm tổ bằng gì?", "bùn và rơm", "lá chuối", "giấy màu", "Én làm tổ bằng bùn và rơm"]]] },
  { ten: "Thế giới trong mắt em", cau: ["Ông mặt trời|thức dậy|đỏ rực.", "Gió|thổi|mát rượi.", "Mùa hè|trời|nắng to.", "Đám mây|bay|trên trời."], doc: [
    ["Buổi sáng, gà trống gáy vang. Ông mặt trời thức dậy. Giọt sương long lanh trên lá.", ["Con gì gáy vang?", "gà trống", "chim sẻ", "con ve", "gà trống gáy vang"], ["Giọt sương ở đâu?", "trên lá", "dưới ao", "trong nhà", "Giọt sương long lanh trên lá"]],
    ["Bé hỏi mẹ vì sao trời mưa. Mẹ kể về những đám mây chở đầy nước.", ["Bé hỏi mẹ vì sao trời thế nào?", "mưa", "nắng", "gió", "Bé hỏi mẹ vì sao trời mưa"], ["Cái gì chở đầy nước?", "đám mây", "ông trăng", "cơn gió", "những đám mây chở đầy nước"]],
    ["Buổi trưa hè, ve kêu râm ran. Bò nằm nghỉ dưới bóng cây. Gió thổi nhè nhẹ.", ["Con gì kêu râm ran?", "ve", "bò", "ếch", "ve kêu râm ran"], ["Bò nằm nghỉ ở đâu?", "dưới bóng cây", "trên đồi", "trong nhà", "Bò nằm nghỉ dưới bóng cây"]]] },
  { ten: "Đất nước và con người", cau: ["Hà Nội|là|thủ đô nước ta.", "Tết đến|nhà nhà|gói bánh.", "Chú bộ đội|canh giữ|biển đảo.", "Em|yêu|Việt Nam."], doc: [
    ["Thủ đô của nước ta là Hà Nội. Ở đó có Hồ Gươm và Tháp Rùa.", ["Thủ đô của nước ta là đâu?", "Hà Nội", "Huế", "Đà Nẵng", "Thủ đô của nước ta là Hà Nội"], ["Hồ Gươm có tháp gì?", "Tháp Rùa", "Tháp Chuông", "Tháp Cau", "Hồ Gươm và Tháp Rùa"]],
    ["Nước ta có bờ biển dài. Mùa hè, nhiều người đi tắm biển. Cát trắng, nước trong xanh.", ["Mùa hè, nhiều người đi đâu?", "tắm biển", "trượt tuyết", "gặt lúa", "nhiều người đi tắm biển"], ["Cát có màu gì?", "trắng", "đen", "đỏ", "Cát trắng"]],
    ["Tết đến, nhà nhà gói bánh chưng. Trẻ em mặc áo mới, chúc ông bà mạnh khoẻ.", ["Tết đến, nhà nhà gói bánh gì?", "bánh chưng", "bánh mì", "bánh rán", "nhà nhà gói bánh chưng"], ["Trẻ em mặc gì?", "áo mới", "áo mưa", "áo phao", "Trẻ em mặc áo mới"]]] }
];
// Chính tả tập hai: tr/ch, s/x, l/n, r/d/gi
const CHINH_TA2 = [["cây _e", "tr", "ch"], ["quả _anh", "ch", "tr"], ["con _âu", "tr", "ch"], ["mặt _ăng", "tr", "ch"], ["quả _uối", "ch", "tr"], ["ngôi _ao", "s", "x"], ["con _óc", "s", "x"], ["quyển _ách", "s", "x"], ["quả _oài", "x", "s"], ["mùa _uân", "x", "s"], ["chiếc _á", "l", "n"], ["con _ợn", "l", "n"], ["trời _ắng", "n", "l"], ["cây _ấm", "n", "l"], ["con _ùa", "r", "d"], ["con _ắn", "r", "d"], ["quả _ưa", "d", "gi"], ["cô _áo", "gi", "d"], ["đôi _ày", "gi", "d"], ["con _ê", "d", "gi"]];

// Câu để xếp, tự chọn theo mức đã học
const CAU_SACH = ["Bà|bế|bé.", "Bố|bế|bé.", "Bé|có|ô đỏ.", "Bé|có|cờ đỏ.", "Bố|đi|bộ.", "Dì|có|bí đỏ.", "Bé|có|lá cờ.", "Bà|có|đu đủ.", "Chị|che ô|cho bé.", "Mẹ|có|nơ đỏ.", "Bà|ghé|nhà cô.", "Bé|nghe|bà kể.", "Bố|chở|bé đi.", "Mẹ|mua|cua to.", "Bố|sửa|ô tô.", "Rùa|đi|từ từ.", "Mẹ|cho bé|quả lê.", "Bé|vẽ|xe ô tô.", "Y tá|chú ý|nhé."];
