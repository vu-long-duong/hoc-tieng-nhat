// ==========================================
// GRAMMAR 1-DAY CRAM SHEET & LAUNCHER ENGINE
// Interactive "Tờ Phao Cấp Tốc 30 Công Thức Ngữ Pháp JLPT N3"
// Integrates directly with #lookup-exam-modal (real exam popups),
// 1-click real-exam Ca launchers, Rote-Mask drill mode, and saved progress.
// ==========================================

const LS_GP_CRAM_KEY = 'n3_gp_cram_progress';

let cramMaskMode = false;      // true = Hide formula/answer side for active rote-memorization
let cramGroupFilter = 'all';   // 'all' | 'unmastered' | 'A' | 'B' | 'C' | 'D'

// ==========================================
// 0. NỀN TẢNG N4–N3 CỐT LÕI (CHIẾM 63.1% ĐỀ M1 2024–2026)
// ==========================================
const CRAM_N4_CORE_RULES = [
    {
        id: 'n4_1', num: 1,
        cue: '「1 + lượng từ + も」 (1ページも / 一度も / 一人も) + chỗ trống cuối câu',
        formula: 'Bắt buộc đi với PHỦ ĐỊNH hoàn toàn 「〜ない / 〜なかった」',
        meaning: 'Ngay cả 1 trang/1 lần/1 người cũng KHÔNG (phủ định tuyệt đối). VD: 1ページも読んでいない (chưa đọc nổi 1 trang).',
        examTag: '🔥 Ra 12/2026 M1 & 12/2025 Q1',
        sourceBank: 'gp_m1', strictMondai: 1,
        matchRe: /も.*ない|一度も|少しも|何も/
    },
    {
        id: 'n4_2', num: 2,
        cue: '「〜しか」 (chỉ có) vs 「〜だけ」 (chỉ)',
        formula: '「N + しか + Vない」 (phủ định, mang sắc thái ÍT / THIẾU) ≠ 「N + だけ + V khẳng định」',
        meaning: 'しか LUÔN ép đuôi phủ định (〜ない); だけ đi với khẳng định hoặc phủ định đều được. VD: 500円しかない (chỉ có vỏn vẹn 500 yên).',
        examTag: '🔥 Ra 7/2023 Q3 & 12/2024 M3',
        sourceBank: 'gp_m1', strictMondai: 1,
        matchRe: /しか/,
        extraPastIds: ['2023_07_bd_3']
    },
    {
        id: 'n4_3', num: 3,
        cue: 'Muốn AI ĐÓ làm gì cho mình (người khác làm hành động)',
        formula: '「[Người làm] + に + Vてほしい / Vないでほしい」',
        meaning: 'CỰC HAY BẪY TRỢ TỪ Q1! Dùng trợ từ に (KHÔNG dùng を hay は) chỉ đối tượng thực hiện. VD: 子どもたちに料理の楽しさを知ってほしい (7/2026 Q1, 12/2024 Q1).',
        examTag: '🔥 Ra 12/2024 Q1 & 7/2026 Q1',
        sourceBank: 'gp_m1', strictMondai: 1,
        matchRe: /てほしい|ないでほしい/
    },
    {
        id: 'n4_4', num: 4,
        cue: 'Làm sẵn trước cho mục đích sau / Giữ nguyên trạng thái',
        formula: '「Vておく」 (khẩu ngữ: Vとく) • 「Vてある」 (trạng thái đã làm sẵn)',
        meaning: 'Vておく = chuẩn bị trước / cứ để nguyên vậy (つけておいてください). Vてある = ai đó đã làm sẵn và kết quả còn đó (窓が開けてある, dùng tha động từ + が).',
        examTag: '🔥 Ra 7/2024 Q11, 7/2023 Q8 & 12/2026',
        sourceBank: 'gp_m1', strictMondai: 1,
        matchRe: /ておく|てお|てある/,
        extraPastIds: ['2023_07_bd_8']
    },
    {
        id: 'n4_5', num: 5,
        cue: 'Thử làm xem sao / Nên làm hay không nên làm (khuyên nhủ)',
        formula: '「Vてみる」 (thử làm) • 「Vたほうがいい / Vないほうがいい」 (nên / không nên)',
        meaning: 'Khuyên NÊN làm dùng thể た (はいてみたほうがいい — thử đi vào chân xem sao), khuyên KHÔNG NÊN dùng thể ない (食べないほうがいい).',
        examTag: '🔥 Ra 7/2024 Q7, 12/2024 Q7, 7/2025 Q13 & 12/2026',
        sourceBank: 'gp_m1', strictMondai: 1,
        matchRe: /てみ|たほうがいい|ないほうがいい/
    },
    {
        id: 'n4_6', num: 6,
        cue: 'Lỡ làm mất (tiếc nuối) / Làm xong sạch sành sanh',
        formula: '「Vてしまう / Vてしまった」 (khẩu ngữ: Vちゃう / Vじゃう)',
        meaning: 'Diễn tả hành động ngoài ý muốn gây tiếc (忘れてしまった / 見えなくなってしまった) hoặc hoàn tất 100% (全部読んでしまった).',
        examTag: '🔥 Ra 7/2025 Q12 & 12/2025 Q7',
        sourceBank: 'gp_m1', strictMondai: 1,
        matchRe: /てしま|ちゃう|じゃう/
    },
    {
        id: 'n4_7', num: 7,
        cue: 'Mào đầu xin nhờ vả / Giải thích lý do trong hội thoại thực tế',
        formula: '「V普通形 / Aい / Aな・Nな + んです / んですけど…」',
        meaning: 'Rất hay ra ở hội thoại mở đầu (予約したいんですけど… — Tôi muốn đặt chỗ ấy mà…; これから銀行に行くところなんです). Nhớ N và Aな phải thêm な trước んです!',
        examTag: '🔥 Ra 12/2026, 12/2025 Q10 & 12/2024 Q13',
        sourceBank: 'gp_m1', strictMondai: 1,
        matchRe: /んです|んだ|のです|んだけど/
    },
    {
        id: 'n4_8', num: 8,
        cue: 'Quá khứ → Hiện tại biến đổi dần / Chợt bắt đầu xảy ra',
        formula: '「Vてくる」 (đến hiện tại / bắt đầu) vs 「Vていく」 (từ nay về sau)',
        meaning: '寒くなってきました (gần đây trời trở lạnh dần lên rồi — 12/2024 Q9); 慣れてきた (dần quen rồi); 雨が降ってきた (bắt đầu mưa rồi).',
        examTag: '🔥 Ra 12/2024 Q9 & 7/2026 Q4',
        sourceBank: 'gp_m1', strictMondai: 1,
        matchRe: /てくる|てきた|てきました|ていく/
    },
    {
        id: 'n4_9', num: 9,
        cue: 'Phủ định phỏng đoán "có vẻ không thể..." / Tính từ + にくい・やすい',
        formula: '「Vます + そうにない / そうもない」 • 「Vます + にくい (khó) / やすい (dễ)」',
        meaning: 'Nhìn dấu hiệu thấy KHÔNG có vẻ xảy ra (雨はやみそうにない 7/2023 Q11; 行けそうにない 7/2026 Q13). Đuôi Vます + にくい = khó bị/khó làm (汚れがつきにくくなる 7/2026 Q11).',
        examTag: '🔥 Ra 7/2023 Q11 & 7/2026 Q11, Q13',
        sourceBank: 'gp_m1', strictMondai: 1,
        matchRe: /そうにない|そうもない|にくい|やすい/,
        extraPastIds: ['2023_07_bd_11']
    },
    {
        id: 'n4_10', num: 10,
        cue: 'Mệnh đề nghi vấn lồng trong câu: "có ... hay không" / "làm thế nào"',
        formula: '「Thể thông thường (bỏ だ) + かどうか」 • 「Từ để hỏi + 普通形 + か」',
        meaning: 'Chú ý KHÔNG thêm だ sau Danh từ / Aな trước かどうか! VD: 帰ってからどうするかはまだ決めていません (7/2024 Q6); ストレスになるかどうかわからない (7/2026 ★ Q14).',
        examTag: '🔥 Ra 7/2024 Q6 & 7/2026 ★ Q14',
        sourceBank: 'gp_m1', strictMondai: 1,
        matchRe: /かどうか|するか|どう.*か/
    },
    {
        id: 'n4_11', num: 11,
        cue: 'Từ để hỏi (いつ / どこ / だれ / なに / いくら / どんなに) + câu sau',
        formula: '「Từ để hỏi + Vても / Aくても / Nでも」 (Dù lúc nào/ở đâu/bao nhiêu cũng...)',
        meaning: 'Cặp hô ứng N4 cực dễ ăn điểm: いつ食べに行っても込んでいる (đi ăn lúc nào cũng đông — 7/2026 Q5); どんなに大変でも頑張る (7/2023 M3).',
        examTag: '🔥 Ra 7/2026 Q5 & 7/2023 M3',
        sourceBank: 'gp_m1', strictMondai: 1,
        matchRe: /いつ.*ても|いくら.*ても|どんなに.*ても|何度.*ても/
    },
    {
        id: 'n4_12', num: 12,
        cue: 'Mốc thời hạn (đến tận vs trước hạn) & Ngược ý vs Lý do',
        formula: '「まで」 (kéo dài suốt tới) ≠ 「までに」 (chốt hạn trước) • 「のに」 (thế mà lại) ≠ 「ので」 (vì nên)',
        meaning: 'Phân biệt cực chắc: 5時まで働く (làm suốt đến 5h) vs 5時までに提出する (nộp TRƯỚC 5h). のに mang sắc thái bất ngờ/trách móc; ので nêu lý do khách quan.',
        examTag: '🔥 Ra 7/2023 Q6, Q8 & 7/2024 Q8',
        sourceBank: 'gp_m1', strictMondai: 1,
        matchRe: /までに|まで|のに|ので/,
        extraPastIds: ['2023_07_bd_6', '2023_07_bd_8']
    }
];

const CRAM_VERB_CONJUGATION = [
    { form: 'Thể ます', g1: 'Cột い + ます (書きます)', g2: 'Bỏ る + ます (食べます)', g3: 'します / 来(き)ます', use: 'Lịch sự; ghép +やすい / にくい / すぎる / 始める / 終わる / 続ける' },
    { form: 'Thể て / た', g1: 'う・つ・る→って • む・ぶ・ぬ→んで • く→いて (行く→行って) • ぐ→いで • す→して', g2: 'Bỏ る + て/た (食べて)', g3: 'して / 来(き)て', use: 'Vておく・Vてみる・Vてしまう・Vてある・Vてくる・Vたばかり・Vたまま' },
    { form: 'Thể ない', g1: 'Cột あ + ない (う→わない: 買わない)', g2: 'Bỏ る + ない (食べない)', g3: 'しない / 来(こ)ない', use: 'Vないで・Vずに (không làm mà)・Vなければならない・Vなくてもいい' },
    { form: 'Thể Khả năng', g1: 'Cột え + る (書ける・行ける)', g2: 'Bỏ る + られる (食べられる)', g3: 'できる / 来(こ)られる', use: 'Có thể làm (trợ từ を → が). Hay dùng trong Vられるようになる' },
    { form: 'Thể Điều kiện ば', g1: 'Cột え + ば (書けば)', g2: 'Bỏ る + れば (食べれば)', g3: 'すれば / 来(く)れば', use: 'Nếu... thì; cặp hô ứng VばVるほど (càng... càng...)' },
    { form: 'Thể Bị động', g1: 'Cột あ + れる (書かれる)', g2: 'Bỏ る + られる (食べられる)', g3: 'される / 来(こ)られる', use: 'Bị/được ai làm ([Ai]にVられる). Ra liên tục M1 (建てられた / 続けられている)' },
    { form: 'Thể Sai khiến', g1: 'Cột あ + せる (書かせる)', g2: 'Bỏ る + させる (食べさせる)', g3: 'させる / 来(こ)させる', use: 'Bắt / cho phép ai làm. Lịch sự xin phép: Vさせていただけませんか' },
    { form: 'Sai khiến bị động', g1: 'Cột あ + される (待たされる) ※す→させられる', g2: 'Bỏ る + させられる (食べさせられる)', g3: 'させられる / 来(こ)させられる', use: 'BỊ BẮT phải làm (miễn cưỡng). VD: 30分以上待たされた (7/2026 Q9!)' }
];

