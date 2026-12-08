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
    {
        id: 'v_dict',
        form: '1. Thể từ điển (る)',
        g1: 'Giữ nguyên đuôi cột う (書く・買う)',
        g2: 'Giữ nguyên đuôi る (食べる・見る)',
        g3: 'する / 来(く)る',
        purpose: 'Dạng gốc tra từ điển; dùng để nói thân mật ở hiện tại/tương lai, bổ nghĩa trực tiếp cho danh từ (読む本 = sách sẽ đọc), và làm gốc nối cho hàng loạt mẫu N4–N3.',
        patterns: ['Vる + ことができる', 'Vる + つもりだ', 'Vる + まえに', 'Vる + ことにする / ことになる', 'Vる + ようにする', 'Vる + たびに', 'Vる + うちに', 'Vる + ところだ (sắp sửa)', 'Vる + はずだ / わけだ'],
        examples: [
            { jp: 'この歌を聞くたびに、大学時代のことを思い出す。', vi: 'Cứ mỗi lần nghe bài hát này tôi lại nhớ thời đại học. (Đề 7/2024)' },
            { jp: 'これから銀行に行くところなんです。', vi: 'Tôi sắp sửa đi đến ngân hàng đây ạ. (Đề 12/2024)' }
        ],
        trap: 'Nhóm I có nhiều động từ kết thúc bằng る (帰る・入る・走る・知る・切る・減る) — ĐỪNG nhầm sang Nhóm II khi chia các thể khác!',
        sourceBank: 'gp_m1',
        matchRe: /たびに|うちに|つもり|ことにする|ことになる|ようにする|ところだ/,
        extraPastIds: ['2021_12_bd_5', '2022_07_bd_6', '2022_07_bd_8', '2022_07_bd_12', '2022_12_bd_8', '2023_07_bd_10', '2023_12_bd_18']
    },
    {
        id: 'v_masu',
        form: '2. Thể lịch sự (ます)',
        g1: 'う → い + ます (書きます)',
        g2: 'Bỏ る + ます (食べます)',
        g3: 'します / 来(き)ます',
        purpose: 'Dùng trong giao tiếp lịch sự hàng ngày. Trong đề JLPT N3, phần gốc Vます (bỏ ます đi) là "móc khóa" để ghép thành động từ kép, tính từ ghép và kính ngữ.',
        patterns: ['Vます + やすい / にくい', 'Vます + すぎる', 'Vます + 始める / 終わる / 続ける', 'Vます + だす (chợt bật ra)', 'Vます + かける (đang dở)', 'Vます + そうだ (có vẻ sắp)', 'Vます + ながら', 'お + Vます + になる / する'],
        examples: [
            { jp: '急に雨が降りだしたので、近くの喫茶店に入った。', vi: 'Đột nhiên trời đổ mưa nên tôi vội vào quán cà phê gần đó. (Đề 7/2023)' },
            { jp: '革の靴にこのクリームを塗ると、汚れがつきにくくなる。', vi: 'Bôi kem này lên giày da thì vết bẩn sẽ khó bám hơn. (Đề 7/2026)' }
        ],
        trap: 'Hậu tố ghép như すぎる / にくい / やすい / だす / 続ける / そうだ LUÔN nối trực tiếp vào gốc Vます (使い続ける ✓, KHÔNG dùng 使う続ける ✗).',
        sourceBank: 'gp_m1',
        matchRe: /続ける|だす|にくい|やすい|すぎる|かけ|終わる|始める|そうにない|落ちそう/,
        extraPastIds: ['2021_12_bd_6', '2021_12_bd_10', '2021_12_bd_12', '2022_07_bd_10', '2023_07_bd_5', '2023_07_bd_11', '2023_12_bd_12']
    },
    {
        id: 'v_nai',
        form: '3. Thể phủ định (ない)',
        g1: 'う → あ + ない ※う→わない',
        g2: 'Bỏ る + ない (食べない)',
        g3: 'しない / 来(こ)ない',
        purpose: 'Phủ định thân mật ("không làm") và tạo toàn bộ nhóm mẫu nghĩa vụ (phải làm), miễn trừ (không cần làm), hoặc làm việc B mà không làm việc A.',
        patterns: ['Vないでください', 'Vなければならない / ないと', 'Vなくてもいい', 'Vないほうがいい', 'Vないで / Vずに (không làm mà)', '少しも / 決して / 1ページも + Vない', 'しか + Vない'],
        examples: [
            { jp: '朝ごはんを食べずに、会社へ行ってしまった。', vi: 'Tôi đã đi làm luôn mà không ăn sáng.' },
            { jp: '明日の授業までにテキストを読んでおかなければならない。', vi: 'Trước buổi học ngày mai tôi phải đọc sẵn giáo trình. (Đề 7/2023)' }
        ],
        trap: '2 ngoại lệ chết người: (1) Đuôi う đổi thành わ chứ KHÔNG phải あ (買う → 買わない, 言う → 言わない); (2) ある phủ định là ない (KHÔNG có あらない); (3) Vずに = Vないで, riêng する → せずに!',
        sourceBank: 'gp_m1',
        matchRe: /ずに|ないで|なければ|なくてもいい|ないほうがいい|しか/,
        extraPastIds: ['2022_12_bd_7', '2023_07_bd_3', '2023_07_bd_8', '2023_12_bd_5', '2023_12_bd_10']
    },
    {
        id: 'v_te',
        form: '4. Thể て',
        g1: 'う・つ・る→って / む・ぶ・ぬ→んで / く→いて / ぐ→いで / す→して',
        g2: 'Bỏ る + て (食べて)',
        g3: 'して / 来(き)て',
        purpose: '"Keo dán đa năng" số 1 tiếng Nhật: nối chuỗi hành động, nêu nguyên nhân nhẹ, yêu cầu, và ghép toàn bộ hệ thống trợ động từ N4–N3 xuất hiện dày nhất trong đề.',
        patterns: ['Vている (đang / trạng thái)', 'Vておく (làm sẵn — khẩu ngữ 〜とく)', 'Vてある (đã làm sẵn)', 'Vてみる (thử làm)', 'Vてしまう (lỡ mất / xong hết)', 'Vてくる / Vていく', 'Vてほしい', 'Vてあげる / くれる / もらう', 'Vてもいい / Vても (dù)'],
        examples: [
            { jp: 'この会議室、あとでまた使うので、エアコンはつけたままにしておいてください。', vi: 'Phòng họp này lát nữa dùng tiếp nên hãy cứ để điều hòa bật sẵn nhé. (Đề 7/2024)' },
            { jp: '料理の楽しさを子どもたちに知ってほしいと思っている。', vi: 'Tôi muốn các em nhỏ biết được niềm vui của việc nấu ăn. (Đề 7/2026)' }
        ],
        trap: 'Ngoại lệ BẮT BUỘC thuộc: 行く → 行って (KHÔNG phải 行いて!). Khi đi với 来る đọc là きて (khác với こない / くる).',
        sourceBank: 'gp_m1',
        matchRe: /ておく|てお|てある|てみ|てしま|てくる|てきた|てほしい|ても/,
        extraPastIds: ['2021_12_bd_7', '2021_12_bd_9', '2021_12_bd_13', '2022_07_bd_11', '2022_12_bd_13', '2023_07_bd_13', '2023_12_bd_6', '2023_12_bd_15', '2023_12_bd_17']
    },
    {
        id: 'v_ta',
        form: '5. Thể quá khứ (た)',
        g1: 'Giống Thể て, đổi て→た / で→だ',
        g2: 'Bỏ る + た (食べた)',
        g3: 'した / 来(き)た',
        purpose: 'Diễn tả hành động đã xảy ra (quá khứ thông thường), trải nghiệm, lời khuyên "nên làm", và các mốc trạng thái vừa mới xong / giữ nguyên.',
        patterns: ['Vたほうがいい (nên làm)', 'Vたことがある (đã từng)', 'Vたり〜Vたりする', 'Vたら (nếu / sau khi)', 'Vたばかり (vừa mới xong)', 'Vたところ (vừa tức thì)', 'Vたまま (giữ nguyên trạng thái)', 'Vたとおり (đúng như)', 'Vたっきり'],
        examples: [
            { jp: '大事なレシートをズボンのポケットに入れたまま洗濯してしまった。', vi: 'Tôi để nguyên hóa đơn quan trọng trong túi quần rồi giặt mất. (Đề 12/2024)' },
            { jp: '熱が下がっても、五日間薬を飲んだほうがいいでしょうか。', vi: 'Dù hạ sốt rồi tôi vẫn nên uống thuốc đủ 5 ngày phải không ạ? (Đề 7/2025)' }
        ],
        trap: 'Bẫy siêu hay sai ở M1: Khuyên NÊN làm BẮT BUỘC dùng Thể た (はいてみたほうがいい ✓, KHÔNG dùng Vるほうがいい trừ khi so sánh tổng quát). Khuyên KHÔNG NÊN mới dùng Thể ない!',
        sourceBank: 'gp_m1',
        matchRe: /たほうがいい|たばかり|たまま|たとおり|たところ|たら|たことがある/,
        extraPastIds: ['2021_12_bd_18', '2022_12_bd_12', '2023_07_bd_7', '2023_07_bd_16', '2023_12_bd_13']
    },
    {
        id: 'v_vol',
        form: '6. Thể ý chí (よう)',
        g1: 'う → お + う (書こう・待とう)',
        g2: 'Bỏ る + よう (食べよう)',
        g3: 'しよう / 来(こ)よう',
        purpose: 'Rủ rê thân mật ("cùng làm nhé"), đề nghị làm giúp (〜あげようか), hoặc nói rõ ý định đang nung nấu và nỗ lực sắp sửa hành động.',
        patterns: ['Vようか (tôi làm giúp nhé / cùng làm nhé?)', 'Vようと思う / 思っている (dự định)', 'Vようとする (cố gắng / sắp sửa thì...)', 'Vようとしない (không chịu làm)', 'Vようではないか (chúng ta hãy cùng...)'],
        examples: [
            { jp: '雨が降っているし、車で送ってあげようか。', vi: 'Trời đang mưa, để bố chở con bằng ô tô nhé? (Đề 12/2024)' },
            { jp: '玄関の鍵を開けようとしたとき、鍵がないことに気づいた。', vi: 'Đúng lúc định mở khóa cửa ra vào thì tôi mới nhận ra không có chìa khóa.' }
        ],
        trap: 'Phân biệt Vようと思う (mới nảy ra ý định ngay lúc nói) vs Vようと思っている (đã dự định từ trước, dùng được cho cả ngôi thứ 3). Và nhớ 来る → こよう (đọc こ, không phải く)!',
        sourceBank: 'gp_m1',
        matchRe: /ようと思|ようとする|ようとした|ようとしない|ようか|あげよう|開こう|させよう/,
        extraPastIds: ['2023_12_bd_13']
    },
    {
        id: 'v_ba',
        form: '7. Thể điều kiện (ば)',
        g1: 'う → え + ば (書けば・急げば)',
        g2: 'Bỏ る + れば (食べれば)',
        g3: 'すれば / 来(く)れば',
        purpose: 'Diễn tả điều kiện giả định "nếu A thì B" (nhấn vào điều kiện cần để đạt kết quả), lời hối tiếc "giá mà", và cấu trúc tỉ lệ thuận "càng... càng...".',
        patterns: ['Vば + Vるほど (càng... càng...)', 'Vばよかった (giá mà đã...)', 'Vばいい / ばいいのに (chỉ cần... là được)', 'Vなければ〜ない', 'できれば (nếu có thể)'],
        examples: [
            { jp: 'ギターは弾けば弾くほど、上手に弾けるようになる。', vi: 'Đàn guitar càng đánh nhiều thì càng chơi giỏi hơn. (Đề 12/2025 ★)' },
            { jp: 'できれば、もう少し駅から近いところがいいんですが。', vi: 'Nếu được thì tôi muốn chỗ gần ga hơn một chút ạ. (Đề 7/2023)' }
        ],
        trap: 'Bẫy Dấu sao ★ siêu tủ: Trong 「Vば Vるほど」, vế trước ば chia Thể điều kiện, vế trước ほど chia Thể từ điển của CÙNG một động từ (増えれば増えるほど). Tính từ い đổi い→ければ (安ければ安いほど).',
        sourceBank: 'gp_m1',
        matchRe: /ば.*ほど|ばよかった|ばいい|できれば|すれば|なければ/,
        extraPastIds: ['2022_12_bd_16', '2023_07_bd_4']
    },
    {
        id: 'v_imp',
        form: '8. Thể mệnh lệnh',
        g1: 'う → え (書け・急げ・頑張れ)',
        g2: 'Bỏ る + ろ (食べろ・見ろ)',
        g3: 'しろ (văn viết: せよ) / 来(こ)い',
        purpose: 'Ra lệnh trực tiếp, cổ vũ thể thao (頑張れ!), đọc biển báo giao thông (止まれ), và cực hay gặp trong câu tường thuật gián tiếp ở Đọc hiểu & Nghe hiểu (「〜しろ」と言われた).',
        patterns: ['V命令 + と言われた / 注意された', '頑張れ！(Cố lên!)', '止まれ！(Dừng lại!)', '逃げろ！(Chạy ngay!)', '早くしろ！(Làm nhanh lên!)'],
        examples: [
            { jp: '試合のとき、会場のみんなが「頑張れ！」と応援してくれた。', vi: 'Lúc thi đấu, mọi người ở khán đài đã cổ vũ "Cố lên!".' },
            { jp: '父に「もっとしっかり勉強しろ」と叱られた。', vi: 'Tôi bị bố mắng bảo "Học hành cho tử tế vào!".' }
        ],
        trap: 'Nhóm III là 来(こ)い (đọc こい) và しろ (KHÔNG phải すれ!). Không dùng trực tiếp với người lớn/đồng nghiệp vì rất thô lỗ — nhưng bắt buộc nhận diện được trong trích dẫn 「〜」と言われた.',
        sourceBank: 'gp_m1',
        matchRe: /しろと|しなさい|やめなさい|やりなさい|読みなさい|着なさい|やってみなさい|頑張れ|止まれ|やめろ|食べろ/,
        excludeRe: /なさいます|なさいま|おもしろ/
    },
    {
        id: 'v_proh',
        form: '9. Thể cấm chỉ (な)',
        g1: 'Thể từ điển + な (入るな・触るな)',
        g2: 'Thể từ điển + な (食べるな)',
        g3: 'するな / 来(く)るな',
        purpose: 'Cấm đoán mạnh "ĐỪNG làm!" trên biển báo cảnh báo nguy hiểm, khẩu lệnh, hoặc tường thuật lại lời cấm đoán (「忘れるな」と言われた).',
        patterns: ['Vる + な (Đừng làm!)', 'Vる + なと言われた / 注意された', '入るな (Cấm vào)', '触るな (Cấm chạm)', '忘れるな (Đừng quên!)'],
        examples: [
            { jp: '「あぶない！機械が動いている間は絶対に触るな！」と注意された。', vi: 'Tôi bị nhắc nhở "Nguy hiểm! Tuyệt đối đừng chạm vào khi máy đang chạy!".' },
            { jp: '大切な約束だから、絶対に忘れるなよ。', vi: 'Là lời hứa quan trọng đấy, tuyệt đối đừng quên nhé.' }
        ],
        trap: 'BẪY SỐ 1: Chia từ THỂ TỪ ĐIỂN + な (食べるな ✓, 来るな ✓), KHÔNG chia từ thể ない hay ます! Lưu ý: Vます + な (食べな = Ăn đi) là mệnh lệnh thân mật — nghĩa NGƯỢC HẲN với 食べるな (Đừng ăn)!',
        sourceBank: 'gp_m1',
        matchRe: /するな(?![いら])|入るな|触るな|忘れるな|行くな|食べるな|飲むな/
    },
    {
        id: 'v_pot',
        form: '10. Thể khả năng',
        g1: 'う → え + る (書ける・行ける)',
        g2: 'Bỏ る + られる (食べられる)',
        g3: 'できる / 来(こ)られる',
        purpose: 'Diễn tả năng lực bản thân hoặc điều kiện cho phép ("có thể làm được"). Rất hay kết hợp với ようになる (biến đổi sang làm được) và そうにない (có vẻ không thể).',
        patterns: ['Nが + V可能 (đổi を → が)', 'V可能 + ようになる (trở nên làm được)', 'V可能(ます) + そうだ / そうにない', 'V可能 + ように (để có thể)'],
        examples: [
            { jp: '早く試合に出られるようになりたいんです。', vi: 'Em muốn sớm có thể ra sân thi đấu ạ. (Đề 12/2021)' },
            { jp: '風邪がよくなってきたので、明日は授業に出られそうだ。', vi: 'Cảm đã đỡ rồi nên ngày mai có vẻ tôi có thể lên lớp. (Đề 12/2025)' }
        ],
        trap: '2 bẫy kinh điển: (1) Trong đề thi viết JLPT, Nhóm II phải chọn đủ られる (食べられる ✓), KHÔNG chọn khẩu ngữ 食べれる; (2) Nhớ đổi trợ từ を → が (漢字が読める).',
        sourceBank: 'gp_m1',
        matchRe: /られるよう|られそう|行けそう|眠れな|出られる|食べられる|話せる|踊れる|弾けない/,
        extraPastIds: ['2021_12_bd_8', '2021_12_bd_14', '2023_07_bd_9', '2023_07_bd_15', '2023_12_bd_7', '2023_12_bd_9']
    },
    {
        id: 'v_pass',
        form: '11. Thể bị động',
        g1: 'う → あ + れる ※う→われる',
        g2: 'Bỏ る + られる (褒められる)',
        g3: 'される / 来(こ)られる',
        purpose: 'Diễn tả bị/được ai tác động (bị động trực tiếp & bị động phiền toái như bị mưa ướt), hoặc công trình/sự kiện được xây dựng, tổ chức, duy trì.',
        patterns: ['[Nạn nhân] は [Ai] に Vられる', '[Công trình/Lễ hội] は [Ai] によって Vられる', 'Vられている (đang được duy trì)', '雨に降られた (bị mưa làm ướt)', '名前が呼ばれるまで'],
        examples: [
            { jp: 'お名前が呼ばれるまで、診察室の前でお待ちください。', vi: 'Xin vui lòng đợi trước phòng khám cho đến khi được gọi tên. (Đề 7/2023)' },
            { jp: 'この夏祭りは、100年以上前から町の人々によって続けられている。', vi: 'Lễ hội mùa hè này đã được người dân thị trấn duy trì từ hơn 100 năm trước. (Đề 7/2024)' }
        ],
        trap: 'Nhìn kỹ CHỦ NGỮ câu: Nếu chủ ngữ là công trình/bức tranh/tên của bạn (không tự làm hành động được) hoặc bạn chịu phiền toái → BẮT BUỘC chia Bị động. Chú ý đuôi う → われる (言う → 言われる).',
        sourceBank: 'gp_m1',
        matchRe: /呼ばれる|書かれて|行われる|えらばれる|建てられ|続けられ|知られな|褒められ|叱られ|降られ|盗まれ|踏まれ|開かれ/,
        extraPastIds: ['2022_07_bd_13', '2022_12_bd_14', '2023_07_bd_6', '2023_07_bd_20']
    },
    {
        id: 'v_caus',
        form: '12. Thể sai khiến',
        g1: 'う → あ + せる ※う→わせる',
        g2: 'Bỏ る + させる (食べさせる)',
        g3: 'させる / 来(こ)させる',
        purpose: 'Có 2 sắc thái quan trọng: (1) Bắt ép ai làm (sếp/bố mẹ) và (2) Cho phép ai làm — ĐẶC BIỆT tạo câu xin phép lịch sự bậc cao 「Vさせていただけませんか」.',
        patterns: ['[Sếp/Mẹ] は [Ai] に [N] を Vさせる', 'Vさせてください (hãy cho phép tôi làm)', 'Vさせていただけませんか (xin phép cho tôi...)', 'Vさせていただく (xin phép được làm — Khiêm nhường)'],
        examples: [
            { jp: '体調が悪いので、今日は早めに帰らせていただけませんか。', vi: 'Vì không khỏe nên hôm nay cho phép tôi về sớm một chút được không ạ?' },
            { jp: '母は毎日、弟に野菜を食べさせている。', vi: 'Mẹ tôi ngày nào cũng bắt em trai ăn rau.' }
        ],
        trap: 'TỬ HUYỆT HỘI THOẠI N3: Phân biệt 「Vていただけませんか」 (nhờ ĐỐI PHƯƠNG làm) ≠ 「Vさせていただけませんか」 (xin phép để TÔI tự làm)! Chỉ khác đúng chữ させ mà đổi ngược chủ ngữ!',
        sourceBank: 'gp_m1',
        matchRe: /させて(?!られ)|させよう|喜ばせ|習わせ/,
        excludeRe: /させられ|せられ/,
        extraPastIds: ['2023_12_bd_8']
    },
    {
        id: 'v_caus_pass',
        form: '13. Bị động sai khiến',
        g1: 'う → あ + される ※đuôi す→させられる',
        g2: 'Bỏ る + させられる (食べさせられる)',
        g3: 'させられる / 来(こ)させられる',
        purpose: 'Diễn tả cảm giác BỊ BẮT PHẢI LÀM một việc miễn cưỡng, không muốn nhưng không từ chối được (bị bắt đợi, bị phạt trả tiền, bị bắt uống/hát).',
        patterns: ['[Tôi] は [Ai] に Vさせられる / Vされる', '待たされた (bị bắt đợi)', 'お金を払わされる (bị phạt phải trả tiền)', '歌わされた (bị ép hát)'],
        examples: [
            { jp: '予約した時間に着いたのに、30分以上待たされた。', vi: 'Đến đúng giờ hẹn mà vẫn bị bắt đợi hơn 30 phút. (Đề 7/2026)' },
            { jp: '規則を守らなかった場合は、お金を払わされることもあるそうだ。', vi: 'Nghe nói nếu không tuân thủ quy định có trường hợp sẽ bị phạt phải nộp tiền. (Đề 12/2021)' }
        ],
        trap: 'NGOẠI LỆ CẤM RÚT GỌN: Nhóm I rút gọn được thành あ+される (待つ→待たされる, 払う→払わされる), NHƯNG động từ đuôi す (話す・出す) KHÔNG rút gọn → bắt buộc 話させられる (KHÔNG có 話さされる)!',
        sourceBank: 'gp_m1',
        matchRe: /させられ|かせられ|待たされ|払わされ|買わされ|飲まされ|歩かされ|食べさせられ/
    }
];