const CRAM_TRANS_INTRANS_PAIRS = [
    ['開く (あく)', 'mở (tự mở)', '開ける (あける)', 'mở (cái gì)'],
    ['閉まる (しまる)', 'đóng (tự đóng)', '閉める (しめる)', 'đóng (cái gì)'],
    ['こぼれる', 'bị đổ/tràn ra', 'こぼす', 'làm đổ/tràn'],
    ['割れる (われる)', 'bị vỡ', '割る (わる)', 'làm vỡ / chia'],
    ['消える (きえる)', 'tắt / biến mất', '消す (けす)', 'tắt / xóa'],
    ['集まる (あつまる)', 'tập trung lại', '集める (あつめる)', 'thu thập / gom'],
    ['決まる (きまる)', 'được quyết định', '決める (きめる)', 'quyết định'],
    ['変わる (かわる)', 'thay đổi (tự)', '変える (かえる)', 'làm thay đổi'],
    ['見つかる', 'được tìm thấy', '見つける', 'tìm thấy'],
    ['落ちる (おちる)', 'rơi / rớt', '落とす (おとす)', 'làm rơi'],
    ['壊れる (こわれる)', 'bị hỏng', '壊す (こわす)', 'làm hỏng'],
    ['倒れる (たおれる)', 'bị đổ / ngất', '倒す (たおす)', 'làm đổ / hạ gục'],
    ['治る (なおる)', 'khỏi bệnh / sửa xong', '治す・直す (なおす)', 'chữa bệnh / sửa'],
    ['止まる (とまる)', 'dừng lại (tự)', '止める (とめる)', 'dừng / đỗ xe'],
    ['減る (へる)', 'giảm xuống (tự)', '減らす (へらす)', 'cắt giảm'],
    ['増える (ふえる)', 'tăng lên (tự)', '増やす (ふやす)', 'làm tăng thêm'],
    ['冷える (ひえる)', 'lạnh đi (tự)', '冷やす (ひやす)', 'làm lạnh'],
    ['届く (とどく)', 'được giao tới', '届ける (とどける)', 'giao tới / nộp']
];

const CRAM_N4_VOCAB_TRAPS = [
    { w: '列（れつ）', m: 'hàng, dãy (người/ghế)', ex: '列に並ぶ (xếp hàng) — ra 7/2025 M3 & 12/2026!' },
    { w: '妻（つま）', m: 'vợ (của mình)', ex: '妻と相談する (bàn với vợ) — phân biệt 夫 (おっと = chồng).' },
    { w: '後半（こうはん）', m: 'nửa sau (trận đấu/năm/tháng)', ex: '後半に点を入れる (ghi bàn ở hiệp 2) ↔ 前半 (ぜんはん).' },
    { w: '主に（おもに）', m: 'chủ yếu là', ex: '主に週末に勉強する — cực hay ra cả M1 & Đọc hiểu!' },
    { w: '石油（せきゆ）', m: 'dầu mỏ', ex: '石油を輸入する (nhập khẩu dầu mỏ) — ra 12/2024 M1.' },
    { w: '父母（ふぼ）', m: 'cha mẹ (trang trọng)', ex: '父母の意見 — đọc âm On ふぼ (đừng nhầm ちちはは).' },
    { w: '左右（さゆう）', m: 'trái phải', ex: 'ポケットが左右にある — ra 12/2024 M2 (chú ý thứ tự 左 trước 右 sau!).' },
    { w: '普段（ふだん） vs 普通（ふつう）', m: 'thường ngày vs bình thường', ex: '普段は電車で行く (ngày thường) ≠ 普通のサイズ (cỡ thường).' },
    { w: '確認（かくにん）', m: 'xác nhận, kiểm tra lại', ex: '間違いがないか確認する — gặp dày đặc ở Nghe M1–M2!' },
    { w: '実物（じつぶつ）', m: 'vật thật (ngoài đời)', ex: '写真ではなく実物を見る — ra 7/2024 M5.' }
];

// ==========================================
// 1. 30 MONDAI 1 FORMULAS (4 CLUSTERS) + 5 STAR RULES + 4 M3 RULES
// ==========================================
const CRAM_M1_GROUPS = [
    { id: 'A', icon: '⚡', title: 'Cụm A: Phó Từ Hô Ứng (6 công thức — Dễ ăn điểm nhất!)', desc: 'Thấy đầu câu là chốt thẳng đuôi câu trong 3 giây.' },
    { id: 'B', icon: '👑', title: 'Cụm B: Kính Ngữ • Cho Nhận • Sai Khiến / Bị Động (6 chốt)', desc: 'Chắc chắn ra Câu #13 & 2–3 câu hội thoại — chỉ cần nhìn CHỦ NGỮ LÀ AI!' },
    { id: 'C', icon: '🔗', title: 'Cụm C: Trợ Từ & Trợ Từ + X (8 mẫu trùm đề thật 2021–2023)', desc: 'Học vẹt đúng 1 từ khóa tiếng Việt cho mỗi cụm là ăn ngay 4–5 câu.' },
    { id: 'D', icon: '🧩', title: 'Cụm D: 4 Họ Dễ Nhầm (よう・こと・ばかり・ところ) & 6 Đuôi N3 Tủ (10 mẫu)', desc: 'Nhìn đuôi câu & chữ ngay trước chỗ trống để loại nhanh 2–3 bẫy.' }
];

const CRAM_M1_RULES = [
    // --- CỤM A: PHÓ TỪ HÔ ỨNG ---
    {
        id: 'm1_1', num: 1, group: 'A',
        cue: '決して（けっして） / 少しも（すこしも） / ちっとも / めったに / 全く（まったく）',
        formula: 'Bắt buộc đi với đuôi PHỦ ĐỊNH 「〜ない」',
        meaning: 'Tuyệt đối không • Chút nào cũng không • Hiếm khi • Hoàn toàn không.',
        examTag: '🔥 Ra 7/2022 (ちっとも), 7/2023 (少しも)',
        sourceBank: 'gp_m1', strictMondai: 1,
        matchRe: /決して|けっして|少しも|すこしも|ちっとも|めったに|まったく|全く|必ずしも/,
        extraPastIds: ['2022_07_bd_3', '2023_07_bd_9']
    },
    {
        id: 'm1_2', num: 2, group: 'A',
        cue: 'まるで (Ví von cứ như thể)',
        formula: 'Đi cặp với 「〜ようだ / 〜みたいだ」',
        meaning: 'Cứ y như thể là... (mùa đông mà ấm cứ như mùa xuân).',
        examTag: '⭐ Tủ phó từ hô ứng',
        sourceBank: 'gp_m1', strictMondai: 1,
        matchRe: /まるで|みたいに|かのように/,
        excludeRe: /てみたい/
    },
    {
        id: 'm1_3', num: 3, group: 'A',
        cue: 'もしかしたら / 恐らく（おそらく） / 今にも（いまにも）',
        formula: '「〜かもしれない」 • 「〜だろう」 • 「Vます+そうだ」',
        meaning: 'Có lẽ là (もしかしたら) • Chắc là (恐らく/おそらく) • Sắp sửa ngay trước mắt (今にも（いまにも） + 降りそうだ（ふりそうだ）).',
        examTag: '⭐ Hô ứng phỏng đoán',
        sourceBank: 'gp_m1', strictMondai: 1,
        matchRe: /もしかしたら|おそらく|今にも|いまにも|かもしれない|だろう|そうにない|そうもない|落ちそう/,
        extraPastIds: ['2021_12_bd_10', '2023_07_bd_11']
    },
    {
        id: 'm1_4', num: 4, group: 'A',
        cue: '折角（せっかく） (Mất công / Khó khăn lắm mới)',
        formula: 'Hay đi với 「〜のに」 (uổng phí) hoặc 「〜から」 (nhân dịp)',
        meaning: 'Mất công làm/đến mà lại... (tiếc nuối) hoặc Nhân công... nên hãy...',
        examTag: '⭐ Cực hay bẫy N3',
        sourceBank: 'gp_m1', strictMondai: 1,
        matchRe: /せっかく|折角/
    },
    {
        id: 'm1_5', num: 5, group: 'A',
        cue: 'どうしても / なかなか / わざわざ vs わざと',
        formula: 'どうしても + 〜ない / 〜たい • なかなか + 〜ない',
        meaning: 'どうしても (dù thế nào cũng không / cực muốn) • わざわざ (cất công tốt bụng) ≠ わざと (cố tình xấu).',
        examTag: '🔥 Ra 12/2022 #5 (どうしても)',
        sourceBank: 'gp_m1', strictMondai: 1,
        matchRe: /どうしても|なかなか|わざわざ|わざと/,
        extraPastIds: ['2022_12_bd_5']
    },
    {
        id: 'm1_6', num: 6, group: 'A',
        cue: '遂に（ついに） / ようやく / 次第に（しだいに） / いつの間にか（いつのまにか）',
        formula: 'Đi với đuôi QUÁ KHỨ hoặc BIẾN ĐỔI (〜た / 〜なった)',
        meaning: '遂に（ついに） cuối cùng cũng • 次第に（しだいに） dần dần • いつの間にか（いつのまにか） lúc nào không hay.',
        examTag: '🔥 Ra 12/2021 #2 (ついに)',
        sourceBank: 'gp_m1', strictMondai: 1,
        matchRe: /ついに|遂に|ようやく|やっと|次第に|しだいに|いつの間にか|とうとう/,
        extraPastIds: ['2021_12_bd_2']
    },

    // --- CỤM B: KÍNH NGỮ • CHO NHẬN • SAI KHIẾN / BỊ ĐỘNG ---
    {
        id: 'm1_7', num: 7, group: 'B',
        cue: 'Chủ ngữ là BỀ TRÊN (Thầy/Sếp/Khách) đi • đến • ở • đang...',
        formula: 'いらっしゃる / おいでになる / 〜ていらっしゃる / Nでいらっしゃる',
        meaning: 'Tôn kính của 行く（いく）・来る（くる）・いる・だ. CẤM tuyệt đối dùng cho bản thân!',
        examTag: '🔥 Tủ Kính ngữ (Phần 2)',
        sourceBank: 'gp_m1', strictMondai: 1,
        matchRe: /いらっしゃ|おいでにな/
    },
    {
        id: 'm1_8', num: 8, group: 'B',
        cue: 'BỀ TRÊN nói • biết • xem • ăn/uống • làm',
        formula: 'おっしゃる • ご存じだ（ごぞんじだ） • ご覧になる（ごらんになる） • 召し上がる（めしあがる） • なさる / おVますになる',
        meaning: 'Mẹo: thấy 先生（せんせい）/社長（しゃちょう）/お客様（おきゃくさま） làm hành động → loại ngay Khiêm nhường, chọn Tôn kính! (どちらになさいますか = chọn món nào?)',
        examTag: '🔥 Hay ra hội thoại (Phần 2)',
        sourceBank: 'gp_m1', strictMondai: 1,
        matchRe: /おっしゃ|ご存じ|ごぞんじ|ご覧にな|ごらんにな|召し上が|めしあが|なさ[るいっ]|おVますにな|お.{1,4}にな/
    },
    {
        id: 'm1_9', num: 9, group: 'B',
        cue: 'BẢN THÂN (tôi / nhân viên) hỏi-thăm • xem • gặp • đi • nói • làm cho khách',
        formula: '伺う（うかがう） • 拝見する（はいけんする） • お目にかかる（おめにかかる） • 参る（まいる） • 申す（もうす） • いたす • おVますする / ごNする',
        meaning: 'Khiêm nhường hạ mình nâng đối phương (お持ちします（おもちします） / ご案内します（ごあんないします）).',
        examTag: '🔥 Ra 12/2022 #11 (おります)',
        sourceBank: 'gp_m1', strictMondai: 1,
        matchRe: /伺[ういっ]|うかが|拝見|お目にかか|参[るりっ]|おりま|申[すし]|いたし|おVますする|ごNする|お待ちして|ご案内|お渡し/,
        extraPastIds: ['2022_12_bd_11']
    },
    {
        id: 'm1_10', num: 10, group: 'B',
        cue: 'CÂU #13 HỘI THOẠI: Nhờ vả / Xin phép lịch sự',
        formula: '〜ていただけないでしょうか / 〜ていただけませんか / 〜(さ)せていただけますか',
        meaning: 'Thấy khách nhờ nhân viên hoặc cấp dưới xin phép sếp → 90% chốt 1 trong 3 mẫu này!',
        examTag: '🔥 Ra 12/2021 #13 & 7/2023 #13!',
        sourceBank: 'gp_m1', strictMondai: 1,
        matchRe: /いただけませんか|いただけないでしょうか|いただけますか|いただき|させていた|てもらえますか|てもらえませんか/,
        extraPastIds: ['2021_12_bd_13', '2023_07_bd_13']
    },
    {
        id: 'm1_11', num: 11, group: 'B',
        cue: 'Phân biệt Bị động (受身（うけみ）) • Sai khiến (使役（しえき）) • Bị bắt làm (使役受身（しえきうけみ）)',
        formula: 'Vられる (được/bị) • Vさせる (bắt/cho phép) • Vさせられる / V(a)される (BỊ BẮT làm)',
        meaning: 'Nhìn chủ ngữ: Tên ĐƯỢC gọi (名前が呼ばれる（なまえがよばれる）) → bị động; Aは Bに Vさせられる (bị B bắt làm).',
        examTag: '🔥 Ra 7/2023 #6 (呼ばれる)',
        sourceBank: 'gp_m1', strictMondai: 1,
        matchRe: /受身|bị động|Bị động|使役|sai khiến|Sai khiến|させられ|さされ|わされ/i,
        extraPastIds: ['2023_07_bd_6', '2022_07_bd_13']
    },
    {
        id: 'm1_12', num: 12, group: 'B',
        cue: 'Hướng Cho Nhận: あげる vs もらう vs くれる',
        formula: 'Người ngoài làm cho TÔI → てくれる/てくださる • TÔI nhận/nhờ ai → てもらう/ていただく',
        meaning: 'CẤM dùng 「Xさんは私（わたし）にあげた」 → phải đổi thành 「私にくれた」 hoặc 「私はXさんにもらった」!',
        examTag: '🔥 Ra 7/2022 #11 & 7/2023 #13!',
        sourceBank: 'gp_m1', strictMondai: 1,
        matchRe: /てあげ|てくれ|てもら|てくださ|さしあげ|あげ[るた]|もら[うっい]|くれ[るたな]/,
        excludeRe: /ください/,
        extraPastIds: ['2022_07_bd_11', '2023_07_bd_13']
    },

    // --- CỤM C: TRỢ TỪ & TRỢ TỪ + X ---
    {
        id: 'm1_13', num: 13, group: 'C',
        cue: 'Tại địa điểm / thời điểm / lĩnh vực (văn trang trọng = で)',
        formula: 'Nにおいて / Nにおける + Danh từ',
        meaning: 'Tại (hội trường, đại hội, xã hội hiện đại, lĩnh vực kinh tế...).',
        examTag: '🔥 Ra liên tiếp 12/2021 & 12/2022!',
        sourceBank: 'gp_m1', strictMondai: 1,
        matchRe: /において|における/,
        extraPastIds: ['2021_12_bd_4', '2022_12_bd_2']
    },
    {
        id: 'm1_14', num: 14, group: 'C',
        cue: 'Thấy động từ/cụm đi với trợ từ 「を」 cố định',
        formula: 'を中心に（をちゅうしんに） (lấy làm trung tâm) • を始め（をはじめ） (tiêu biểu là) • をきっかけに (nhân dịp) • を通じて（をつうじて） (thông qua/suốt)',
        meaning: 'Cả 4 mẫu BẮT BUỘC đi trợ từ 「を」 — đừng nhầm thành に hay で!',
        examTag: '🔥 を中心に ra 7/2022 & 7/2023 #1!',
        sourceBank: 'gp_m1', strictMondai: 1,
        matchRe: /を中心に|をはじめ|を始め|をきっかけ|を通じて|を通して/,
        extraPastIds: ['2023_07_bd_1']
    },
    {
        id: 'm1_15', num: 15, group: 'C',
        cue: 'Bộ 3 siêu dễ nhầm: Nói về vs Thái độ đối với vs Đánh giá lập trường ai',
        formula: 'について (về chủ đề) • に対して（にたいして） (đối với / trái với) • にとって (đối với lập trường ai)',
        meaning: 'Mẹo 1 giây: Sau chỗ trống có 「大切だ（たいせつだ） / 難しい（むずかしい） / 必要だ（ひつようだ） / いい経験だ（けいけんだ）」 → chốt ngay 「にとって」!',
        examTag: '⭐ Ra gần như mọi năm',
        sourceBank: 'gp_m1', strictMondai: 1,
        matchRe: /について|に関して|に対して|に対し|にとって/
    },
    {
        id: 'm1_16', num: 16, group: 'C',
        cue: 'Tùy theo (違う（ちがう）/変わる（かわる）) • Do/Bởi (nguyên nhân/tác giả) • Bằng cách',
        formula: 'によって / により / による + Danh từ',
        meaning: 'Thấy cuối câu 「違う（ちがう） / 変わる（かわる） / さまざまだ」 hoặc bị động 「〜によって書かれた（かかれた）」 → chốt 「によって」!',
        examTag: '🔥 Tủ Trợ từ+X & 7/2023 ★',
        sourceBank: 'gp_m1', strictMondai: 1,
        matchRe: /によって|により|による(?!と)/,
        excludeRe: /によると/
    },
    {
        id: 'm1_17', num: 17, group: 'C',
        cue: 'Biến đổi cùng chiều (tuổi tác, lên lớp, thời gian trôi, phát triển)',
        formula: 'に従って（にしたがって） / につれて / に伴って（にともなって）',
        meaning: 'Càng A thì càng B (càng lên lớp cao, thời gian học càng tăng).',
        examTag: '🔥 Ra 7/2023 #2 (にしたがって)',
        sourceBank: 'gp_m1', strictMondai: 1,
        matchRe: /にしたがって|に従って|につれて|にともなって|に伴って/,
        extraPastIds: ['2023_07_bd_2']
    },
    {
        id: 'm1_18', num: 18, group: 'C',
        cue: 'Với tư cách là (thật) vs Giả sử đi nữa (nhượng bộ)',
        formula: 'として (tư cách: 留学生（りゅうがくせい）として) • としても / にしても (giả sử... cũng vẫn)',
        meaning: 'Cũng nhớ thêm: に代わって（にかわって） (thay cho), に基づいて（にもとづいて） (dựa trên), に渡って（にわたって） (kéo dài suốt).',
        examTag: '⭐ Tủ Trợ từ + X',
        sourceBank: 'gp_m1', strictMondai: 1,
        matchRe: /として|としても|にしても|としたら|にかわって|に代わって|にもとづいて|にわたって/
    },
    {
        id: 'm1_19', num: 19, group: 'C',
        cue: 'Phân biệt Liên tục cho tới mốc vs Hạn chót nộp xong trước mốc',
        formula: 'まで (kéo dài: 待つ（まつ）・働く（はたらく）・寝る（ねる）) • までに (hạn chót: 出す（だす）・返す（かえす）・連絡（れんらく）する)',
        meaning: 'Tên được gọi thì chờ liên tục → 「呼ばれるまで待つ（よばれるまでまつ）」; nộp báo cáo trước thứ 6 → 「金曜日（きんようび）までに出す（だす）」.',
        examTag: '🔥 Ra 7/2023 #6 (呼ばれるまで)',
        sourceBank: 'gp_m1', strictMondai: 1,
        matchRe: /まで(?!も)|までに/,
        extraPastIds: ['2023_07_bd_6']
    },
    {
        id: 'm1_20', num: 20, group: 'C',
        cue: 'Giới hạn & So sánh: しか〜ない • ぐらい vs ごろ • より • ほど',
        formula: 'しか + PHỦ ĐỊNH (chỉ) • 思っていた（おもっていた）ほど〜ない (không như nghĩ) • より (= từ, trang trọng)',
        meaning: 'ぐらい = khoảng thời lượng (1か月（いっかげつ）ぐらい); ごろ = mốc giờ (3時（さんじ）ごろ). Thấy 「としか / ぐらいしか」 → đuôi phải có ない!',
        examTag: '🔥 Ra 7/2022 #7 & 7/2023 #3 (しか)!',
        sourceBank: 'gp_m1', strictMondai: 1,
        matchRe: /しか|(?<!に)より|くらい|ぐらい|ほど/,
        excludeRe: /により|ばかり/,
        extraPastIds: ['2022_07_bd_7', '2023_07_bd_3']
    },

    // --- CỤM D: 4 HỌ DỄ NHẦM & 6 ĐUÔI N3 SIÊU TỦ ---
    {
        id: 'm1_21', num: 21, group: 'D',
        cue: 'Họ よう (Biến đổi khả năng vs Cố gắng thói quen vs Cơ chế sẵn)',
        formula: 'ようになる (trở nên có thể) • ようにする (cố gắng làm) • ようになっている (được thiết kế để)',
        meaning: 'なる = tự biến đổi; する = bản thân tự cố gắng duy trì thói quen.',
        examTag: '🔥 Ra 12/2021 #8 & 7/2022 #13!',
        sourceBank: 'gp_m1', strictMondai: 1,
        matchRe: /ようになる|ようになっ|ようにする|ようにして|ようにした|ようになっている|ようにしてください|ように言|ように頼/,
        extraPastIds: ['2021_12_bd_8', '2022_07_bd_13']
    },
    {
        id: 'm1_22', num: 22, group: 'D',
        cue: 'Họ こと (Thỉnh thoảng vs Tự quyết vs Quy định vs Định nghĩa)',
        formula: 'Vる+ことがある (đôi khi) • ことにする (tự quyết) • ことになる (được quy định) • 私（わたし）の夢（ゆめ）は〜ことだ',
        meaning: 'Nhớ thêm: ことはない (không cần thiết phải), ないことはない (không phải là không).',
        examTag: '🔥 Ra 7/2022 #8,#12 & 7/2023 #10!',
        sourceBank: 'gp_m1', strictMondai: 1,
        matchRe: /ことがある|こともあ|ことにする|ことにし|ことになる|ことになっ|ことはない|ないことはない|ことだ/,
        extraPastIds: ['2022_07_bd_8', '2022_07_bd_12', '2022_12_bd_12', '2023_07_bd_10']
    },
    {
        id: 'm1_23', num: 23, group: 'D',
        cue: 'Họ ばかり (Chỉ toàn vs Vừa mới xong vs Không chỉ... mà còn)',
        formula: 'Nばかり / Vてばかりいる (chỉ toàn) • Vたばかりだ (vừa mới) • ばかりでなく〜も (không chỉ mà còn)',
        meaning: 'Cũng để ý: Vるばかりだ = càng ngày càng (chiều xấu: 増える（ふえる）ばかりだ).',
        examTag: '🔥 Tủ 4 Group (Phần 4)',
        sourceBank: 'gp_m1', strictMondai: 1,
        matchRe: /ばかり|ばっかり/
    },
    {
        id: 'm1_24', num: 24, group: 'D',
        cue: 'Họ ところ (Sắp • Đang • Vừa xong • Suýt chút nữa)',
        formula: 'Vるところ (sắp) • Vているところ (đang) • Vたところ (vừa xong) • ところだった (suýt thì)',
        meaning: 'Thấy 「今（いま）ちょうど」(đúng lúc) hoặc 「もう少しで〜ところだった」(suýt chút nữa bị...).',
        examTag: '🔥 Ra 12/2022 #8 (出かけるところ)',
        sourceBank: 'gp_m1', strictMondai: 1,
        matchRe: /ところ(?!が)/,
        extraPastIds: ['2022_12_bd_8']
    },
    {
        id: 'm1_25', num: 25, group: 'D',
        cue: 'Ngay sau chỗ trống có: 続ける（つづける） / だす / すぎる / そうにない / 直す（なおす） / かけ',
        formula: 'Trước nó BẮT BUỘC chia 「Vます (bỏ ます)」!',
        meaning: 'だす (đột nhiên: 降りだす（ふりだす）) • 続ける（つづける） (tiếp tục) • そうにない (không có vẻ sắp) • すぎる (quá mức) • きれない (không xuể).',
        examTag: '🔥 Ra 12/2021 #6,#12 & 7/2023 #5,#11!',
        sourceBank: 'gp_m1', strictMondai: 1,
        matchRe: /Vます.*(続け|つづけ|だす|直す|なおす|かけ|きれる|きれない|すぎる|そうにない|そうもない|やすい|にくい|がち|ぎみ)|直す|かけの|きれない|きれる|降りだす/,
        extraPastIds: ['2021_12_bd_6', '2021_12_bd_12', '2022_07_bd_10', '2023_07_bd_5', '2023_07_bd_11']
    },
    {
        id: 'm1_26', num: 26, group: 'D',
        cue: 'Chỉ nguyên nhân: Kết quả XẤU vs Kết quả TỐT',
        formula: 'せいで (Tại vì → kết quả XẤU) • お陰で（おかげで） (Nhờ có → kết quả TỐT)',
        meaning: 'Đọc đúng vế kết quả cuối câu: đi muộn/hỏng/mệt → せいで; đỗ/khỏe/thành công → お陰で（おかげで）!',
        examTag: '🔥 Ra 7/2022 #9 & 7/2023 #7!',
        sourceBank: 'gp_m1', strictMondai: 1,
        matchRe: /せいで|せいか|おかげで|おかげです/,
        extraPastIds: ['2023_07_bd_7', '2022_07_bd_9']
    },
    {
        id: 'm1_27', num: 27, group: 'D',
        cue: 'Mỗi lần lặp lại vs Tranh thủ lúc chưa thay đổi',
        formula: '度に（たびに） (Mỗi lần Vる là lại...) • うちに (Tranh thủ lúc: 冷めない（さめない）うちに / 若い（わかい）うちに)',
        meaning: '度に（たびに） nhấn mạnh hành động lặp đi lặp lại; うちに nhấn mạnh tranh thủ trước khi muộn.',
        examTag: '🔥 Ra 12/2021 #5 (たびに)',
        sourceBank: 'gp_m1', strictMondai: 1,
        matchRe: /たびに|度に|うちに/,
        extraPastIds: ['2021_12_bd_5']
    },
    {
        id: 'm1_28', num: 28, group: 'D',
        cue: 'Nghe kể lại (〜に聞いた（きいた） / ニュースによると) vs Suy đoán chắc nịch',
        formula: 'らしい (nghe nói / đúng chất) • みたいだ (có vẻ / nghe đâu) • はずがない (chắc chắn KHÔNG)',
        meaning: 'Thấy 「先輩（せんぱい）に聞いた（きいた）んだけど」 hoặc người B đáp 「本当（ほんとう）ですか」 → chốt 「らしい / みたいだ」!',
        examTag: '🔥 Ra 12/2021 #11 & 7/2023 #12!',
        sourceBank: 'gp_m1', strictMondai: 1,
        matchRe: /らしい|(?<!て)みたいだ|(?<!て)みたい(?!です)|はずがない|はずだ/,
        excludeRe: /てみたい/,
        extraPastIds: ['2021_12_bd_11', '2023_07_bd_12']
    },
    {
        id: 'm1_29', num: 29, group: 'D',
        cue: 'Chuẩn bị sẵn cho tương lai vs Trạng thái đã làm sẵn (cửa mở/tên ghi)',
        formula: 'Vておく (chuẩn bị sẵn trước) • Nが + Tha động từ てある (trạng thái ai làm sẵn)',
        meaning: 'Thấy 「あしたの授業（じゅぎょう）のために / 旅行（りょこう）の前（まえ）に」 → chốt 「Vておく」 (VD: 読んで（よんで）おかなければならない).',
        examTag: '🔥 Ra 7/2023 #8 (読んでおく)',
        sourceBank: 'gp_m1', strictMondai: 1,
        matchRe: /て\s*\+?\s*おく|ておいて|ておき|ておか|てある|てあった/,
        extraPastIds: ['2023_07_bd_8']
    },
    {
        id: 'm1_30', num: 30, group: 'D',
        cue: 'Thấy 「どちらが / 誰（だれ）が / いつ」 đầu câu • So sánh 2 mặt • Suy đoán 99%',
        formula: '〜てもおかしくない (cũng không lạ) • に違いない（にちがいない） (chắc chắn là) • 一方で（いっぽうで） (một mặt... mặt khác)',
        meaning: 'Từ nghi vấn (どちらが) bắt buộc hô ứng với 「〜ても」; 2 hoạt động song song/đối chiếu dùng 「一方で（いっぽうで）」.',
        examTag: '🔥 Ra 7/2022 #5 (一方で)',
        sourceBank: 'gp_m1', strictMondai: 1,
        matchRe: /おかしくない|不思議ではない|に違いない|にちがいない|に決まって|一方で/,
        extraPastIds: ['2022_07_bd_5']
    }
];