const CRAM_TRANS_INTRANS_PAIRS = [
    { intrans: '開く（あく）', intrans_vi: 'mở (tự mở)', trans: '開ける（あける）', trans_vi: 'mở (cái gì)', exIn: { jp: 'スーパーの自動ドアが開いた。', vi: 'Cửa tự động của siêu thị đã mở ra.' }, exTr: { jp: '暑いので、窓を開けてください。', vi: 'Trời nóng nên hãy mở cửa sổ ra nhé.' }, tip: 'Cửa/tiệm tự mở (trạng thái) dùng が開く; người tác động mở dùng を開ける. Chú ý: 窓が開けてある = ai đó đã mở sẵn cửa sổ (dùng tha động từ + てある).', terms: ['開く', '開ける'] },
    { intrans: '閉まる（しまる）', intrans_vi: 'đóng (tự đóng)', trans: '閉める（しめる）', trans_vi: 'đóng (cái gì)', exIn: { jp: 'この店は夜8時に閉まる。', vi: 'Cửa hàng này đóng cửa lúc 8 giờ tối.' }, exTr: { jp: '部屋を出るとき、ドアを閉めてください。', vi: 'Khi ra khỏi phòng nhớ đóng cửa lại nhé.' }, tip: 'Mẹo đuôi 〜ある (閉まる・集まる・決まる・止まる) gần như 100% là TỰ ĐỘNG TỪ đi với が!', terms: ['閉まる', '閉める'] },
    { intrans: 'こぼれる', intrans_vi: 'bị đổ / tràn ra', trans: 'こぼす', trans_vi: 'làm đổ / làm tràn', exIn: { jp: 'コップから水がこぼれた。', vi: 'Nước từ cốc bị tràn/đổ ra.' }, exTr: { jp: 'うっかりテーブルにコーヒーをこぼしてしまった。', vi: 'Tôi lỡ tay làm đổ cà phê lên bàn mất rồi.' }, tip: 'Mẹo đuôi 〜す (こぼす・消す・落とす・壊す・倒す・減らす・増やす・冷やす) 100% là THA ĐỘNG TỪ đi với を!', terms: ['こぼれる', 'こぼす'] },
    { intrans: '割れる（われる）', intrans_vi: 'bị vỡ', trans: '割る（わる）', trans_vi: 'làm vỡ / chia', exIn: { jp: 'お皿が床に落ちて割れてしまった。', vi: 'Cái đĩa rơi xuống sàn vỡ mất rồi.' }, exTr: { jp: 'うっかり大切なお皿を割ってしまった。', vi: 'Tôi lỡ tay làm vỡ chiếc đĩa quý mất rồi. (Đề 7/2024 M1)' }, tip: 'Phân biệt trạng thái đĩa bị vỡ (お皿が割れる) với hành động người làm vỡ (お皿を割る). Ngoài ra 割る còn có nghĩa "chia" (10を2で割る).', terms: ['割れる', '割る'] },
    { intrans: '消える（きえる）', intrans_vi: 'tắt / biến mất', trans: '消す（けす）', trans_vi: 'tắt / xóa', exIn: { jp: '停電で急に部屋の電気が消えた。', vi: 'Do mất điện nên đèn phòng đột ngột tắt phụt.' }, exTr: { jp: '玄関の電気を消すのを忘れて家を出てきてしまった。', vi: 'Tôi quên tắt đèn cửa ra vào rồi rời khỏi nhà mất. (Đề 12/2023 ★)' }, tip: '電気が消える (đèn tự tắt) ≠ 電気を消す (mình tắt đèn). Đuôi す luôn là tha động từ tác động trực tiếp.', terms: ['消える', '消す'] },
    { intrans: '集まる（あつまる）', intrans_vi: 'tập trung lại', trans: '集める（あつめる）', trans_vi: 'thu thập / gom', exIn: { jp: '会場には若者を中心にたくさんの客が集まった。', vi: 'Rất nhiều khán giả chủ yếu là giới trẻ đã tập trung tại hội trường. (Đề 7/2026)' }, exTr: { jp: '趣味でいろいろな国の切手を集めている。', vi: 'Vì sở thích nên tôi đang sưu tầm tem của nhiều nước.' }, tip: 'Đừng nhầm 集める (gom đồ vật/sưu tầm) với 募集する (tuyển dụng/kêu gọi đăng ký) ở M5!', terms: ['集まる', '集める'] },
    { intrans: '決まる（きまる）', intrans_vi: 'được quyết định', trans: '決める（きめる）', trans_vi: 'quyết định', exIn: { jp: '来月の旅行の日程がやっと決まった。', vi: 'Lịch trình chuyến du lịch tháng sau cuối cùng đã được chốt.' }, exTr: { jp: 'どれにするか、もう少し調べてから決めよう。', vi: 'Tìm hiểu thêm chút nữa rồi hãy quyết định chọn cái nào. (Đề 7/2022)' }, tip: 'Quy tắc vàng: 決まる (tự động từ — kết quả khách quan đã chốt) ≠ 決める (tha động từ — chủ thể tự đưa ra quyết định).', terms: ['決まる', '決める'] },
    { intrans: '変わる（かわる）', intrans_vi: 'thay đổi (tự)', trans: '変える（かえる）', trans_vi: 'làm thay đổi', exIn: { jp: '傘だけで気持ちがこんなに変わることに驚いた。', vi: 'Tôi bất ngờ khi chỉ một chiếc ô mà tâm trạng thay đổi đến vậy. (Đề 12/2021)' }, exTr: { jp: '気分を変えるために、部屋の模様替えをした。', vi: 'Để thay đổi không khí, tôi đã sắp xếp lại đồ đạc trong phòng.' }, tip: 'Nhớ cặp đuôi 〜ある (tự) / 〜える (tha). Phân biệt chữ Hán: 変わる (thay đổi) ≠ 代わる (thay thế người, VD: 今、代わります).', terms: ['変わる', '変える'] },
    { intrans: '見つかる', intrans_vi: 'được tìm thấy', trans: '見つける', trans_vi: 'tìm thấy', exIn: { jp: '探していた鍵がソファの下で見つかった。', vi: 'Chìa khóa đang tìm đã được thấy ở dưới ghế sofa.' }, exTr: { jp: 'インターネットでいいクリーニング店を見つけた。', vi: 'Tôi đã tìm thấy một tiệm giặt là tốt trên mạng. (Đề 12/2021)' }, tip: 'Phân biệt với 探す (đang đi tìm, chưa biết có thấy không) ≠ 見つける (đã tìm RA kết quả!).', terms: ['見つかる', '見つける'] },
    { intrans: '落ちる（おちる）', intrans_vi: 'rơi / rớt (tự)', trans: '落とす（おとす）', trans_vi: 'làm rơi / tẩy sạch', exIn: { jp: '携帯電話がポケットから落ちそうですよ。', vi: 'Điện thoại sắp rơi ra khỏi túi rồi kìa! (Đề 12/2021)' }, exTr: { jp: 'インクの汚れは、近所の店では落とせないと断られた。', vi: 'Vết mực bị tiệm gần nhà từ chối vì không tẩy sạch được. (Đề 12/2021)' }, tip: 'BẪY M3/M5: 落とす ngoài nghĩa "làm rơi" còn có nghĩa cực hay ra là "tẩy sạch vết bẩn" (汚れを落とす) và "giảm tốc độ" (スピードを落とす)!', terms: ['落ちる', '落とす'] },
    { intrans: '壊れる（こわれる）', intrans_vi: 'bị hỏng / vỡ', trans: '壊す（こわす）', trans_vi: 'làm hỏng / phá', exIn: { jp: 'オートバイの部品が壊れていたので、修理に出した。', vi: 'Vì linh kiện xe máy bị hỏng nên tôi mang đi sửa. (Đề 12/2023)' }, exTr: { jp: '無理をして働きすぎると、体を壊すよ。', vi: 'Làm việc quá sức sẽ làm hỏng sức khỏe đấy.' }, tip: 'Cụm collocation siêu tủ N3: お腹を壊す (đau bụng/hỏng bụng) • 体を壊す (suy sụp sức khỏe) — LUÔN dùng tha động từ 壊す!', terms: ['壊れる', '壊す'] },
    { intrans: '倒れる（たおれる）', intrans_vi: 'bị đổ / ngất xỉu', trans: '倒す（たおす）', trans_vi: 'làm đổ / hạ gục', exIn: { jp: '強い風で庭の木が倒れてしまった。', vi: 'Cây trong vườn bị gió mạnh thổi đổ mất rồi.' }, exTr: { jp: '前の人が座席を後ろに倒した。', vi: 'Người ngồi trước đã ngả lưng ghế ra phía sau.' }, tip: 'M5 hay bẫy nghĩa bóng: 会社が倒れる (công ty phá sản), 暑さで倒れる (ngất xỉu vì nắng), 椅子を倒す (ngả ghế).', terms: ['倒れる', '倒す'] },
    { intrans: '治る・直る（なおる）', intrans_vi: 'khỏi bệnh / sửa xong', trans: '治す・直す（なおす）', trans_vi: 'chữa bệnh / sửa lại', exIn: { jp: '骨折は3週間で治った。', vi: 'Vết gãy xương đã lành sau 3 tuần. (Đề 12/2021)' }, exTr: { jp: 'ポスターのデザインを少し直してから印刷します。', vi: 'Tôi sẽ sửa thiết kế poster một chút rồi mới in. (Đề 7/2026 Nghe)' }, tip: 'Phân biệt Kanji: 治る/治す (bệnh tật, vết thương) ≠ 直る/直す (đồ vật hỏng, lỗi sai, tư thế). Gắn sau Vます thành "làm lại" (書き直す = viết lại).', terms: ['治る', '治す', '直る', '直す'] },
    { intrans: '止まる（とまる）', intrans_vi: 'dừng lại (tự)', trans: '止める（とめる）', trans_vi: 'dừng / đỗ xe', exIn: { jp: '大雪で朝から電車が止まっている。', vi: 'Vì tuyết lớn nên tàu điện đã ngừng chạy từ sáng.' }, exTr: { jp: 'ここに車を止めることは規則で禁止されています。', vi: 'Quy định cấm đỗ xe ở đây. (Đề 12/2024)' }, tip: 'Nhớ: Xe tự dừng / tàu ngừng chạy / đồng hồ chết = が止まる; Người đạp phanh / đỗ xe = を止める.', terms: ['止まる', '止める'] },
    { intrans: '減る（へる）', intrans_vi: 'giảm xuống (tự)', trans: '減らす（へらす）', trans_vi: 'cắt giảm (chủ động)', exIn: { jp: '貯金が少し減りました。', vi: 'Tiền tiết kiệm giảm đi một chút rồi. (Đề 12/2025 M2)' }, exTr: { jp: '健康のために、塩分の量を減らすようにしている。', vi: 'Vì sức khỏe nên tôi cố gắng cắt giảm lượng muối.' }, tip: '減る là Nhóm I (減ります・減った — KHÔNG phải Nhóm II 減ます!). Hay ra cặp trái nghĩa với 増える/増やす.', terms: ['減る', '減らす'] },
    { intrans: '増える（ふえる）', intrans_vi: 'tăng lên (tự)', trans: '増やす（ふやす）', trans_vi: 'làm tăng thêm', exIn: { jp: 'インターネットで買う人が増えてきている。', vi: 'Số người mua hàng trên mạng đang ngày càng tăng lên. (Đề 12/2023 ★)' }, exTr: { jp: 'もっと語彙を増やすために、毎日ニュースを読んでいる。', vi: 'Để tăng thêm vốn từ vựng, ngày nào tôi cũng đọc tin tức.' }, tip: 'Cực hay xuất hiện trong Đọc hiểu & Ngữ pháp M1/★ kèm 〜てきている (đang tăng dần lên đến hiện tại).', terms: ['増える', '増やす'] },
    { intrans: '冷える（ひえる）', intrans_vi: 'lạnh đi (tự)', trans: '冷やす（ひやす）', trans_vi: 'làm lạnh / ướp lạnh', exIn: { jp: '体がすっかり冷えてしまいました。', vi: 'Cơ thể tôi bị lạnh cóng hoàn toàn mất rồi. (Đề 7/2022 M2)' }, exTr: { jp: 'スイカを冷蔵庫でよく冷やしてから食べよう。', vi: 'Ướp lạnh dưa hấu thật kỹ trong tủ lạnh rồi hãy ăn nhé.' }, tip: 'Phân biệt với 冷める/冷ます (nguội đi — dùng cho đồ ăn/trà nóng nguội về nhiệt độ thường; còn 冷える/冷やす là lạnh hẳn xuống dưới nhiệt độ thường!).', terms: ['冷える', '冷やす'] },
    { intrans: '届く（とどく）', intrans_vi: 'được giao tới / vang tới', trans: '届ける（とどける）', trans_vi: 'giao tới / trình báo', exIn: { jp: 'インターネットで買ったセーターが届いた。', vi: 'Chiếc áo len mua trên mạng đã được giao tới. (Đề 7/2024)' }, exTr: { jp: '拾った財布を交番に届けた。', vi: 'Tôi đã mang chiếc ví nhặt được nộp lên đồn cảnh sát.' }, tip: 'Bẫy nghĩa mở rộng hay thi N3: 声が届く (giọng nói vang tới — đề 7/2026 Đọc hiểu!), 警察に届ける (trình báo cảnh sát).', terms: ['届く', '届ける'] }
];