const CRAM_STAR_RULES = [
    {
        id: 'star_1', num: 1,
        cue: 'Trước một Danh từ (N)',
        formula: 'CHỈ đặt Thể ngắn / 普通形（ふつうけい） (Vる / Vた / Vない / Vている / Aい / Aな / Nの) + N',
        meaning: 'CẤM TUYỆT ĐỐI đặt Vて / Vます / Vば / Vたら đứng ngay trước Danh từ! Luôn nhìn chữ trước ô 1 & sau ô 4 trước.',
        sourceBank: 'gp_star', strictMondai: 2,
        matchRe: /普通形\s*\+\s*N|Định ngữ|định ngữ|Vた\s*\+\s*N|Vている\s*\+\s*N/,
        extraPastIds: ['2021_12_bd_15']
    },
    {
        id: 'star_2', num: 2,
        cue: 'Biến [Trợ từ + X] đứng trước Danh từ',
        formula: 'Gắn の (にとってのN / についてのN / ばかりのN) • Hoặc đổi て→る (に対する（にたいする）N / によるN / におけるN)',
        meaning: 'Tử huyệt ra thi nhiều nhất của Dấu Sao ★! (Ra đề 7/2023 ★: 見すぎ（みすぎ）による目（め）の疲れ（つかれ）).',
        sourceBank: 'gp_star', strictMondai: 2,
        matchRe: /にとっての|についての|としての|における|に関しての|に対しての|に対する|による|に関する|にわたる|に基づく|ばかりの|ための|ままの/,
        extraPastIds: ['2023_07_bd_14']
    },
    {
        id: 'star_3', num: 3,
        cue: 'Trợ từ cách + の + Danh từ',
        formula: 'への • での • からの • までの • との + Danh từ (VD: 母（はは）への手紙（てがみ）)',
        meaning: 'CẤM ghép 「にの」 và 「をの」! Hễ thấy 「に」 cần nối 「の+N」 phải đổi thành 「への」.',
        sourceBank: 'gp_star', strictMondai: 2,
        matchRe: /への|での|からの|までの|との|Trợ từ \+ の \+ N/,
        extraPastIds: ['2022_12_bd_14']
    },
    {
        id: 'star_4', num: 4,
        cue: 'Khóa cụm 「〜という + N」 và 「のは / のが / のを」',
        formula: '普通形（ふつうけい） + という + N (〜という点（てん）で) • 〜のは 〜からだ / 〜ことだ / 〜お陰（おかげ）だ',
        meaning: 'Thấy 「という」 là khóa ngay trước Danh từ; thấy 「のは」 kiểm tra cuối câu có からだ / ことだ không!',
        sourceBank: 'gp_star', strictMondai: 2,
        matchRe: /という|のは.{0,14}(からだ|おかげ|ことだ)|のは|のが|のを/,
        extraPastIds: ['2022_12_bd_18', '2022_07_bd_17', '2023_07_bd_16']
    },
    {
        id: 'star_5', num: 5,
        cue: 'Khóa cặp hô ứng 2 đầu câu trong ★',
        formula: '思っていた（おもっていた） ↔ ほど〜ない • 何回（なんかい）〜ても ↔ なかなか〜ない • Vば ↔ Vほど',
        meaning: 'Ra liên tiếp 3 năm: 12/2021 (思っていたほど), 12/2022 (弾けば弾く（ひけばひく）ほど), 7/2023 (何回練習（れんしゅう）してもなかなか)!',
        sourceBank: 'gp_star', strictMondai: 2,
        matchRe: /ほど|なかなか|Vば\s*\+\s*Vほど|そんなに|あまり|ちっとも|少しも|めったに|決して|どうしても/,
        extraPastIds: ['2021_12_bd_16', '2022_07_bd_14', '2022_12_bd_16', '2023_07_bd_15']
    }
];

const CRAM_M3_RULES = [
    {
        id: 'm3_1', num: 1,
        cue: '8 Liên từ trùm đề thật (Chỉ đọc 1 câu TRƯỚC + 1 câu SAU chỗ trống!)',
        formula: 'Ngược: ところが / しかし / でも / 一方（いっぽう） • KQ: そこで / だから / すると • Lý do: なぜなら • Thêm/Tóm: それに / つまり',
        meaning: 'Đọc câu trước & sau xem CÙNG CHIỀU hay NGƯỢC CHIỀU là gạch ngay được 2–3 đáp án! (でも ra cả 12/2021 & 7/2023).',
        sourceBank: 'gp_m3', strictMondai: 3,
        matchRe: /ところが|しかし|(?<!それ)でも|一方|そこで|だから|すると|なぜなら|それに|つまり/,
        extraPastIds: ['2021_12_bd_19', '2022_07_bd_20', '2023_07_bd_19']
    },
    {
        id: 'm3_2', num: 2,
        cue: '🔥 BẪY KINH ĐIỂN RA 3/4 ĐỀ THẬT (2021–2023): [Danh từ trơn] vs [その / こういう / そこ]',
        formula: 'Nếu danh từ CHƯA từng nhắc trước đó (hoặc đã nhắc tít đoạn 1 cách xa) → KHOANH DANH TỪ TRƠN!',
        meaning: 'Lặp y hệt ở 12/2021 (友達（ともだち）), 12/2022 (温泉（おんせん）), 7/2023 (大学（だいがく）) — bấm nút Xem đề để kiểm chứng ngay 3 câu thật này!',
        sourceBank: 'gp_m3', strictMondai: 3,
        matchRe: /Danh từ trơn|chưa từng nhắc|lần đầu xuất hiện|không dùng chỉ thị từ/i,
        extraPastIds: ['2021_12_bd_20', '2022_12_bd_19', '2023_07_bd_21']
    },
    {
        id: 'm3_3', num: 3,
        cue: 'Phân biệt Chỉ thị từ こ vs そ trong đoạn văn',
        formula: 'そ (それ/その/そこ) = điều VỪA NHẮC câu trước • こ (これ/この/こんな/このように) = điều SẮP KỂ hoặc TÓM TẮT cuối bài',
        meaning: 'Thấy 「先日（せんじつ）、こんなことがあった」 (sắp kể chuyện) hay đoạn cuối 「このように」 (tóm lại) → chọn hệ こ!',
        sourceBank: 'gp_m3', strictMondai: 3,
        matchRe: /^(これ|この|こんな|こう|それ(?!で|に|な|か|と|ほ)|その(?!うえ|上|ため|ほか|他|ころ|頃)|そんな|そう(?!いえ)|ここ|そこ(?!で)|あの|あれ)/,
        onlyKoSoTopic: true,
        extraPastIds: ['2022_07_bd_21']
    },
    {
        id: 'm3_4', num: 4,
        cue: 'Câu cuối cùng của bài M3 (thường là câu #22)',
        formula: 'Ưu tiên đuôi giải thích / cảm ngộ / kết quả tác giả: 〜のです / 〜のだ • 〜と思います（おもいます）/感じました（かんじました） • 〜そうです',
        meaning: 'Luôn kiểm tra thì (hiện tại hay quá khứ) và xem đó là lời giải thích (のです) hay nghe người khác kể lại (そうです).',
        sourceBank: 'gp_m3', strictMondai: 3,
        matchRe: /のです|のだ|と思います|と感じ|そうです|つもりです|ことがあります/,
        extraPastIds: ['2021_12_bd_21', '2021_12_bd_22', '2022_07_bd_22', '2022_12_bd_21', '2022_12_bd_22', '2023_07_bd_22']
    }
];

const CRAM_M6_RULES = [
    {
        id: 'm6_1', num: 1,
        cue: 'Dạng 1 (~40% đề): Giải thích phần gạch chân / Từ chỉ thị — ①「〜」とあるが、何を〜のか • ③「そんなこと / それ」とあるが、それは何か',
        formula: '90% ĐÁP ÁN NẰM NGAY 1–3 CÂU LIỀN TRƯỚC chỗ gạch chân! Tìm đúng câu trước đó rồi ghép đáp án diễn đạt lại (paraphrase).',
        meaning: 'Gặp 「それ・そんなこと・これ・このような」 thì đọc câu liền trước là ăn ngay. Ví dụ thật: T7/2022 (①あきらめ始めていた), T12/2022 (①全然変わらない, ③間違い), T7/2023 (③そんなこと = bán lẻ từng chiếc giày).',
        examTag: '🔥 Ra mọi đề (1–2 câu/bài)',
        sourceBank: 'pastN3', strictMondai: 6,
        extraPastIds: ['2022_07_bd_33', '2022_12_bd_33', '2022_12_bd_35', '2023_07_bd_35']
    },
    {
        id: 'm6_2', num: 2,
        cue: 'Dạng 2: Hỏi NGUYÊN NHÂN / LÝ DO — 〜とあるが、なぜか • どうして〜ことにしたか',
        formula: 'Quét ngay trước & sau gạch chân các dấu hiệu lý do: 「〜からだ / 〜ので / 〜ため / それで / それに / 〜かもしれない」.',
        meaning: '⚠️ BẪY KINH ĐIỂN: Đề hay lôi hành động xảy ra SAU KHI đã quyết định làm đáp án nhiễu (T7/2023: khảo sát 500 cụ làm SAU khi quyết định sản xuất giày; T7/2022: quên tắt nến + nhà nuôi mèo → nguy hiểm do lửa).',
        examTag: '🔥 Hay rơi vào Câu 1 hoặc Câu 3',
        sourceBank: 'pastN3', strictMondai: 6,
        extraPastIds: ['2023_07_bd_33', '2022_07_bd_35']
    },
    {
        id: 'm6_3', num: 3,
        cue: 'Dạng 3: Hỏi CHI TIẾT / CƠ CHẾ / ĐIỀU MỚI BIẾT — 〜を読んで知ったことは何か • どうすればいいか • どんなことがわかったか',
        formula: 'Bắt đúng vế MỚI BIẾT sau chữ 「が」: 「Aことは知っていた（しっていた）が、Bことは初めて（はじめて）知った」 → CHỐT VẾ B!',
        meaning: '⚠️ 2 BẪY CỰC ĐỘC: (1) Đừng chọn thứ đã biết từ trước hoặc tự trải nghiệm trước đó (T7/2022); (2) Với bài cơ chế (T12/2022: làm ấm trung tâm → tỏa nhiệt bề mặt → trung tâm hạ nhiệt), đừng bị lừa đảo ngược bước 1!',
        examTag: '⭐ Thường là Câu 2',
        sourceBank: 'pastN3', strictMondai: 6,
        extraPastIds: ['2022_07_bd_34', '2022_12_bd_34', '2023_07_bd_34']
    },
    {
        id: 'm6_4', num: 4,
        cue: 'Dạng 4 (99% là Câu 4 chốt bài!): Ý định hiện tại / Thái độ tác giả / Điền câu cuối — 今、どのように考えているか • このような姿勢 • 最後の（　）',
        formula: 'Đọc kỹ ĐOẠN CUỐI, bám đuôi chốt ý: 「〜と思う（おもう） / 〜てみようと思う / 〜のである / 実は（じつは）〜 / しかし〜」.',
        meaning: '⚠️ BẪY NHẢY CÓC & PHỦ ĐỊNH CUỐI BÀI: Kiểm tra kỹ đã chốt mua chưa (T7/2022: còn 2 tuần nên muốn tìm hiểu thêm, LOẠI "gửi ngay") & câu phủ định ở cuối (T12/2022: "thực ra không thích vận động" → chọn ngâm bồn nước ấm).',
        examTag: '🔥 Câu #4 (Q36) gần như 100%',
        sourceBank: 'pastN3', strictMondai: 6,
        extraPastIds: ['2022_07_bd_36', '2022_12_bd_36', '2023_07_bd_36']
    },
    {
        id: 'm6_5', num: 5,
        cue: 'Dạng 5: Bài THƯ TỪ / Nhiều nhân vật & mốc thời gian (KHÔNG có gạch chân) — どんな人か • 最後に会ったのはいつか • 今どうしているか',
        formula: 'Lấy bút chì KHOANH NGAY tên từng nhân vật & các con số năm tháng để không bị tráo người hoặc cộng nhầm số năm!',
        meaning: '⚠️ 2 BẪY CHÍ MẠNG (T12/2021): (1) Tráo nhân vật (ghép nghề bạn A sang người viết thư); (2) Phép cộng số năm ("họp lớp kỷ niệm 10 năm ra trường, từ đó đến nay đã 4 năm" → lần cuối gặp là 4 năm trước, KHÔNG phải 10 hay 14!).',
        examTag: '⚠️ Dễ dính bẫy tráo người & số năm',
        sourceBank: 'pastN3', strictMondai: 6,
        extraPastIds: ['2021_12_bd_33', '2021_12_bd_34', '2021_12_bd_35', '2021_12_bd_36']
    }
];

// ==========================================
// 2. PROGRESS PERSISTENCE
// ==========================================
function loadCramProgress() {
    const def = { mastered: {}, steps: {} };
    try {
        const raw = JSON.parse(localStorage.getItem(LS_GP_CRAM_KEY));
        if (raw && typeof raw === 'object') {
            return {
                mastered: { ...(raw.mastered || {}) },
                steps: { ...(raw.steps || {}) }
            };
        }
    } catch (e) {}
    return def;
}

function saveCramProgress(st) {
    try { localStorage.setItem(LS_GP_CRAM_KEY, JSON.stringify(st)); } catch (e) {}
}

function toggleCramRuleMastered(ruleId, event) {
    if (event) event.stopPropagation();
    const st = loadCramProgress();
    if (st.mastered[ruleId]) delete st.mastered[ruleId];
    else st.mastered[ruleId] = true;
    saveCramProgress(st);
    renderGrammarCramView();
}

function toggleCramStepDone(stepId) {
    const st = loadCramProgress();
    if (st.steps[stepId]) delete st.steps[stepId];
    else st.steps[stepId] = true;
    saveCramProgress(st);
    renderGrammarCramView();
}

function setCramMaskMode(enabled) {
    cramMaskMode = !!enabled;
    renderGrammarCramView();
}

function setCramGroupFilter(grp) {
    cramGroupFilter = grp;
    renderGrammarCramView();
}

// ==========================================
// 3. REAL-EXAM POPUP CONNECTOR (REUSES #lookup-exam-modal)
// ==========================================
function getAllCramRuleById(ruleId) {
    return CRAM_N4_CORE_RULES.find(r => r.id === ruleId)
        || CRAM_M1_RULES.find(r => r.id === ruleId)
        || CRAM_STAR_RULES.find(r => r.id === ruleId)
        || CRAM_M3_RULES.find(r => r.id === ruleId)
        || CRAM_M6_RULES.find(r => r.id === ruleId)
        || null;
}