const CRAM_N4_VOCAB_TRAPS = [
    { w: '列（れつ）', m: 'hàng, dãy (người/ghế)', shortNote: 'Ra 7/2025 M3 & 12/2026', collocations: ['列に並ぶ（れつにならぶ）= xếp hàng', '長い列ができる = tạo thành hàng dài', '前の列 = hàng ghế trước'], examples: [{ jp: 'レジの前に長い列ができている。', vi: 'Trước quầy thu ngân đang có một hàng dài người xếp hàng.' }], trap: 'Đọc là れつ (âm ngắn, KHÔNG có trường âm). Hay bẫy nhầm với 例 (れい = ví dụ)!', terms: ['列'] },
    { w: '妻（つま）', m: 'vợ (của mình)', shortNote: 'N4 cơ bản hay quên chữ Hán', collocations: ['妻と相談する = bàn với vợ', '妻と結婚して30年 = cưới vợ được 30 năm'], examples: [{ jp: '大切なことは、まず妻と相談してから決めます。', vi: 'Chuyện quan trọng thì tôi luôn bàn với vợ trước rồi mới quyết định.' }], trap: '妻 (つま) dùng khi nói về vợ MÌNH (ngang với 家内); vợ người khác phải gọi là 奥さん (おくさん). Cặp đối lập: 夫 (おっと = chồng mình).', terms: ['妻'] },
    { w: '後半（こうはん）', m: 'nửa sau (hiệp 2 / cuối năm)', shortNote: 'Cặp đối lập 前半', collocations: ['試合の後半 = hiệp 2 trận đấu', '今年の後半 = nửa cuối năm nay', '後半に点を入れる = ghi bàn ở hiệp 2'], examples: [{ jp: 'サッカーの試合は、後半に逆転して勝った。', vi: 'Trận bóng đá đã lội ngược dòng thắng ở hiệp 2.' }], trap: 'Chú ý trường âm こう (後半 こうはん ↔ 前半 ぜんはん). Rất hay ra ở M1/M2 và Đọc hiểu!', terms: ['後半', '前半'] },
    { w: '主に（おもに）', m: 'chủ yếu là', shortNote: 'Gặp dày ở M1 & Đọc hiểu', collocations: ['主に〜を使う = chủ yếu dùng...', '主に週末に〜する = chủ yếu vào cuối tuần'], examples: [{ jp: 'この図書館は、主に学生や近くの住民が利用している。', vi: 'Thư viện này chủ yếu do sinh viên và cư dân gần đó sử dụng.' }], trap: 'Đọc là おもに (KHÔNG phải しゅに!). Rất hay làm từ khóa bẫy phạm vi trong Đọc hiểu M4–M7 (chủ yếu ≠ tất cả!).', terms: ['主に', 'おもに'] },
    { w: '石油（せきゆ）', m: 'dầu mỏ', shortNote: 'Ra 12/2024 M1', collocations: ['石油を輸入する = nhập khẩu dầu mỏ', '石油が不足する = thiếu hụt dầu mỏ'], examples: [{ jp: '日本は石油のほとんどを外国から輸入している。', vi: 'Nhật Bản nhập khẩu hầu hết dầu mỏ từ nước ngoài.' }], trap: 'Đọc âm On せきゆ (ngắn gọn, KHÔNG có trường âm ゆう!). Chú ý phân biệt với 油 đơn lẻ đọc là あぶら (đề 7/2026 M2!).', terms: ['石油', '油'] },
    { w: '父母（ふぼ）', m: 'cha mẹ (trang trọng)', shortNote: 'Ra 12/2024 M1', collocations: ['父母の意見 = ý kiến cha mẹ', '父母に感謝する = cảm ơn cha mẹ'], examples: [{ jp: '私の父母も、昔この大学に通っていたそうだ。', vi: 'Nghe nói cha mẹ tôi ngày xưa cũng từng học ở trường đại học này. (Đề 12/2024)' }], trap: 'BẪY ÂM ĐỌC: Khi ghép đôi 父母 trong văn viết đọc âm On là ふぼ (đồng nghĩa với 両親 りょうしん), KHÔNG đọc là ちちはは!', terms: ['父母', '両親'] },
    { w: '左右（さゆう）', m: 'trái phải', shortNote: 'Ra 12/2024 M2', collocations: ['左右を確認する = kiểm tra trái phải', 'ポケットが左右にある = túi ở cả 2 bên trái phải'], examples: [{ jp: '道を渡るときは、左右をよく確認してください。', vi: 'Khi sang đường hãy kiểm tra kỹ trái phải nhé.' }], trap: 'BẪY M2 KINH ĐIỂN: Trong tiếng Nhật luôn viết 左 TRƯỚC, 右 SAU (左右 さゆう — giống "tả hữu"), đề 12/2024 gài đáp án nhiễu 右左!', terms: ['左右'] },
    { w: '普段（ふだん） vs 普通（ふつう）', m: 'thường ngày vs bình thường', shortNote: 'Siêu hay nhầm nghĩa & M3', collocations: ['普段は電車で行く = ngày thường đi tàu', '普段着 = quần áo mặc thường ngày', '普通のサイズ = cỡ bình thường'], examples: [{ jp: '普段は自転車で大学に行くが、今日は雨なのでバスに乗った。', vi: 'Ngày thường tôi đạp xe đi học, nhưng hôm nay trời mưa nên đi xe buýt. (Đề 12/2025)' }], trap: '普段 (ふだん) = thói quen ngày thường (tần suất/thời gian); 普通 (ふつう) = bình thường, phổ thông, không có gì đặc biệt (tính chất).', terms: ['普段', '普通'] },
    { w: '確認（かくにん）', m: 'xác nhận, kiểm tra lại', shortNote: 'Tần suất cực cao ở Nghe M1–M2', collocations: ['間違いがないか確認する = kiểm tra xem có lỗi không', 'メールで確認する = xác nhận qua email'], examples: [{ jp: '他に間違いがないか、もう一回確認してから印刷してください。', vi: 'Hãy kiểm tra lại một lần nữa xem còn lỗi nào không rồi hãy in nhé. (Đề 7/2025 Nghe)' }], trap: 'Cực hay ra trong Nghe M1 khi nhân vật đổi thứ tự việc cần làm ("trước khi in hãy 確認 lại lần nữa"). Đọc đúng âm ngắn かくにん.', terms: ['確認'] },
    { w: '実物（じつぶつ）', m: 'vật thật (ngoài đời)', shortNote: 'Ra 7/2024 M5', collocations: ['実物を見る = xem hàng thật ngoài đời', '写真と実物が違う = ảnh khác với hàng thật'], examples: [{ jp: '服はインターネットの写真だけではなく、実物を見てから買いたい。', vi: 'Quần áo tôi muốn xem hàng thật ngoài đời rồi mới mua chứ không chỉ xem ảnh mạng. (Đề 7/2024)' }], trap: 'Chỉ dùng cho ĐỒ VẬT thật hữu hình (so với ảnh/mô hình/trên mạng), KHÔNG dùng cho câu chuyện thật (実話) hay sự thật (事実)!', terms: ['実物'] }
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
    lookupModalState.detailCardHtml = '';
    lookupModalState.detailCollapsed = false;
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

function cramSafeAttr(str) {
    return String(str || '').replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/"/g, '&quot;');
}

function cramFindTermMatchesAcrossBanks(terms, limit = 12) {
    if (!Array.isArray(terms) || !terms.length || typeof getLookupIndexBundle !== 'function') return [];
    const bundle = getLookupIndexBundle();
    const seen = new Set();
    const out = [];
    const allVars = [];
    terms.forEach(t => {
        if (typeof lkBuildTermVariants === 'function') {
            lkBuildTermVariants(t).forEach(v => { if (!allVars.includes(v)) allVars.push(v); });
        } else if (t) {
            allVars.push(t);
        }
    });
    const records = bundle.records || [];
    const safeHas = (text, v) => (typeof lkContainsSafeTerm === 'function') ? lkContainsSafeTerm(text, v) : text.includes(v);
    records.forEach(rec => {
        if (seen.has(rec.key)) return;
        const ansTxt = rec.ansText || '';
        const targetTxt = Array.isArray(rec.targetTerms) ? rec.targetTerms.join(' ') : '';
        const sentTxt = rec.sentPlain || '';
        const optsTxt = rec.optsPlain || '';
        let score = 0;
        let reason = '';
        for (const v of allVars) {
            if (!v) continue;
            if (safeHas(targetTxt, v) || safeHas(ansTxt, v)) {
                score = Math.max(score, rec.isPastReal ? 1150 : 980);
                reason = `🎯 Hỏi trực tiếp "${v}"`;
                break;
            }
            if ((v.length >= 2 || /[\u4E00-\u9FFF]/.test(v)) && (safeHas(sentTxt, v) || safeHas(optsTxt, v))) {
                score = Math.max(score, rec.isPastReal ? 760 : 620);
                reason = `📖 Xuất hiện trong câu "${v}"`;
            }
        }
        if (score > 0) {
            seen.add(rec.key);
            out.push({
                key: rec.key,
                bankId: rec.bankId,
                q: rec.q,
                sourceGroup: rec.bankId === 'pastN3' ? 'past' : 'same',
                sourceLabel: rec.sourceLabel,
                matchReason: reason,
                score,
                isPastReal: !!rec.isPastReal
            });
        }
    });
    out.sort((a, b) => (b.score || 0) - (a.score || 0));
    return out.slice(0, limit);
}

function openCramRefPopup(kind, idx) {
    if (typeof lookupModalState === 'undefined' || typeof renderLookupModal !== 'function') return;
    let title = '';
    let subtitle = '';
    let detailHtml = '';
    let matches = [];
    let bankId = 'gp_m1';

    if (kind === 'verb') {
        const v = CRAM_VERB_CONJUGATION[idx];
        if (!v) return;
        title = v.form;
        subtitle = 'Giải phẫu chi tiết thể động từ • Quy tắc chia • Mẫu hay đi kèm & Đề thật';
        matches = buildMatchesForCramRule(v);
        detailHtml = `
            <div>
                <div class="lk-detail-sec-lbl">🎯 Dùng để làm gì?</div>
                <div>${v.purpose}</div>
            </div>
            <div>
                <div class="lk-detail-sec-lbl">📐 Quy tắc chia 3 nhóm động từ</div>
                <div class="lk-detail-grid-3">
                    <div class="lk-detail-mini-box"><strong style="color:var(--primary);">Nhóm I (う):</strong><br>${v.g1}</div>
                    <div class="lk-detail-mini-box"><strong style="color:var(--hub-ok-text);">Nhóm II (る):</strong><br>${v.g2}</div>
                    <div class="lk-detail-mini-box"><strong style="color:var(--hub-warn-text);">Nhóm III:</strong><br>${v.g3}</div>
                </div>
            </div>
            <div>
                <div class="lk-detail-sec-lbl">🔗 Mẫu ngữ pháp N4–N3 hay đi cùng nhất</div>
                <div class="lk-detail-chips">
                    ${v.patterns.map(p => `<span class="lk-detail-chip">${p}</span>`).join('')}
                </div>
            </div>
            <div>
                <div class="lk-detail-sec-lbl">💬 Ví dụ thực tế</div>
                <div style="display:flex; flex-direction:column; gap:7px;">
                    ${v.examples.map(ex => `
                        <div class="lk-detail-ex-row">
                            <div>
                                <div style="font-weight:700; color:var(--hub-text); font-size:13.5px;">${ex.jp}</div>
                                <div style="font-size:12.5px; color:var(--hub-text-sub); margin-top:2px;">${ex.vi}</div>
                            </div>
                            <button type="button" class="btn-pill" style="padding:4px 9px; font-size:11.5px; flex-shrink:0;" onclick="if(typeof speakJapanese==='function') speakJapanese('${cramSafeAttr(ex.jp)}')">
                                <i class="fa-solid fa-volume-high"></i> Nghe
                            </button>
                        </div>
                    `).join('')}
                </div>
            </div>
            <div class="lk-detail-trap"><strong>⚠️ Bẫy hay sai cần tránh:</strong> ${v.trap}</div>
        `;
    } else if (kind === 'pair') {
        const p = CRAM_TRANS_INTRANS_PAIRS[idx];
        if (!p) return;
        bankId = 'm3_191';
        title = `${p.intrans} ↔ ${p.trans}`;
        subtitle = `Phân biệt Tự động từ (${p.intrans_vi}) & Tha động từ (${p.trans_vi})`;
        matches = cramFindTermMatchesAcrossBanks(p.terms, 12);
        detailHtml = `
            <div class="lk-detail-grid-3">
                <div class="lk-detail-mini-box" style="border-left:3px solid var(--hub-ok-text);">
                    <div class="lk-detail-sec-lbl" style="color:var(--hub-ok-text);">Tự động từ (N が + V)</div>
                    <div style="font-weight:800; font-size:15px; color:var(--hub-text);">${p.intrans}</div>
                    <div style="color:var(--hub-text-sub); margin-top:2px;">${p.intrans_vi}</div>
                </div>
                <div class="lk-detail-mini-box" style="border-left:3px solid var(--hub-warn-text);">
                    <div class="lk-detail-sec-lbl" style="color:var(--hub-warn-text);">Tha động từ (N を + V)</div>
                    <div style="font-weight:800; font-size:15px; color:var(--hub-text);">${p.trans}</div>
                    <div style="color:var(--hub-text-sub); margin-top:2px;">${p.trans_vi}</div>
                </div>
            </div>
            <div>
                <div class="lk-detail-sec-lbl">💬 So sánh 2 câu ví dụ đối chiếu</div>
                <div style="display:flex; flex-direction:column; gap:7px;">
                    <div class="lk-detail-ex-row">
                        <div>
                            <div style="font-weight:700; color:var(--hub-ok-text); font-size:13.5px;">[Tự • が] ${p.exIn.jp}</div>
                            <div style="font-size:12.5px; color:var(--hub-text-sub); margin-top:2px;">${p.exIn.vi}</div>
                        </div>
                        <button type="button" class="btn-pill" style="padding:4px 9px; font-size:11.5px; flex-shrink:0;" onclick="if(typeof speakJapanese==='function') speakJapanese('${cramSafeAttr(p.exIn.jp)}')">
                            <i class="fa-solid fa-volume-high"></i> Nghe
                        </button>
                    </div>
                    <div class="lk-detail-ex-row">
                        <div>
                            <div style="font-weight:700; color:var(--hub-warn-text); font-size:13.5px;">[Tha • を] ${p.exTr.jp}</div>
                            <div style="font-size:12.5px; color:var(--hub-text-sub); margin-top:2px;">${p.exTr.vi}</div>
                        </div>
                        <button type="button" class="btn-pill" style="padding:4px 9px; font-size:11.5px; flex-shrink:0;" onclick="if(typeof speakJapanese==='function') speakJapanese('${cramSafeAttr(p.exTr.jp)}')">
                            <i class="fa-solid fa-volume-high"></i> Nghe
                        </button>
                    </div>
                </div>
            </div>
            <div class="lk-detail-trap"><strong>💡 Mẹo phân biệt & Bẫy JLPT:</strong> ${p.tip}</div>
        `;
    } else if (kind === 'n4word') {
        const t = CRAM_N4_VOCAB_TRAPS[idx];
        if (!t) return;
        bankId = 'kanji240';
        title = `${t.w} — ${t.m}`;
        subtitle = `Từ N4–đời sống hay rớt điểm (${t.shortNote}) • Collocation & Đề thật`;
        matches = cramFindTermMatchesAcrossBanks(t.terms, 12);
        detailHtml = `
            <div>
                <div class="lk-detail-sec-lbl">🔗 Cụm kết hợp (Collocation 連) bắt buộc thuộc</div>
                <div class="lk-detail-chips">
                    ${t.collocations.map(c => `<span class="lk-detail-chip">${c}</span>`).join('')}
                </div>
            </div>
            <div>
                <div class="lk-detail-sec-lbl">💬 Ví dụ thực tế</div>
                <div style="display:flex; flex-direction:column; gap:7px;">
                    ${t.examples.map(ex => `
                        <div class="lk-detail-ex-row">
                            <div>
                                <div style="font-weight:700; color:var(--hub-text); font-size:13.5px;">${ex.jp}</div>
                                <div style="font-size:12.5px; color:var(--hub-text-sub); margin-top:2px;">${ex.vi}</div>
                            </div>
                            <button type="button" class="btn-pill" style="padding:4px 9px; font-size:11.5px; flex-shrink:0;" onclick="if(typeof speakJapanese==='function') speakJapanese('${cramSafeAttr(ex.jp)}')">
                                <i class="fa-solid fa-volume-high"></i> Nghe
                            </button>
                        </div>
                    `).join('')}
                </div>
            </div>
            <div class="lk-detail-trap"><strong>⚠️ Bẫy dễ nhầm:</strong> ${t.trap}</div>
        `;
    } else {
        return;
    }

    lookupModalState.isOpen = true;
    lookupModalState.bankId = bankId;
    lookupModalState.title = title;
    lookupModalState.subtitle = subtitle;
    lookupModalState.fallbackExampleHtml = detailHtml;
    lookupModalState.detailCardHtml = detailHtml;
    lookupModalState.detailCollapsed = false;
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
                <summary style="cursor:pointer; font-weight:800; font-size:14px; color:var(--hub-text);">📐 Bảng Chia Đầy Đủ 13 Thể Động Từ <span style="font-weight:500; font-size:12px; color:var(--hub-text-sub);">(Nhấn vào từng dòng để mở popup chi tiết & đề thật)</span></summary>
                <div style="overflow-x:auto; margin-top:10px;">
                    <table style="width:100%; border-collapse:collapse; font-size:12.5px; color:var(--hub-text-body); min-width:500px;">
                        <thead>
                            <tr style="background:var(--hub-banner-bg); color:var(--hub-text); text-align:left;">
                                <th style="padding:8px; border:1px solid var(--hub-border);">Thể</th>
                                <th style="padding:8px; border:1px solid var(--hub-border);">Nhóm I (う)</th>
                                <th style="padding:8px; border:1px solid var(--hub-border);">Nhóm II (る)</th>
                                <th style="padding:8px; border:1px solid var(--hub-border);">Nhóm III (する・来る)</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${CRAM_VERB_CONJUGATION.map((row, idx) => `
                                <tr class="cram-click-row" onclick="openCramRefPopup('verb', ${idx})" title="Nhấn để xem mục đích, mẫu ngữ pháp đi kèm, ví dụ & câu đề thật">
                                    <td style="padding:8px; border:1px solid var(--hub-border); font-weight:700; color:var(--primary); white-space:nowrap;">${row.form}<i class="fa-solid fa-up-right-from-square cram-row-hint"></i></td>
                                    <td style="padding:8px; border:1px solid var(--hub-border);">${row.g1}</td>
                                    <td style="padding:8px; border:1px solid var(--hub-border);">${row.g2}</td>
                                    <td style="padding:8px; border:1px solid var(--hub-border); white-space:nowrap;">${row.g3}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
                <div style="margin-top:8px; font-size:12px; color:var(--hub-text-sub); line-height:1.5;">
                    💡 <strong>Mẹo nhớ 5 cột Nhóm I:</strong> <code>あ</code> (ない・れる・せる・される) • <code>い</code> (ます) • <code>う</code> (Từ điển・Cấm chỉ な) • <code>え</code> (Mệnh lệnh・Khả năng る・Điều kiện ば) • <code>お</code> (Ý chí う).
                </div>
            </details>

            <div class="cram-rules-list" style="margin-bottom:14px;">
                ${CRAM_N4_CORE_RULES.map(r => renderRuleCard(r, 'N4')).join('')}
            </div>

            <details style="margin-bottom:10px; background:var(--hub-surface-2); border:1px solid var(--hub-border-strong); border-radius:12px; padding:12px 14px;">
                <summary style="cursor:pointer; font-weight:800; font-size:14px; color:var(--hub-text);">🔁 18 Cặp Tự Động Từ (が) ↔ Tha Động Từ (を) N4–N3 Hay Bẫy <span style="font-weight:500; font-size:12px; color:var(--hub-text-sub);">(Nhấn vào từng cặp để xem ví dụ & đề thật)</span></summary>
                <div style="overflow-x:auto; margin-top:10px;">
                    <table style="width:100%; border-collapse:collapse; font-size:12.5px; color:var(--hub-text-body); min-width:480px;">
                        <thead>
                            <tr style="background:var(--hub-banner-bg); color:var(--hub-text); text-align:left;">
                                <th style="padding:7px 8px; border:1px solid var(--hub-border);">Tự động từ (Nが + V)</th>
                                <th style="padding:7px 8px; border:1px solid var(--hub-border);">Nghĩa</th>
                                <th style="padding:7px 8px; border:1px solid var(--hub-border);">Tha động từ (Nを + V)</th>
                                <th style="padding:7px 8px; border:1px solid var(--hub-border);">Nghĩa</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${CRAM_TRANS_INTRANS_PAIRS.map((p, idx) => `
                                <tr class="cram-click-row" onclick="openCramRefPopup('pair', ${idx})" title="Nhấn để so sánh ví dụ Tự–Tha động từ & xem câu đề thật">
                                    <td style="padding:7px 8px; border:1px solid var(--hub-border); font-weight:700; color:var(--hub-ok-text);">${p.intrans}<i class="fa-solid fa-up-right-from-square cram-row-hint"></i></td>
                                    <td style="padding:7px 8px; border:1px solid var(--hub-border);">${p.intrans_vi}</td>
                                    <td style="padding:7px 8px; border:1px solid var(--hub-border); font-weight:700; color:var(--hub-warn-text);">${p.trans}</td>
                                    <td style="padding:7px 8px; border:1px solid var(--hub-border);">${p.trans_vi}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </details>

            <details style="background:var(--hub-surface-2); border:1px solid var(--hub-border-strong); border-radius:12px; padding:12px 14px;">
                <summary style="cursor:pointer; font-weight:800; font-size:14px; color:var(--hub-text);">⚠️ 10 Từ N4–Đời Sống Hay Rớt Điểm Trong Đề N3 <span style="font-weight:500; font-size:12px; color:var(--hub-text-sub);">(Nhấn từng thẻ để xem Collocation, ví dụ & đề thật)</span></summary>
                <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(235px, 1fr)); gap:8px; margin-top:10px;">
                    ${CRAM_N4_VOCAB_TRAPS.map((t, idx) => `
                        <div class="cram-click-card" onclick="openCramRefPopup('n4word', ${idx})" style="padding:9px 11px; border-radius:9px; background:var(--hub-surface); border:1px solid var(--hub-border); font-size:12.5px;" title="Nhấn để xem chi tiết & đề thật">
                            <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
                                <span style="font-weight:800; color:var(--primary);">${t.w}</span>
                                <i class="fa-solid fa-up-right-from-square" style="font-size:10.5px; color:var(--hub-text-sub); opacity:0.65;"></i>
                            </div>
                            <div style="font-weight:600; color:var(--hub-text); margin-top:2px;">${t.m}</div>
                            <div style="font-size:11.5px; color:var(--hub-text-sub); margin-top:2px;">${t.shortNote}</div>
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