function buildMatchesForCramRule(rule) {
    if (!rule) return [];
    const seen = new Set();
    const collected = [];

    // 1. Explicit real pastN3 showcase questions first (e.g. 2021-2023 M3 traps!)
    if (Array.isArray(rule.extraPastIds) && typeof getLookupIndexBundle === 'function') {
        const bundle = getLookupIndexBundle();
        rule.extraPastIds.forEach(qid => {
            const rec = bundle.byBankQid.get(`pastN3:${qid}`);
            if (rec && !seen.has(rec.key)) {
                seen.add(rec.key);
                collected.push({
                    key: rec.key,
                    bankId: 'pastN3',
                    q: rec.q,
                    sourceGroup: 'past',
                    sourceLabel: rec.sourceLabel,
                    matchReason: '🔥 Đề thi thật 2021–2023 minh họa đúng bẫy này',
                    score: 1200,
                    isPastReal: true
                });
            }
        });
    }

    // 2. STRICT SAME-MONDAI + PINPOINT PATTERN MATCHING (Zero off-topic cross-Mondai or distractor leaks!)
    if (rule.matchRe && typeof getLookupIndexBundle === 'function') {
        const bundle = getLookupIndexBundle();
        bundle.grammarRecords.forEach(rec => {
            if (seen.has(rec.key)) return;

            // Enforce strict Mondai boundary: M1 Cram -> ONLY gp_m1 (never Dấu Sao ★ or M3!),
            // ★ Cram -> ONLY gp_star, M3 Cram -> ONLY gp_m3! (PastN3 real exams are curated via extraPastIds)
            if (rec.bankId !== rule.sourceBank) return;

            // For M3 Chỉ thị từ (#m3_3), require demonstrative topic or non-conjunction answer
            if (rule.onlyKoSoTopic) {
                const isKoSo = /Chỉ thị từ/.test(rec.q.topic || '') || rule.matchRe.test(rec.ansText || '');
                if (!isKoSo) return;
            }

            // Match ONLY against exact pattern_key / rule_tag (NEVER star_order or explain_vi!)
            const pKey = (rec.q.pattern_key || rec.q.rule_tag || '').trim();
            const ans = (rec.ansText || '').trim();
            if (rule.excludeRe && (rule.excludeRe.test(pKey) || rule.excludeRe.test(ans))) return;

            const keyHit = pKey && rule.matchRe.test(pKey);
            const ansHit = !rule.onlyKoSoTopic && ans && rule.matchRe.test(ans);
            if (keyHit || ansHit) {
                seen.add(rec.key);
                collected.push({
                    key: rec.key,
                    bankId: rec.bankId,
                    q: rec.q,
                    sourceGroup: 'same',
                    sourceLabel: rec.sourceLabel,
                    matchReason: '🎯 Đúng chuẩn công thức thẻ này',
                    score: keyHit ? 950 : 860,
                    isPastReal: false
                });
            }
        });
    }

    // 3. Cram-priority sorting: Real JLPT Past Exams (2021–2023) FIRST → Đề Thật Taisaku (Ca 1–6) SECOND → Dự đoán LAST!
    collected.sort((a, b) => {
        const rankOf = (m) => {
            if (m.score >= 1200) return 0; // Curated real 2021–2023 exam showcase
            if (m.q && m.q.source_tier !== 'pred') return 1; // Real Taisaku exam (Ca 1-6)
            return 2; // Dự đoán
        };
        const ra = rankOf(a), rb = rankOf(b);
        if (ra !== rb) return ra - rb;
        return (b.score || 0) - (a.score || 0);
    });

    return collected.slice(0, 15);
}

function openCramRulePopup(ruleId, event) {
    if (event) event.stopPropagation();
    const rule = getAllCramRuleById(ruleId);
    if (!rule || typeof lookupModalState === 'undefined' || typeof renderLookupModal !== 'function') return;

    const matches = buildMatchesForCramRule(rule);
    lookupModalState.isOpen = true;
    lookupModalState.bankId = rule.sourceBank;
    lookupModalState.title = `#${rule.num} • ${rule.formula}`;
    lookupModalState.subtitle = `Dấu hiệu: ${rule.cue} — ${rule.meaning}`;
    lookupModalState.fallbackExampleHtml = `<div style="font-size:14px;"><strong>${rule.formula}</strong><div style="margin-top:6px;">${rule.meaning}</div></div>`;
    lookupModalState.allMatches = matches;
    lookupModalState.filterGroup = 'all';
    lookupModalState.filteredMatches = matches;
    lookupModalState.currentIndex = 0;
    lookupModalState.attempts = {};
    lookupModalState.preparedCache = {};
    lookupModalState.passageExpanded = false;

    const modal = document.getElementById('lookup-exam-modal');
    if (modal) {
        modal.style.display = 'flex';
        modal.setAttribute('aria-hidden', 'false');
    }
    if (typeof document !== 'undefined' && document.body) {
        document.body.style.overflow = 'hidden';
    }
    const revealChk = document.getElementById('lk-autoreveal-toggle');
    if (revealChk) revealChk.checked = lookupModalState.autoReveal;

    renderLookupModal();
}

function handleCramCardClick(event, cardEl, ruleId) {
    if (event && event.target && event.target.closest('button, input, label')) return;
    if (cramMaskMode) {
        const rightBox = cardEl.querySelector('.cram-answer-box');
        if (rightBox) rightBox.classList.toggle('cram-masked');
        return;
    }
    openCramRulePopup(ruleId);
}

// ==========================================
// 4. 1-CLICK SESSION LAUNCHERS (EXACTLY MATCHING THE 1-DAY PLAN)
// ==========================================
function cramSwitchBankSilent(targetBank) {
    if (typeof BANK_CONFIGS === 'undefined' || !BANK_CONFIGS[targetBank]) return false;
    activeBank = targetBank;
    localStorage.setItem(LS_ACTIVE_BANK_KEY, activeBank);
    loadBankState();
    applyBankUI();
    return true;
}

function launchCramM1Shift(shiftNum) {
    if (!cramSwitchBankSilent('gp_m1')) return;
    launchSession(shiftNum, 'drill');
}

function launchCramStarReal20() {
    if (!cramSwitchBankSilent('gp_star')) return;
    const pool = fisherYatesShuffle(getBankDataset('gp_star').filter(q => q.part === 1 || q.part === 2)).slice(0, 20);
    if (pool.length === 0) return;
    startQuizEngine({
        bankId: 'gp_star',
        title: '⭐ Luyện 20 Câu ★ Đề Thật (Phần 1–2)',
        sessionNum: null,
        expectedFullCount: -1,
        pool,
        mode: 'drill',
        isRevenge: false,
        antiRote: { shuffleQ: false, shuffleOpt: true, hideCtx: false, reverseMode: false },
        alreadyShuffled: true
    });
}

function launchCramM3Real20() {
    if (!cramSwitchBankSilent('gp_m3')) return;
    // Keep passage order intact for first 20 questions of Ca 1 (Liên từ & Chỉ thị từ)
    const pool = getBankDataset('gp_m3').filter(q => q.part === 1).slice(0, 20);
    if (pool.length === 0) return;
    startQuizEngine({
        bankId: 'gp_m3',
        title: '📄 Luyện 20 Câu M3 Liên Từ & こ・そ・あ Đề Thật',
        sessionNum: null,
        expectedFullCount: -1,
        pool,
        mode: 'drill',
        isRevenge: false,
        antiRote: { shuffleQ: false, shuffleOpt: true, hideCtx: false, reverseMode: false },
        alreadyShuffled: true
    });
}

function launchCramGrammarRevenge(targetBank) {
    if (!cramSwitchBankSilent(targetBank)) return;
    launchRevengeSession('drill', { shuffleQ: targetBank !== 'gp_m3', shuffleOpt: true });
}

function launchCramPastBunpou(examId, mode = 'exam') {
    if (!cramSwitchBankSilent('pastN3')) return;
    launchPastExam(examId, 'bunpou', mode);
}

function launchCramPastDokkai(examId, mode = 'drill') {
    if (!cramSwitchBankSilent('pastN3')) return;
    launchPastExam(examId, 'dokkai', mode);
}

// ==========================================
// 5. LIVE STATS & RENDERING
// ==========================================
function cramGetBankHistory(bankId) {
    try {
        return JSON.parse(localStorage.getItem(BANK_CONFIGS[bankId].keys.history)) || { sessions: {}, examStats: {} };
    } catch (e) {
        return { sessions: {}, examStats: {} };
    }
}

function cramGetBankMistakeCount(bankId) {
    try {
        const m = JSON.parse(localStorage.getItem(BANK_CONFIGS[bankId].keys.mistakes)) || {};
        return Object.keys(m).length;
    } catch (e) {
        return 0;
    }
}

function renderGrammarCramView() {
    const root = document.getElementById('cram-view-root');
    if (!root) return;

    const prog = loadCramProgress();
    const masteredN4 = CRAM_N4_CORE_RULES.filter(r => prog.mastered[r.id]).length;
    const masteredM1 = CRAM_M1_RULES.filter(r => prog.mastered[r.id]).length;
    const masteredStar = CRAM_STAR_RULES.filter(r => prog.mastered[r.id]).length;
    const masteredM3 = CRAM_M3_RULES.filter(r => prog.mastered[r.id]).length;
    const masteredM6 = CRAM_M6_RULES.filter(r => prog.mastered[r.id]).length;
    const totalAll = CRAM_N4_CORE_RULES.length + CRAM_M1_RULES.length + CRAM_STAR_RULES.length + CRAM_M3_RULES.length + CRAM_M6_RULES.length;
    const masteredAll = masteredN4 + masteredM1 + masteredStar + masteredM3 + masteredM6;
    const pctAll = Math.round((masteredAll / totalAll) * 100);

    const gpM1Hist = cramGetBankHistory('gp_m1');
    const shiftBadge = (sNum) => {
        const rec = gpM1Hist.sessions && gpM1Hist.sessions[sNum];
        if (!rec) return '';
        const pct = Math.round((rec.best / rec.total) * 100);
        return ` <span class="cram-mini-score">${rec.best}/${rec.total} (${pct}%)</span>`;
    };

    const m1RevCnt = cramGetBankMistakeCount('gp_m1');
    const starRevCnt = cramGetBankMistakeCount('gp_star');
    const m3RevCnt = cramGetBankMistakeCount('gp_m3');
    const totalGpRev = m1RevCnt + starRevCnt + m3RevCnt;

    // Filter M1 rules
    const filteredM1 = CRAM_M1_RULES.filter(r => {
        if (cramGroupFilter === 'unmastered') return !prog.mastered[r.id];
        if (cramGroupFilter === 'all') return true;
        return r.group === cramGroupFilter;
    });

    const renderRuleCard = (r, badgePrefix = 'CT') => {
        const isDone = !!prog.mastered[r.id];
        const matchCnt = buildMatchesForCramRule(r).length;
        const maskCls = cramMaskMode ? 'cram-masked' : '';
        return `
            <div class="cram-rule-card ${isDone ? 'is-mastered' : ''} ${!cramMaskMode ? 'lookup-clickable' : ''}" onclick="handleCramCardClick(event, this, '${r.id}')">
                <div class="cram-rule-top">
                    <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                        <span class="q-tag">${badgePrefix} #${r.num}</span>
                        ${r.examTag ? `<span class="freq-pill ${r.examTag.startsWith('🔥') ? '' : 'subtle'}">${r.examTag}</span>` : ''}
                    </div>
                    <div style="display:flex; align-items:center; gap:5px; flex-wrap:wrap;">
                        <button type="button" class="btn-pill lookup-exam-pill" onclick="openCramRulePopup('${r.id}', event)" title="Xem ${matchCnt} câu đề thật (phím ← → lướt câu)">
                            <i class="fa-solid fa-scroll"></i> ${matchCnt} câu đề
                        </button>
                        <button type="button" class="btn-pill ${isDone ? 'ok' : ''}" style="padding:4px 9px; font-size:11.5px;" onclick="toggleCramRuleMastered('${r.id}', event)" title="Đánh dấu đã thuộc lòng">
                            <i class="fa-solid fa-${isDone ? 'circle-check' : 'circle'}"></i> ${isDone ? 'Đã thuộc' : 'Chưa thuộc'}
                        </button>
                    </div>
                </div>
                <div class="cram-rule-body">
                    <div class="cram-cue-box">
                        <div class="cram-box-lbl">${badgePrefix === 'M6' ? '❓ Kiểu câu hỏi hay gặp:' : '👀 Mắt thấy dấu hiệu:'}</div>
                        <div class="cram-cue-text">${r.cue}</div>
                    </div>
                    <div class="cram-arrow-mid">➜</div>
                    <div class="cram-answer-box ${maskCls}">
                        <div class="cram-box-lbl">${badgePrefix === 'M6' ? '🎯 Cách bắt đáp án & Né bẫy:' : '🎯 Khoanh ngay công thức:'}</div>
                        <div class="cram-formula-text">${r.formula}</div>
                        <div class="cram-meaning-text">💡 ${r.meaning}</div>
                    </div>
                </div>
            </div>
        `;
    };

    // Build M1 clusters HTML
    let m1SectionsHtml = '';
    if (filteredM1.length === 0) {
        m1SectionsHtml = `<div style="text-align:center; padding:26px; border-radius:14px; background:var(--hub-ok-bg); color:var(--hub-ok-text); font-weight:700;">🎉 Tuyệt vời! Bạn đã tick thuộc sạch nhóm công thức này rồi!</div>`;
    } else if (cramGroupFilter === 'all' || cramGroupFilter === 'unmastered') {
        CRAM_M1_GROUPS.forEach(grp => {
            const sub = filteredM1.filter(r => r.group === grp.id);
            if (sub.length === 0) return;
            m1SectionsHtml += `
                <div class="cram-cluster-block">
                    <div class="cram-cluster-head">
                        <h4>${grp.icon} ${grp.title}</h4>
                        <span>${grp.desc}</span>
                    </div>
                    <div class="cram-rules-list">
                        ${sub.map(r => renderRuleCard(r, 'CT')).join('')}
                    </div>
                </div>
            `;
        });
    } else {
        const grp = CRAM_M1_GROUPS.find(g => g.id === cramGroupFilter);
        m1SectionsHtml = `
            <div class="cram-cluster-block">
                <div class="cram-cluster-head">
                    <h4>${grp.icon} ${grp.title}</h4>
                    <span>${grp.desc}</span>
                </div>
                <div class="cram-rules-list">
                    ${filteredM1.map(r => renderRuleCard(r, 'CT')).join('')}
                </div>
            </div>
        `;
    }

    root.innerHTML = `
        <!-- HERO BANNER -->
        <div class="panel-card cram-hero-card">
            <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:12px;">
                <div style="flex:1; min-width:0;">
                    <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:6px;">
                        <span class="tier-pill core">📘 Sổ Tay Ôn Tập Ngữ Pháp & Đọc Hiểu N3</span>
                        <span class="q-tag">Ngữ Pháp gộp Từ vựng thành điểm Kiến thức Ngôn ngữ (60đ)</span>
                    </div>
                    <h2 style="margin:0 0 6px 0; font-size:21px; color:var(--hub-text);">📘 Tổng Hợp 30 Công Thức Cốt Lõi & Quy Tắc Làm Bài JLPT N3</h2>
                    <p style="margin:0; font-size:13.5px; color:var(--hub-text-body); line-height:1.55;">
                        Tra cứu nhanh dấu hiệu nhận biết, bấm nút <strong>📜 X câu đề</strong> ở từng thẻ để xem ngay câu đề thi thật đi kèm, hoặc bật chế độ <strong>🙈 Che công thức</strong> để tự kiểm tra trí nhớ bất cứ lúc nào.
                    </p>
                </div>
                <div class="cram-progress-box">
                    <div style="font-size:12px; font-weight:700; color:var(--hub-text-sub);">Tiến độ nắm vững</div>
                    <div style="font-size:24px; font-weight:800; color:var(--primary);">${masteredAll} / ${totalAll} <span style="font-size:13px; color:var(--hub-ok-text);">(${pctAll}%)</span></div>
                    <div class="cram-prog-track"><div class="cram-prog-fill" style="width:${pctAll}%;"></div></div>
                    <div style="font-size:11px; color:var(--hub-text-sub); margin-top:4px;">N4: ${masteredN4}/12 • M1: ${masteredM1}/30 • ★: ${masteredStar}/5 • M3: ${masteredM3}/4 • M6: ${masteredM6}/5</div>
                </div>
            </div>
            <div style="display:flex; flex-wrap:wrap; gap:6px; margin-top:12px; padding-top:10px; border-top:1px dashed var(--hub-border-strong);">
                <button type="button" class="btn-pill primary" style="padding:5px 10px; font-size:12px;" onclick="document.getElementById('cram-n4-anchor')?.scrollIntoView({behavior:'smooth'})">🧱 Nền N4–N3 (63% M1)</button>
                <button type="button" class="btn-pill" style="padding:5px 10px; font-size:12px;" onclick="document.getElementById('cram-m1-anchor')?.scrollIntoView({behavior:'smooth'})">⚡ 30 CT M1</button>
                <button type="button" class="btn-pill" style="padding:5px 10px; font-size:12px;" onclick="document.getElementById('cram-star-anchor')?.scrollIntoView({behavior:'smooth'})">⭐ 5 Quy tắc ★</button>
                <button type="button" class="btn-pill" style="padding:5px 10px; font-size:12px;" onclick="document.getElementById('cram-m3-anchor')?.scrollIntoView({behavior:'smooth'})">📄 4 Quy tắc M3</button>
                <button type="button" class="btn-pill" style="padding:5px 10px; font-size:12px;" onclick="document.getElementById('cram-m6-anchor')?.scrollIntoView({behavior:'smooth'})">📖 Trường Văn M6 (5 dạng)</button>
                <button type="button" class="btn-pill warn" style="padding:5px 10px; font-size:12px;" onclick="document.getElementById('cram-clock-anchor')?.scrollIntoView({behavior:'smooth'})">⏱️ Phân bổ 70p NP+ĐH</button>
            </div>
        </div>

        <!-- PART 0: N4–N3 FOUNDATION (63.1% OF REAL 2024-2026 M1 EXAMS) -->
        <div class="panel-card" id="cram-n4-anchor" style="border-color: var(--primary);">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:12px;">
                <h3 style="margin:0;">
                    <span><i class="fa-solid fa-layer-group" style="color:var(--primary);"></i> Phần 0: Nền Tảng N4–N3 Hay Ra Đề Thật (${masteredN4}/12 mẫu + Bảng Chia Thể & Tự–Tha Động Từ)</span>
                </h3>
                <div style="display:flex; gap:7px; flex-wrap:wrap;">
                    <button type="button" class="btn-pill primary" style="font-size:12px; padding:6px 11px;" onclick="launchCramM1Shift(1)">
                        <i class="fa-solid fa-play"></i> Luyện Phần 1: NP Nền (43c)
                    </button>
                    <button type="button" class="btn-pill ${cramMaskMode ? 'primary' : ''}" style="font-size:12px; padding:6px 11px;" onclick="setCramMaskMode(!cramMaskMode)">
                        <i class="fa-solid fa-${cramMaskMode ? 'eye' : 'eye-slash'}"></i> ${cramMaskMode ? 'Hiện công thức' : 'Che để tự nhẩm'}
                    </button>
                </div>
            </div>

            <details open style="margin-bottom:14px; background:var(--hub-surface-2); border:1px solid var(--hub-border-strong); border-radius:12px; padding:12px 14px;">
                <summary style="cursor:pointer; font-weight:800; font-size:14px; color:var(--hub-text);">📐 Bảng Chia Thể Động Từ Cốt Lõi (Nhóm I / II / III — Bấm để thu gọn/mở rộng)</summary>
                <div style="overflow-x:auto; margin-top:10px;">
                    <table style="width:100%; border-collapse:collapse; font-size:12.5px; color:var(--hub-text-body); min-width:580px;">
                        <thead>
                            <tr style="background:var(--hub-banner-bg); color:var(--hub-text); text-align:left;">
                                <th style="padding:8px; border:1px solid var(--hub-border);">Thể</th>
                                <th style="padding:8px; border:1px solid var(--hub-border);">Nhóm I (う)</th>
                                <th style="padding:8px; border:1px solid var(--hub-border);">Nhóm II (る)</th>
                                <th style="padding:8px; border:1px solid var(--hub-border);">Nhóm III (する・来る)</th>
                                <th style="padding:8px; border:1px solid var(--hub-border);">Ứng dụng hay thi N3</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${CRAM_VERB_CONJUGATION.map(row => `
                                <tr>
                                    <td style="padding:7px 8px; border:1px solid var(--hub-border); font-weight:700; color:var(--primary); white-space:nowrap;">${row.form}</td>
                                    <td style="padding:7px 8px; border:1px solid var(--hub-border);">${row.g1}</td>
                                    <td style="padding:7px 8px; border:1px solid var(--hub-border);">${row.g2}</td>
                                    <td style="padding:7px 8px; border:1px solid var(--hub-border);">${row.g3}</td>
                                    <td style="padding:7px 8px; border:1px solid var(--hub-border);">${row.use}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </details>

            <div class="cram-rules-list" style="margin-bottom:14px;">
                ${CRAM_N4_CORE_RULES.map(r => renderRuleCard(r, 'N4')).join('')}
            </div>

            <details style="margin-bottom:10px; background:var(--hub-surface-2); border:1px solid var(--hub-border-strong); border-radius:12px; padding:12px 14px;">
                <summary style="cursor:pointer; font-weight:800; font-size:14px; color:var(--hub-text);">🔁 18 Cặp Tự Động Từ (が) ↔ Tha Động Từ (を) N4–N3 Hay Bẫy</summary>
                <div style="overflow-x:auto; margin-top:10px;">
                    <table style="width:100%; border-collapse:collapse; font-size:12.5px; color:var(--hub-text-body); min-width:500px;">
                        <thead>
                            <tr style="background:var(--hub-banner-bg); color:var(--hub-text); text-align:left;">
                                <th style="padding:7px 8px; border:1px solid var(--hub-border);">Tự động từ (Nが + V)</th>
                                <th style="padding:7px 8px; border:1px solid var(--hub-border);">Nghĩa</th>
                                <th style="padding:7px 8px; border:1px solid var(--hub-border);">Tha động từ (Nを + V)</th>
                                <th style="padding:7px 8px; border:1px solid var(--hub-border);">Nghĩa</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${CRAM_TRANS_INTRANS_PAIRS.map(p => `
                                <tr>
                                    <td style="padding:6px 8px; border:1px solid var(--hub-border); font-weight:700; color:var(--hub-ok-text);">${p[0]}</td>
                                    <td style="padding:6px 8px; border:1px solid var(--hub-border);">${p[1]}</td>
                                    <td style="padding:6px 8px; border:1px solid var(--hub-border); font-weight:700; color:var(--hub-warn-text);">${p[2]}</td>
                                    <td style="padding:6px 8px; border:1px solid var(--hub-border);">${p[3]}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </details>

            <details style="background:var(--hub-surface-2); border:1px solid var(--hub-border-strong); border-radius:12px; padding:12px 14px;">
                <summary style="cursor:pointer; font-weight:800; font-size:14px; color:var(--hub-text);">⚠️ 10 Từ N4–Đời Sống Hay Rớt Điểm Trong Đề N3 (2024–2026)</summary>
                <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(250px, 1fr)); gap:8px; margin-top:10px;">
                    ${CRAM_N4_VOCAB_TRAPS.map(t => `
                        <div style="padding:8px 10px; border-radius:9px; background:var(--hub-surface); border:1px solid var(--hub-border); font-size:12.5px;">
                            <div style="font-weight:800; color:var(--primary);">${t.w} <span style="font-weight:600; color:var(--hub-text);">— ${t.m}</span></div>
                            <div style="color:var(--hub-text-sub); margin-top:3px;">${t.ex}</div>
                        </div>
                    `).join('')}
                </div>
            </details>
        </div>

        <!-- 30 MONDAI 1 FORMULAS -->
        <div class="panel-card" id="cram-m1-anchor">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:12px;">
                <h3 style="margin:0;">
                    <span><i class="fa-solid fa-bolt" style="color:var(--primary);"></i> Phần 1: 30 Công Thức Trọng Tâm Mondai 1 (${masteredM1}/30 đã thuộc)</span>
                </h3>
                <div style="display:flex; gap:7px; flex-wrap:wrap;">
                    <button type="button" class="btn-pill ${!cramMaskMode ? 'primary' : ''}" onclick="setCramMaskMode(false)">
                        <i class="fa-solid fa-eye"></i> Hiện tất cả (Bấm thẻ xem đề)
                    </button>
                    <button type="button" class="btn-pill ${cramMaskMode ? 'primary' : ''}" onclick="setCramMaskMode(true)">
                        <i class="fa-solid fa-eye-slash"></i> 🙈 Che công thức (Tự nhẩm)
                    </button>
                </div>
            </div>

            <div class="cram-filter-row">
                <button type="button" class="lk-filter-pill ${cramGroupFilter === 'all' ? 'active' : ''}" onclick="setCramGroupFilter('all')">Tất cả (30)</button>
                <button type="button" class="lk-filter-pill ${cramGroupFilter === 'unmastered' ? 'active' : ''}" onclick="setCramGroupFilter('unmastered')">🔥 Chưa thuộc (${30 - masteredM1})</button>
                <button type="button" class="lk-filter-pill ${cramGroupFilter === 'A' ? 'active' : ''}" onclick="setCramGroupFilter('A')">⚡ Cụm A: Phó từ (6)</button>
                <button type="button" class="lk-filter-pill ${cramGroupFilter === 'B' ? 'active' : ''}" onclick="setCramGroupFilter('B')">👑 Cụm B: Kính ngữ (6)</button>
                <button type="button" class="lk-filter-pill ${cramGroupFilter === 'C' ? 'active' : ''}" onclick="setCramGroupFilter('C')">🔗 Cụm C: Trợ từ+X (8)</button>
                <button type="button" class="lk-filter-pill ${cramGroupFilter === 'D' ? 'active' : ''}" onclick="setCramGroupFilter('D')">🧩 Cụm D: 4 Họ & Đuôi N3 (10)</button>
            </div>

            ${m1SectionsHtml}
        </div>

        <!-- 5 STAR RULES -->
        <div class="panel-card" id="cram-star-anchor">
            <h3>
                <span><i class="fa-solid fa-star" style="color:var(--hub-warn-text);"></i> Phần 2: 5 Quy Tắc "Khóa Cặp" Dấu Sao ★ (${masteredStar}/5 đã thuộc)</span>
                <button type="button" class="btn-pill primary" style="font-size:12.5px; padding:6px 12px;" onclick="launchCramStarReal20()">
                    <i class="fa-solid fa-play"></i> Thực hành 20 câu ★ ngay
                </button>
            </h3>
            <div class="cram-rules-list">
                ${CRAM_STAR_RULES.map(r => renderRuleCard(r, '★')).join('')}
            </div>
        </div>

        <!-- 4 MONDAI 3 PASSAGE RULES -->
        <div class="panel-card" id="cram-m3-anchor">
            <h3>
                <span><i class="fa-solid fa-file-lines" style="color:var(--primary);"></i> Phần 3: 4 Quy Tắc Vàng Đoạn Văn M3 (${masteredM3}/4 đã thuộc)</span>
                <button type="button" class="btn-pill primary" style="font-size:12.5px; padding:6px 12px;" onclick="launchCramM3Real20()">
                    <i class="fa-solid fa-play"></i> Thực hành 20 câu M3 ngay
                </button>
            </h3>
            <div class="cram-rules-list">
                ${CRAM_M3_RULES.map(r => renderRuleCard(r, 'M3')).join('')}
            </div>
        </div>

        <!-- PART 4: CHOUBUN MONDAI 6 PLAYBOOK (16 REAL N3 QUESTIONS 2021-2023) -->
        <div class="panel-card" id="cram-m6-anchor" style="border-color: var(--primary);">
            <h3>
                <span><i class="fa-solid fa-book-open-reader" style="color:var(--primary);"></i> Phần 4: Cẩm Nang Trường Văn (問題6 — 長文 • 5 Dạng Hay Hỏi • ${masteredM6}/5 đã thuộc)</span>
                <div style="display:flex; gap:6px; flex-wrap:wrap;">
                    <button type="button" class="btn-pill primary" style="font-size:12px; padding:6px 11px;" onclick="launchCramPastDokkai('2023_07', 'drill')">
                        <i class="fa-solid fa-bolt"></i> Chữa Đọc Hiểu T7/2023
                    </button>
                    <button type="button" class="btn-pill" style="font-size:12px; padding:6px 11px;" onclick="launchCramPastDokkai('2022_12', 'drill')">
                        <i class="fa-solid fa-bolt"></i> Chữa Đọc Hiểu T12/2022
                    </button>
                </div>
            </h3>

            <div style="padding:11px 13px; border-radius:11px; background:var(--hub-banner-bg); border:1px solid var(--hub-border-strong); margin-bottom:12px; font-size:13px; color:var(--hub-text-body); line-height:1.58;">
                <div style="font-weight:800; color:var(--hub-text); margin-bottom:4px;">📌 Quy tắc vàng Trường Văn (1 bài ~550–650 chữ • 4 câu điểm rất cao):</div>
                <strong>4 câu hỏi LUÔN ĐI XUÔI TỪ TRÊN XUỐNG DƯỚI theo từng đoạn!</strong>
                CẤM đọc hết cả bài mới xem câu hỏi → <strong>Đọc câu hỏi 1 → đọc đoạn 1–2 khoanh Câu 1 → đọc câu hỏi 2 → đọc tiếp đoạn 2–3…</strong> (cuốn chiếu từng đoạn). Bấm nút <strong>📜 X câu đề</strong> ở từng thẻ dưới đây để mở trực tiếp 16 câu Trường văn thật 2021–2023!
            </div>

            <div class="cram-rules-list">
                ${CRAM_M6_RULES.map(r => renderRuleCard(r, 'M6')).join('')}
            </div>

            <div style="margin-top:14px; padding:12px 14px; border-radius:12px; background:var(--hub-danger-bg); border:1px solid var(--hub-danger-border); font-size:13px; color:var(--hub-text-body); line-height:1.62;">
                <strong style="color:var(--hub-danger-text); display:block; margin-bottom:5px;">🛡️ 3 Luật Loại Trừ Nhanh Khi Phân Vân 2 Đáp Án Đọc Hiểu:</strong>
                <ul style="margin:0; padding-left:18px;">
                    <li><strong>Loại đáp án nói quá / cực đoan:</strong> Thấy <code>必ず / 絶対に / すべて / 全く〜ない / 〜だけ</code> trong khi bài viết nói nhẹ (<code>〜かもしれない / 少なくない / 〜と思う</code>) → <strong>90% là BẪY!</strong></li>
                    <li><strong>Cẩn thận đáp án copy y nguyên chữ trong bài:</strong> Hay gài lỗi <em>đúng từ nhưng sai chủ ngữ / sai thời điểm</em>. Đáp án đúng thường <strong>paraphrase (nói lái bằng từ đồng nghĩa)</strong> gọn hơn (VD: "quên tắt nến + nhà nuôi mèo" → "nguy hiểm do lửa").</li>
                    <li><strong>Bám chữ chuyển ý ngược <code>しかし / だが / でも / ところが</code>:</strong> Ý <strong>SAU</strong> từ nối ngược mới là ý thật tác giả muốn chốt (vế trước chỉ là mồi nhử).</li>
                </ul>
            </div>
        </div>

        <!-- EXAM ROOM SURVIVAL FOOTER -->
        <div class="panel-card" id="cram-clock-anchor" style="background:var(--hub-warn-bg); border-color:var(--hub-warn-border);">
            <h3 style="margin-bottom:8px; color:var(--hub-warn-text);">
                <span><i class="fa-solid fa-stopwatch"></i> Phân Bổ Thời Gian Làm Bài (70 Phút: Ngữ Pháp + Đọc Hiểu)</span>
            </h3>
            <ul style="margin:0; padding-left:20px; font-size:13.5px; color:var(--hub-text-body); line-height:1.7;">
                <li><strong>Nhịp chia giờ chuẩn 70 phút:</strong> Ngữ pháp <strong>15–18p</strong> → <strong>Mondai 7 (Tìm kiếm thông tin — 2 câu dễ nhất làm TRƯỚC!) 5–6p</strong> → Mondai 4 (Đoạn ngắn, 4c) <strong>10–12p</strong> → Mondai 5 (Trung văn, 6c) <strong>18–20p</strong> → <strong>Mondai 6 (Trường văn, 4c) 12–15p</strong> (~3–3.5p/câu).</li>
                <li><strong>Câu Dấu sao ★ quá 45 giây chưa ra</strong> → khóa cặp chắc nhất, loại 2 đáp án sai, khoanh đại rồi <strong>chuyển câu ngay</strong>, bảo vệ 50+ phút cho Đọc hiểu (Đọc hiểu có điểm liệt riêng 19/60!).</li>
                <li><strong>Đọc ngay chữ trước/sau chỗ trống & đuôi câu trước khi dịch:</strong> 70% câu Ngữ pháp N3 gạch ngay được 2–3 đáp án sai thể chia / sai hô ứng mà chưa cần dịch cả câu!</li>
            </ul>
        </div>
    `;
}
