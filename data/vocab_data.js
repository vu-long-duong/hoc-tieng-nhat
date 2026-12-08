const vocabData = [
    {
        "id": "vocab_1",
        "kanji": "男性",
        "furigana": "だんせい",
        "meaning": "đàn ông, nam giới",
        "example": "理想の男性と結婚する",
        "unit": "Unit 1",
        "example_vi": "Kết hôn với người đàn ông lý tưởng"
    },
    {
        "id": "vocab_2",
        "kanji": "女性",
        "furigana": "じょせい",
        "meaning": "phụ nữ, nữ giới",
        "example": "あの女性は誰ですか",
        "unit": "Unit 1",
        "example_vi": "Người phụ nữ kia là ai?"
    },
    {
        "id": "vocab_3",
        "kanji": "高齢",
        "furigana": "こうれい",
        "meaning": "tuổi cao, cao tuổi",
        "example": "祖母は高齢だが、まだとても元気だ",
        "unit": "Unit 1",
        "example_vi": "Bà tôi đã cao tuổi nhưng vẫn còn rất khỏe mạnh"
    },
    {
        "id": "vocab_4",
        "kanji": "年上",
        "furigana": "としうえ",
        "meaning": "lớn tuổi hơn, hơn tuổi",
        "example": "年上の友達",
        "unit": "Unit 1",
        "example_vi": "Người bạn lớn tuổi hơn"
    },
    {
        "id": "vocab_5",
        "kanji": "目上",
        "furigana": "めうえ",
        "meaning": "bề trên, cấp trên",
        "example": "目上の人には敬語で話したほうがいい",
        "unit": "Unit 1",
        "example_vi": "Nên nói chuyện bằng kính ngữ với người bề trên"
    },
    {
        "id": "vocab_6",
        "kanji": "先輩",
        "furigana": "せんぱい",
        "meaning": "tiền bối, người đi trước",
        "example": "田中さんと私は同じ年だが、職場では彼のほうが先輩だ",
        "unit": "Unit 1",
        "example_vi": "Anh Tanaka và tôi bằng tuổi nhau, nhưng ở nơi làm việc anh ấy là tiền bối của tôi"
    },
    {
        "id": "vocab_7",
        "kanji": "後輩",
        "furigana": "こうはい",
        "meaning": "hậu bối, đàn em, người vào sau",
        "example": "田中さんと私は同じ年だが、職場では彼のほうが先輩だ",
        "unit": "Unit 1",
        "example_vi": "Anh Tanaka và tôi bằng tuổi nhau, nhưng ở nơi làm việc anh ấy là tiền bối của tôi"
    },
    {
        "id": "vocab_8",
        "kanji": "上司",
        "furigana": "じょうし",
        "meaning": "cấp trên, sếp",
        "example": "上司に相談してから、決定する",
        "unit": "Unit 1",
        "example_vi": "Sau khi bàn bạc với cấp trên rồi mới quyết định"
    },
    {
        "id": "vocab_9",
        "kanji": "相手",
        "furigana": "あいて",
        "meaning": "đối phương, đối tác",
        "example": "相手の目を見て話す",
        "unit": "Unit 1",
        "example_vi": "Nhìn vào mắt đối phương để nói chuyện"
    },
    {
        "id": "vocab_10",
        "kanji": "知り合い",
        "furigana": "しりあい",
        "meaning": "người quen",
        "example": "知り合いに息子の就職を頼む",
        "unit": "Unit 1",
        "example_vi": "Nhờ người quen xin việc cho con trai"
    },
    {
        "id": "vocab_11",
        "kanji": "友人",
        "furigana": "ゆうじん",
        "meaning": "bạn bè, bạn thân",
        "example": "学生時代の友人です",
        "unit": "Unit 1",
        "example_vi": "Đây là người bạn thời sinh viên"
    },
    {
        "id": "vocab_12",
        "kanji": "仲",
        "furigana": "なか",
        "meaning": "mối quan hệ, tình cảm",
        "example": "私は山本さんと仲がいい",
        "unit": "Unit 1",
        "example_vi": "Tôi có mối quan hệ rất thân thiết với anh/chị Yamamoto"
    },
    {
        "id": "vocab_13",
        "kanji": "生年月日",
        "furigana": "せいねんがっぴ",
        "meaning": "ngày tháng năm sinh",
        "example": "書類に生年月日を記入する",
        "unit": "Unit 1",
        "example_vi": "Điền ngày tháng năm sinh vào giấy tờ"
    },
    {
        "id": "vocab_14",
        "kanji": "誕生",
        "furigana": "たんじょう",
        "meaning": "sự ra đời, sinh ra",
        "example": "新しい命の誕生を祝う",
        "unit": "Unit 1",
        "example_vi": "Chúc mừng sự ra đời của một sinh linh mới"
    },
    {
        "id": "vocab_15",
        "kanji": "年",
        "furigana": "とし",
        "meaning": "năm, tuổi",
        "example": "年の始に一年の計画を立てる",
        "unit": "Unit 1",
        "example_vi": "Lập kế hoạch cho cả năm vào dịp đầu năm"
    },
    {
        "id": "vocab_16",
        "kanji": "出身",
        "furigana": "しゅっしん",
        "meaning": "xuất thân, quê quán",
        "example": "ご出身はどちらですか",
        "unit": "Unit 1",
        "example_vi": "Quê quán của anh/chị ở đâu ạ?"
    },
    {
        "id": "vocab_17",
        "kanji": "故郷",
        "furigana": "こきょう",
        "meaning": "quê hương",
        "example": "仕事は忙しくて、もう何年も故郷に帰っていない",
        "unit": "Unit 1",
        "example_vi": "Vì công việc bận rộn nên đã nhiều năm rồi tôi chưa về quê hương"
    },
    {
        "id": "vocab_18",
        "kanji": "成長",
        "furigana": "せいちょう",
        "meaning": "sự trưởng thành, lớn lên",
        "example": "子供の成長を喜ぶ",
        "unit": "Unit 1",
        "example_vi": "Vui mừng trước sự trưởng thành của con"
    },
    {
        "id": "vocab_19",
        "kanji": "成人",
        "furigana": "せいじん",
        "meaning": "người trưởng thành, thành niên",
        "example": "日本では二十歳以上の人を成人という",
        "unit": "Unit 1",
        "example_vi": "Ở Nhật, người từ 20 tuổi trở lên được gọi là người trưởng thành"
    },
    {
        "id": "vocab_20",
        "kanji": "合格",
        "furigana": "ごうかく",
        "meaning": "đỗ, trúng tuyển, đạt yêu cầu",
        "example": "大学に合格する",
        "unit": "Unit 1",
        "example_vi": "Đỗ đại học"
    },
    {
        "id": "vocab_21",
        "kanji": "進学",
        "furigana": "しんがく",
        "meaning": "học lên (cấp cao hơn)",
        "example": "子供の進学について考える",
        "unit": "Unit 1",
        "example_vi": "Suy nghĩ về việc học lên của con"
    },
    {
        "id": "vocab_22",
        "kanji": "退学",
        "furigana": "たいがく",
        "meaning": "thôi học, bỏ học",
        "example": "退学の理由を説明する",
        "unit": "Unit 1",
        "example_vi": "Giải thích lý do thôi học"
    },
    {
        "id": "vocab_23",
        "kanji": "就職",
        "furigana": "しゅうしょく",
        "meaning": "xin việc, vào làm việc",
        "example": "旅行会社に就職する",
        "unit": "Unit 1",
        "example_vi": "Vào làm việc tại một công ty du lịch"
    },
    {
        "id": "vocab_24",
        "kanji": "退職",
        "furigana": "たいしょく",
        "meaning": "nghỉ việc, từ chức, nghỉ hưu",
        "example": "母の介護のため、退職を決めた",
        "unit": "Unit 1",
        "example_vi": "Tôi đã quyết định nghỉ việc để chăm sóc mẹ"
    },
    {
        "id": "vocab_25",
        "kanji": "失業",
        "furigana": "しつぎょう",
        "meaning": "thất nghiệp",
        "example": "会社が倒産して失業した",
        "unit": "Unit 1",
        "example_vi": "Công ty phá sản nên tôi bị thất nghiệp"
    },
    {
        "id": "vocab_26",
        "kanji": "残業",
        "furigana": "ざんぎょう",
        "meaning": "làm thêm giờ, tăng ca",
        "example": "残業が多くて疲れた",
        "unit": "Unit 1",
        "example_vi": "Làm thêm giờ nhiều nên tôi mệt rồi"
    },
    {
        "id": "vocab_27",
        "kanji": "生活",
        "furigana": "せいかつ",
        "meaning": "cuộc sống, sinh hoạt",
        "example": "健康的な生活を送る",
        "unit": "Unit 1",
        "example_vi": "Sống một cuộc sống lành mạnh"
    },
    {
        "id": "vocab_28",
        "kanji": "通勤",
        "furigana": "つうきん",
        "meaning": "đi làm (hằng ngày)",
        "example": "私は毎日一時間かけて通勤している",
        "unit": "Unit 1",
        "example_vi": "Mỗi ngày tôi mất một tiếng để đi làm"
    },
    {
        "id": "vocab_29",
        "kanji": "学歴",
        "furigana": "がくれき",
        "meaning": "học vấn, trình độ học vấn",
        "example": "学歴が高くても、実力があるかどうかは分からない",
        "unit": "Unit 1",
        "example_vi": "Dù học vấn cao nhưng chưa chắc đã có thực lực"
    },
    {
        "id": "vocab_30",
        "kanji": "給料",
        "furigana": "きゅうりょう",
        "meaning": "tiền lương, lương",
        "example": "会社から給料を貰う",
        "unit": "Unit 1",
        "example_vi": "Nhận lương từ công ty"
    },
    {
        "id": "vocab_31",
        "kanji": "面接",
        "furigana": "めんせつ",
        "meaning": "phỏng vấn",
        "example": "今日会社の人との面接がある",
        "unit": "Unit 1",
        "example_vi": "Hôm nay tôi có buổi phỏng vấn với người của công ty"
    },
    {
        "id": "vocab_32",
        "kanji": "休憩",
        "furigana": "きゅうけい",
        "meaning": "nghỉ giải lao, nghỉ ngơi",
        "example": "ではここで、十分間の休憩です",
        "unit": "Unit 1",
        "example_vi": "Vậy bây giờ chúng ta nghỉ giải lao 10 phút nhé"
    },
    {
        "id": "vocab_33",
        "kanji": "観光",
        "furigana": "かんこう",
        "meaning": "tham quan, du lịch",
        "example": "来日の目的は観光です",
        "unit": "Unit 1",
        "example_vi": "Mục đích đến Nhật Bản là tham quan"
    },
    {
        "id": "vocab_34",
        "kanji": "帰国",
        "furigana": "きこく",
        "meaning": "về nước",
        "example": "今度の正月には帰国するつもりだ",
        "unit": "Unit 1",
        "example_vi": "Tôi dự định sẽ về nước vào dịp Tết tới"
    },
    {
        "id": "vocab_35",
        "kanji": "帰省",
        "furigana": "きせい",
        "meaning": "về quê (thăm gia đình)",
        "example": "お盆には故郷に帰省する日本人が多い",
        "unit": "Unit 1",
        "example_vi": "Nhiều người Nhật về thăm quê vào dịp lễ Obon"
    },
    {
        "id": "vocab_36",
        "kanji": "帰宅",
        "furigana": "きたく",
        "meaning": "về nhà",
        "example": "毎日忙しくて帰宅が遅い",
        "unit": "Unit 1",
        "example_vi": "Ngày nào cũng bận nên tôi về nhà muộn"
    },
    {
        "id": "vocab_37",
        "kanji": "参加",
        "furigana": "さんか",
        "meaning": "tham gia",
        "example": "ボランティア活動に参加する",
        "unit": "Unit 1",
        "example_vi": "Tham gia hoạt động tình nguyện"
    },
    {
        "id": "vocab_38",
        "kanji": "出席",
        "furigana": "しゅっせき",
        "meaning": "tham dự, có mặt",
        "example": "ミーティングに出席する",
        "unit": "Unit 1",
        "example_vi": "Tham dự cuộc họp"
    },
    {
        "id": "vocab_39",
        "kanji": "欠席",
        "furigana": "けっせき",
        "meaning": "vắng mặt, nghỉ (học, họp)",
        "example": "授業を欠席する",
        "unit": "Unit 1",
        "example_vi": "Vắng mặt trong giờ học"
    },
    {
        "id": "vocab_40",
        "kanji": "遅刻",
        "furigana": "ちこく",
        "meaning": "đi muộn, trễ giờ",
        "example": "寝坊して授業に遅刻する",
        "unit": "Unit 1",
        "example_vi": "Ngủ quên nên đi học muộn"
    },
    {
        "id": "vocab_41",
        "kanji": "化粧",
        "furigana": "けしょう",
        "meaning": "trang điểm",
        "example": "あなたは毎日、お化粧に何分ぐらいかけていますか",
        "unit": "Unit 1",
        "example_vi": "Mỗi ngày bạn mất khoảng bao nhiêu phút để trang điểm?"
    },
    {
        "id": "vocab_42",
        "kanji": "計算",
        "furigana": "けいさん",
        "meaning": "tính toán",
        "example": "私は計算が苦手だ",
        "unit": "Unit 1",
        "example_vi": "Tôi kém tính toán"
    },
    {
        "id": "vocab_43",
        "kanji": "計画",
        "furigana": "けいかく",
        "meaning": "kế hoạch, dự định",
        "example": "来年の計画を立てる",
        "unit": "Unit 1",
        "example_vi": "Lập kế hoạch cho năm tới"
    },
    {
        "id": "vocab_44",
        "kanji": "成功",
        "furigana": "せいこう",
        "meaning": "thành công",
        "example": "実験に成功する",
        "unit": "Unit 1",
        "example_vi": "Thí nghiệm thành công"
    },
    {
        "id": "vocab_45",
        "kanji": "失敗",
        "furigana": "しっぱい",
        "meaning": "thất bại, sai sót",
        "example": "実験の失敗で、計画は中止になった",
        "unit": "Unit 1",
        "example_vi": "Vì thí nghiệm thất bại nên kế hoạch đã bị hủy bỏ"
    },
    {
        "id": "vocab_46",
        "kanji": "準備",
        "furigana": "じゅんび",
        "meaning": "chuẩn bị",
        "example": "引っ越しの準備が終わった",
        "unit": "Unit 1",
        "example_vi": "Việc chuẩn bị chuyển nhà đã xong"
    },
    {
        "id": "vocab_47",
        "kanji": "整理",
        "furigana": "せいり",
        "meaning": "sắp xếp, dọn dẹp, chỉnh lý",
        "example": "資料の整理",
        "unit": "Unit 1",
        "example_vi": "Sắp xếp tài liệu"
    },
    {
        "id": "vocab_48",
        "kanji": "注文",
        "furigana": "ちゅうもん",
        "meaning": "đặt hàng, gọi món",
        "example": "注文の品が届く",
        "unit": "Unit 1",
        "example_vi": "Món hàng đã đặt được giao tới"
    },
    {
        "id": "vocab_49",
        "kanji": "貯金",
        "furigana": "ちょきん",
        "meaning": "tiền tiết kiệm, gửi tiết kiệm",
        "example": "貯金が増える",
        "unit": "Unit 1",
        "example_vi": "Tiền tiết kiệm tăng lên"
    },
    {
        "id": "vocab_50",
        "kanji": "徹夜",
        "furigana": "てつや",
        "meaning": "thức trắng đêm",
        "example": "徹夜が続く",
        "unit": "Unit 1",
        "example_vi": "Liên tục thức trắng đêm"
    },
    {
        "id": "vocab_51",
        "kanji": "引っ越し",
        "furigana": "ひっこし",
        "meaning": "chuyển nhà",
        "example": "引っ越しを手伝う",
        "unit": "Unit 1",
        "example_vi": "Giúp chuyển nhà"
    },
    {
        "id": "vocab_52",
        "kanji": "身長",
        "furigana": "しんちょう",
        "meaning": "chiều cao (cơ thể)",
        "example": "身長を測る",
        "unit": "Unit 1",
        "example_vi": "Đo chiều cao"
    },
    {
        "id": "vocab_53",
        "kanji": "体重",
        "furigana": "たいじゅう",
        "meaning": "cân nặng",
        "example": "体重を測る",
        "unit": "Unit 1",
        "example_vi": "Đo cân nặng"
    },
    {
        "id": "vocab_54",
        "kanji": "けが",
        "furigana": "けが",
        "meaning": "vết thương, chấn thương",
        "example": "小さな怪我",
        "unit": "Unit 1",
        "example_vi": "Vết thương nhỏ"
    },
    {
        "id": "vocab_55",
        "kanji": "会",
        "furigana": "かい",
        "meaning": "buổi họp mặt, bữa tiệc, hội",
        "example": "忘年会を開く",
        "unit": "Unit 1",
        "example_vi": "Tổ chức tiệc tất niên"
    },
    {
        "id": "vocab_56",
        "kanji": "趣味",
        "furigana": "しゅみ",
        "meaning": "sở thích",
        "example": "趣味は読書です",
        "unit": "Unit 1",
        "example_vi": "Sở thích là đọc sách"
    },
    {
        "id": "vocab_57",
        "kanji": "興味",
        "furigana": "きょうみ",
        "meaning": "hứng thú, sự quan tâm",
        "example": "私は歴史に興味がある",
        "unit": "Unit 1",
        "example_vi": "Tôi có hứng thú với lịch sử"
    },
    {
        "id": "vocab_58",
        "kanji": "思い出",
        "furigana": "おもいで",
        "meaning": "kỷ niệm, hồi ức",
        "example": "子供の頃の思い出",
        "unit": "Unit 1",
        "example_vi": "Kỷ niệm thời thơ ấu"
    },
    {
        "id": "vocab_59",
        "kanji": "冗談",
        "furigana": "じょうだん",
        "meaning": "chuyện đùa, nói đùa",
        "example": "冗談を言ったら皆が本気にした",
        "unit": "Unit 1",
        "example_vi": "Tôi nói đùa mà mọi người lại tưởng thật"
    },
    {
        "id": "vocab_60",
        "kanji": "目的",
        "furigana": "もくてき",
        "meaning": "mục đích",
        "example": "日本に来た目的は大学への入学だ",
        "unit": "Unit 1",
        "example_vi": "Mục đích đến Nhật Bản là để thi vào đại học"
    },
    {
        "id": "vocab_61",
        "kanji": "約束",
        "furigana": "やくそく",
        "meaning": "lời hứa, cuộc hẹn",
        "example": "彼と結婚の約束をした",
        "unit": "Unit 1",
        "example_vi": "Tôi đã hẹn ước kết hôn với anh ấy"
    },
    {
        "id": "vocab_62",
        "kanji": "おしゃべり",
        "furigana": "おしゃべり",
        "meaning": "tán gẫu, nói chuyện phiếm",
        "example": "授業中に隣の人とお喋りしていて、先生に怒られた",
        "unit": "Unit 1",
        "example_vi": "Đang nói chuyện phiếm với người bên cạnh trong giờ học nên bị giáo viên mắng"
    },
    {
        "id": "vocab_63",
        "kanji": "遠慮",
        "furigana": "えんりょ",
        "meaning": "ngại ngùng, khách sáo, kiềm chế",
        "example": "遠慮しないで、食べてください",
        "unit": "Unit 1",
        "example_vi": "Đừng ngại, hãy ăn đi nhé"
    },
    {
        "id": "vocab_64",
        "kanji": "我慢",
        "furigana": "がまん",
        "meaning": "chịu đựng, nhẫn nhịn",
        "example": "痛くても我慢する",
        "unit": "Unit 1",
        "example_vi": "Dù đau cũng cố chịu đựng"
    },
    {
        "id": "vocab_65",
        "kanji": "迷惑",
        "furigana": "めいわく",
        "meaning": "phiền phức, làm phiền",
        "example": "人に迷惑をかけてはいけない",
        "unit": "Unit 1",
        "example_vi": "Không được làm phiền người khác"
    },
    {
        "id": "vocab_66",
        "kanji": "希望",
        "furigana": "きぼう",
        "meaning": "hy vọng, mong muốn",
        "example": "最後まで希望を捨ててはいけない",
        "unit": "Unit 1",
        "example_vi": "Không được từ bỏ hy vọng cho đến phút cuối"
    },
    {
        "id": "vocab_67",
        "kanji": "夢",
        "furigana": "ゆめ",
        "meaning": "giấc mơ, ước mơ",
        "example": "昨日怖い夢を見た",
        "unit": "Unit 1",
        "example_vi": "Hôm qua tôi đã mơ một giấc mơ đáng sợ"
    },
    {
        "id": "vocab_68",
        "kanji": "賛成",
        "furigana": "さんせい",
        "meaning": "tán thành, đồng ý",
        "example": "賛成の人は手を挙げてください",
        "unit": "Unit 1",
        "example_vi": "Ai tán thành xin hãy giơ tay"
    },
    {
        "id": "vocab_69",
        "kanji": "反対",
        "furigana": "はんたい",
        "meaning": "phản đối, ngược lại, đối diện",
        "example": "プラスの反対はマイナスだ",
        "unit": "Unit 1",
        "example_vi": "Ngược lại với dương (cộng) là âm (trừ)"
    },
    {
        "id": "vocab_70",
        "kanji": "想像",
        "furigana": "そうぞう",
        "meaning": "tưởng tượng, sự tưởng tượng",
        "example": "想像と現実は違う",
        "unit": "Unit 1",
        "example_vi": "Tưởng tượng và thực tế khác nhau"
    },
    {
        "id": "vocab_71",
        "kanji": "努力",
        "furigana": "どりょく",
        "meaning": "nỗ lực, cố gắng",
        "example": "一生懸命努力をする",
        "unit": "Unit 1",
        "example_vi": "Nỗ lực hết mình"
    },
    {
        "id": "vocab_72",
        "kanji": "太陽",
        "furigana": "たいよう",
        "meaning": "mặt trời",
        "example": "太陽が昇って、暖かくなった",
        "unit": "Unit 1",
        "example_vi": "Mặt trời đã mọc và trời trở nên ấm áp hơn"
    },
    {
        "id": "vocab_73",
        "kanji": "地球",
        "furigana": "ちきゅう",
        "meaning": "Trái Đất",
        "example": "地球の環境が悪化している",
        "unit": "Unit 1",
        "example_vi": "Môi trường Trái Đất đang xấu đi"
    },
    {
        "id": "vocab_74",
        "kanji": "温度",
        "furigana": "おんど",
        "meaning": "nhiệt độ",
        "example": "温度を測る",
        "unit": "Unit 1",
        "example_vi": "Đo nhiệt độ"
    },
    {
        "id": "vocab_75",
        "kanji": "湿度",
        "furigana": "しつど",
        "meaning": "độ ẩm",
        "example": "今年の夏は特に湿度が高い",
        "unit": "Unit 1",
        "example_vi": "Mùa hè năm nay độ ẩm cao đặc biệt"
    },
    {
        "id": "vocab_76",
        "kanji": "湿気",
        "furigana": "しっけ",
        "meaning": "hơi ẩm, độ ẩm",
        "example": "日本の夏は湿気が多い",
        "unit": "Unit 1",
        "example_vi": "Mùa hè ở Nhật có nhiều hơi ẩm"
    },
    {
        "id": "vocab_77",
        "kanji": "梅雨",
        "furigana": "つゆ",
        "meaning": "mùa mưa",
        "example": "六月から七月は梅雨の時期だ",
        "unit": "Unit 1",
        "example_vi": "Từ tháng 6 đến tháng 7 là thời kỳ mùa mưa"
    },
    {
        "id": "vocab_78",
        "kanji": "かび",
        "furigana": "かび",
        "meaning": "nấm mốc, mốc",
        "example": "梅雨の時期はかびが生えやすい",
        "unit": "Unit 1",
        "example_vi": "Vào mùa mưa, nấm mốc rất dễ sinh sôi"
    },
    {
        "id": "vocab_79",
        "kanji": "暖房",
        "furigana": "だんぼう",
        "meaning": "máy sưởi, hệ thống sưởi",
        "example": "寒いので暖房をつける",
        "unit": "Unit 1",
        "example_vi": "Vì trời lạnh nên bật máy sưởi"
    },
    {
        "id": "vocab_80",
        "kanji": "皮",
        "furigana": "かわ",
        "meaning": "vỏ (trái cây), da",
        "example": "果物の皮",
        "unit": "Unit 1",
        "example_vi": "Vỏ trái cây"
    },
    {
        "id": "vocab_81",
        "kanji": "缶",
        "furigana": "かん",
        "meaning": "lon, hộp thiếc",
        "example": "お菓子をカンに入れて保存する",
        "unit": "Unit 1",
        "example_vi": "Cho bánh kẹo vào hộp thiếc để bảo quản"
    },
    {
        "id": "vocab_82",
        "kanji": "画面",
        "furigana": "がめん",
        "meaning": "màn hình",
        "example": "パソコンの画面をずっと見ていると、目が疲れる",
        "unit": "Unit 1",
        "example_vi": "Nếu nhìn màn hình máy tính suốt thì mắt sẽ bị mỏi"
    },
    {
        "id": "vocab_83",
        "kanji": "番組",
        "furigana": "ばんぐみ",
        "meaning": "chương trình (TV, radio)",
        "example": "テレビの番組を見る",
        "unit": "Unit 1",
        "example_vi": "Xem chương trình TV"
    },
    {
        "id": "vocab_84",
        "kanji": "記事",
        "furigana": "きじ",
        "meaning": "bài báo, tin tức",
        "example": "この記事によると、日本に住む外国人が増えているそうだ",
        "unit": "Unit 1",
        "example_vi": "Theo bài báo này, nghe nói số người nước ngoài sống ở Nhật đang tăng lên"
    },
    {
        "id": "vocab_85",
        "kanji": "近所",
        "furigana": "きんじょ",
        "meaning": "hàng xóm, khu vực lân cận",
        "example": "近所の人とは仲良くしたほうがいい",
        "unit": "Unit 1",
        "example_vi": "Nên giữ mối quan hệ tốt với người hàng xóm"
    },
    {
        "id": "vocab_86",
        "kanji": "警察",
        "furigana": "けいさつ",
        "meaning": "cảnh sát",
        "example": "自転車を盗まれたので、警察に届けた",
        "unit": "Unit 1",
        "example_vi": "Vì bị trộm mất xe đạp nên tôi đã trình báo cảnh sát"
    },
    {
        "id": "vocab_87",
        "kanji": "犯人",
        "furigana": "はんにん",
        "meaning": "thủ phạm, tội phạm",
        "example": "事件の犯人",
        "unit": "Unit 1",
        "example_vi": "Thủ phạm của vụ án"
    },
    {
        "id": "vocab_88",
        "kanji": "小銭",
        "furigana": "こぜに",
        "meaning": "tiền lẻ",
        "example": "バスに乗ってから、小銭がないことに気が付き、とても困った",
        "unit": "Unit 1",
        "example_vi": "Sau khi lên xe buýt mới phát hiện không có tiền lẻ nên tôi đã rất bối rối"
    },
    {
        "id": "vocab_89",
        "kanji": "ごちそう",
        "furigana": "ごちそう",
        "meaning": "món ngon, tiệc chiêu đãi",
        "example": "家族皆でご馳走を食べて、祖父の誕生日を祝った",
        "unit": "Unit 1",
        "example_vi": "Cả gia đình cùng ăn một bữa tiệc ngon để chúc mừng sinh nhật ông"
    },
    {
        "id": "vocab_90",
        "kanji": "作者",
        "furigana": "さくしゃ",
        "meaning": "tác giả",
        "example": "小説の作者",
        "unit": "Unit 1",
        "example_vi": "Tác giả của cuốn tiểu thuyết"
    },
    {
        "id": "vocab_91",
        "kanji": "作品",
        "furigana": "さくひん",
        "meaning": "tác phẩm",
        "example": "学生の作品をロビーに展示する",
        "unit": "Unit 1",
        "example_vi": "Trưng bày tác phẩm của học sinh ở sảnh"
    },
    {
        "id": "vocab_92",
        "kanji": "制服",
        "furigana": "せいふく",
        "meaning": "đồng phục",
        "example": "日本の中学校には制服のある学校が多い",
        "unit": "Unit 1",
        "example_vi": "Ở Nhật có nhiều trường trung học cơ sở quy định đồng phục"
    },
    {
        "id": "vocab_93",
        "kanji": "洗剤",
        "furigana": "せんざい",
        "meaning": "chất tẩy rửa, nước rửa chén, bột giặt",
        "example": "洗剤で食器を洗う",
        "unit": "Unit 1",
        "example_vi": "Rửa bát đĩa bằng nước rửa chén"
    },
    {
        "id": "vocab_94",
        "kanji": "底",
        "furigana": "そこ",
        "meaning": "đáy, đế (giày)",
        "example": "靴の底に穴が空く",
        "unit": "Unit 1",
        "example_vi": "Đế giày bị thủng một lỗ"
    },
    {
        "id": "vocab_95",
        "kanji": "地下",
        "furigana": "ちか",
        "meaning": "dưới lòng đất, tầng hầm",
        "example": "大都市は地下の開発が進んでいる",
        "unit": "Unit 1",
        "example_vi": "Các thành phố lớn đang đẩy mạnh phát triển không gian dưới lòng đất"
    },
    {
        "id": "vocab_96",
        "kanji": "寺",
        "furigana": "てら",
        "meaning": "chùa",
        "example": "寺に参る",
        "unit": "Unit 1",
        "example_vi": "Đi lễ chùa"
    },
    {
        "id": "vocab_97",
        "kanji": "道路",
        "furigana": "どうろ",
        "meaning": "đường sá, con đường",
        "example": "道路が込む",
        "unit": "Unit 1",
        "example_vi": "Đường xá đông đúc"
    },
    {
        "id": "vocab_98",
        "kanji": "坂",
        "furigana": "さか",
        "meaning": "con dốc, dốc",
        "example": "坂を上る",
        "unit": "Unit 1",
        "example_vi": "Leo dốc"
    },
    {
        "id": "vocab_99",
        "kanji": "煙",
        "furigana": "けむり",
        "meaning": "khói",
        "example": "火事のときは煙に注意して逃げてください",
        "unit": "Unit 1",
        "example_vi": "Khi có hỏa hoạn, hãy chú ý đến khói và chạy thoát thân"
    },
    {
        "id": "vocab_100",
        "kanji": "灰",
        "furigana": "はい",
        "meaning": "tro, tàn",
        "example": "煙草の灰",
        "unit": "Unit 1",
        "example_vi": "Tàn thuốc lá"
    },
    {
        "id": "vocab_101",
        "kanji": "判",
        "furigana": "はん",
        "meaning": "con dấu, dấu triện",
        "example": "書類に判を押す",
        "unit": "Unit 1",
        "example_vi": "Đóng dấu lên giấy tờ"
    },
    {
        "id": "vocab_102",
        "kanji": "名刺",
        "furigana": "めいし",
        "meaning": "danh thiếp",
        "example": "名刺を交換する",
        "unit": "Unit 1",
        "example_vi": "Trao đổi danh thiếp"
    },
    {
        "id": "vocab_103",
        "kanji": "免許",
        "furigana": "めんきょ",
        "meaning": "giấy phép, bằng cấp",
        "example": "レストランを開くには調理師の免許が必要だ",
        "unit": "Unit 1",
        "example_vi": "Để mở nhà hàng thì cần có giấy phép đầu bếp"
    },
    {
        "id": "vocab_104",
        "kanji": "多く",
        "furigana": "おおく",
        "meaning": "nhiều, phần lớn",
        "example": "オリンピックには多くの国が参加した",
        "unit": "Unit 1",
        "example_vi": "Có nhiều quốc gia đã tham gia Thế vận hội"
    },
    {
        "id": "vocab_105",
        "kanji": "前半",
        "furigana": "ぜんはん",
        "meaning": "nửa đầu",
        "example": "映画の前半は退屈だったが、後半は面白かった",
        "unit": "Unit 1",
        "example_vi": "Nửa đầu phim chán nhưng nửa sau lại thú vị"
    },
    {
        "id": "vocab_106",
        "kanji": "後半",
        "furigana": "こうはん",
        "meaning": "nửa sau",
        "example": "映画の前半は退屈だったが、後半は面白かった",
        "unit": "Unit 1",
        "example_vi": "Nửa đầu phim chán nhưng nửa sau lại thú vị"
    },
    {
        "id": "vocab_107",
        "kanji": "最高",
        "furigana": "さいこう",
        "meaning": "cao nhất, tuyệt vời nhất",
        "example": "最高気温",
        "unit": "Unit 1",
        "example_vi": "Nhiệt độ cao nhất"
    },
    {
        "id": "vocab_108",
        "kanji": "最低",
        "furigana": "さいてい",
        "meaning": "thấp nhất, tệ nhất",
        "example": "最低気温",
        "unit": "Unit 1",
        "example_vi": "Nhiệt độ thấp nhất"
    },
    {
        "id": "vocab_109",
        "kanji": "最初",
        "furigana": "さいしょ",
        "meaning": "đầu tiên, ban đầu",
        "example": "最初にひらがなを、次にカタカナを勉強した",
        "unit": "Unit 1",
        "example_vi": "Đầu tiên tôi học Hiragana, tiếp theo học Katakana"
    },
    {
        "id": "vocab_110",
        "kanji": "最後",
        "furigana": "さいご",
        "meaning": "cuối cùng",
        "example": "あとから来た人は列の最後に並んでください",
        "unit": "Unit 1",
        "example_vi": "Những người đến sau xin hãy xếp hàng ở cuối hàng"
    },
    {
        "id": "vocab_111",
        "kanji": "自動",
        "furigana": "じどう",
        "meaning": "tự động",
        "example": "このドアは自動だから、手で開けなくてもいい",
        "unit": "Unit 1",
        "example_vi": "Cửa này là cửa tự động nên không cần mở bằng tay"
    },
    {
        "id": "vocab_112",
        "kanji": "種類",
        "furigana": "しゅるい",
        "meaning": "loại, chủng loại",
        "example": "公園には色々な種類の花がある",
        "unit": "Unit 1",
        "example_vi": "Trong công viên có nhiều loại hoa khác nhau"
    },
    {
        "id": "vocab_113",
        "kanji": "性格",
        "furigana": "せいかく",
        "meaning": "tính cách",
        "example": "あの人は性格がいいので、みんなに好かれている",
        "unit": "Unit 1",
        "example_vi": "Người đó tính cách tốt nên được mọi người yêu quý"
    },
    {
        "id": "vocab_114",
        "kanji": "性質",
        "furigana": "せいしつ",
        "meaning": "tính chất, đặc tính",
        "example": "この布は燃えにくい性質を持っている",
        "unit": "Unit 1",
        "example_vi": "Loại vải này có tính chất khó bắt lửa"
    },
    {
        "id": "vocab_115",
        "kanji": "順番",
        "furigana": "じゅんばん",
        "meaning": "thứ tự, lượt",
        "example": "発表の順番を決める",
        "unit": "Unit 1",
        "example_vi": "Quyết định thứ tự phát biểu"
    },
    {
        "id": "vocab_116",
        "kanji": "番",
        "furigana": "ばん",
        "meaning": "lượt, phiên, số thứ tự",
        "example": "次は私の番だ",
        "unit": "Unit 1",
        "example_vi": "Tiếp theo là đến lượt tôi"
    },
    {
        "id": "vocab_117",
        "kanji": "方法",
        "furigana": "ほうほう",
        "meaning": "phương pháp, cách thức",
        "example": "いい方法を探す",
        "unit": "Unit 1",
        "example_vi": "Tìm phương pháp hay"
    },
    {
        "id": "vocab_118",
        "kanji": "製品",
        "furigana": "せいひん",
        "meaning": "sản phẩm, thành phẩm",
        "example": "完成した製品を検査する",
        "unit": "Unit 1",
        "example_vi": "Kiểm tra sản phẩm đã hoàn thành"
    },
    {
        "id": "vocab_119",
        "kanji": "値上がり",
        "furigana": "ねあがり",
        "meaning": "sự tăng giá",
        "example": "食品の値上がり",
        "unit": "Unit 1",
        "example_vi": "Sự tăng giá thực phẩm"
    },
    {
        "id": "vocab_120",
        "kanji": "生",
        "furigana": "なま",
        "meaning": "sống, tươi sống",
        "example": "生の魚",
        "unit": "Unit 1",
        "example_vi": "Cá sống (tươi)"
    },
    {
        "id": "vocab_121",
        "kanji": "渇く",
        "furigana": "かわく",
        "meaning": "khát (tự động từ)",
        "example": "喉が渇いた",
        "unit": "Unit 2",
        "example_vi": "Khát nước rồi"
    },
    {
        "id": "vocab_122",
        "kanji": "嗅ぐ",
        "furigana": "かぐ",
        "meaning": "ngửi",
        "example": "匂いを嗅ぐ",
        "unit": "Unit 2",
        "example_vi": "Ngửi mùi"
    },
    {
        "id": "vocab_123",
        "kanji": "叩く",
        "furigana": "たたく",
        "meaning": "đánh, vỗ, gõ",
        "example": "子供のお尻を叩く",
        "unit": "Unit 2",
        "example_vi": "Đánh vào mông đứa trẻ"
    },
    {
        "id": "vocab_124",
        "kanji": "殴る",
        "furigana": "なぐる",
        "meaning": "đấm, đánh đập",
        "example": "教師が生徒を殴って、問題になっている",
        "unit": "Unit 2",
        "example_vi": "Giáo viên đánh học sinh và đang trở thành vấn đề"
    },
    {
        "id": "vocab_125",
        "kanji": "ける",
        "furigana": "ける",
        "meaning": "đá (bằng chân)",
        "example": "ボールを蹴る",
        "unit": "Unit 2",
        "example_vi": "Đá bóng"
    },
    {
        "id": "vocab_126",
        "kanji": "抱く",
        "furigana": "だく",
        "meaning": "ôm, bế",
        "example": "子供を両手でしっかりと抱く",
        "unit": "Unit 2",
        "example_vi": "Ôm chặt đứa trẻ bằng hai tay"
    },
    {
        "id": "vocab_127",
        "kanji": "倒れる",
        "furigana": "たおれる",
        "meaning": "đổ, ngã, sụp đổ (tự động từ)",
        "example": "台風で木が倒れた",
        "unit": "Unit 2",
        "example_vi": "Cây bị đổ do bão"
    },
    {
        "id": "vocab_128",
        "kanji": "倒す",
        "furigana": "たおす",
        "meaning": "làm đổ, đánh bại, lật đổ (tha động từ)",
        "example": "花瓶を倒して割ってしまった",
        "unit": "Unit 2",
        "example_vi": "Lỡ làm đổ và làm vỡ bình hoa mất rồi"
    },
    {
        "id": "vocab_129",
        "kanji": "起きる／起こる",
        "furigana": "おきる／おこる",
        "meaning": "thức dậy; xảy ra (tự động từ)",
        "example": "今日は八時に起きた<br>昨日教室でちょっとした事件が起こった",
        "unit": "Unit 2",
        "example_vi": "Hôm nay tôi thức dậy lúc 8 giờ<br>Hôm qua ở lớp học đã xảy ra một sự việc nhỏ"
    },
    {
        "id": "vocab_130",
        "kanji": "起こす",
        "furigana": "おこす",
        "meaning": "đánh thức; gây ra (tha động từ)",
        "example": "うちの子は朝起こしても、中々起きない",
        "unit": "Unit 2",
        "example_vi": "Con nhà tôi buổi sáng dù có đánh thức thế nào cũng mãi không chịu dậy"
    },
    {
        "id": "vocab_131",
        "kanji": "尋ねる",
        "furigana": "たずねる",
        "meaning": "hỏi, hỏi thăm",
        "example": "交番で景観に市役所までの道を尋ねた",
        "unit": "Unit 2",
        "example_vi": "Tôi đã hỏi đường đến tòa thị chính ở bốt cảnh sát"
    },
    {
        "id": "vocab_132",
        "kanji": "呼ぶ",
        "furigana": "よぶ",
        "meaning": "gọi, mời",
        "example": "名前を呼ばれたら、返事をしてください",
        "unit": "Unit 2",
        "example_vi": "Khi được gọi tên thì hãy trả lời nhé"
    },
    {
        "id": "vocab_133",
        "kanji": "叫ぶ",
        "furigana": "さけぶ",
        "meaning": "hét lên, la hét",
        "example": "大声で叫んだが、相手は気づかずに行ってしまった",
        "unit": "Unit 2",
        "example_vi": "Tôi đã hét thật to nhưng đối phương không để ý và đi mất"
    },
    {
        "id": "vocab_134",
        "kanji": "黙る",
        "furigana": "だまる",
        "meaning": "im lặng, nín lặng",
        "example": "先生が質問したが、誰も答えないで黙っている",
        "unit": "Unit 2",
        "example_vi": "Giáo viên đặt câu hỏi nhưng không ai trả lời mà chỉ im lặng"
    },
    {
        "id": "vocab_135",
        "kanji": "飼う",
        "furigana": "かう",
        "meaning": "nuôi (động vật, thú cưng)",
        "example": "何かペットを飼いたいと思っている",
        "unit": "Unit 2",
        "example_vi": "Tôi đang muốn nuôi một con thú cưng nào đó"
    },
    {
        "id": "vocab_136",
        "kanji": "数える",
        "furigana": "かぞえる",
        "meaning": "đếm",
        "example": "数を数える",
        "unit": "Unit 2",
        "example_vi": "Đếm số"
    },
    {
        "id": "vocab_137",
        "kanji": "乾く",
        "furigana": "かわく",
        "meaning": "khô (tự động từ)",
        "example": "風が強かったので、外に干した洗濯物はすぐに乾いた",
        "unit": "Unit 2",
        "example_vi": "Vì gió mạnh nên quần áo phơi ngoài trời đã khô ngay"
    },
    {
        "id": "vocab_138",
        "kanji": "乾かす",
        "furigana": "かわかす",
        "meaning": "làm khô, phơi khô, sấy khô (tha động từ)",
        "example": "ドライヤーで濡れた髪を乾かした",
        "unit": "Unit 2",
        "example_vi": "Tôi đã sấy khô mái tóc ướt bằng máy sấy"
    },
    {
        "id": "vocab_139",
        "kanji": "畳む",
        "furigana": "たたむ",
        "meaning": "gấp, xếp (quần áo, ô)",
        "example": "洗濯物を畳む",
        "unit": "Unit 2",
        "example_vi": "Gấp quần áo đã giặt"
    },
    {
        "id": "vocab_140",
        "kanji": "誘う",
        "furigana": "さそう",
        "meaning": "rủ, mời",
        "example": "友達を誘って映画を見に行った",
        "unit": "Unit 2",
        "example_vi": "Tôi đã rủ bạn đi xem phim"
    },
    {
        "id": "vocab_141",
        "kanji": "おごる",
        "furigana": "おごる",
        "meaning": "khao, chiêu đãi",
        "example": "昨日は後輩に焼き肉を奢った",
        "unit": "Unit 2",
        "example_vi": "Hôm qua tôi đã khao đàn em món thịt nướng"
    },
    {
        "id": "vocab_142",
        "kanji": "預かる",
        "furigana": "あずかる",
        "meaning": "giữ hộ, trông hộ, nhận bảo quản",
        "example": "旅行に行く友達から犬を預かることになった",
        "unit": "Unit 2",
        "example_vi": "Tôi nhận trông hộ con chó cho người bạn đi du lịch"
    },
    {
        "id": "vocab_143",
        "kanji": "預ける",
        "furigana": "あずける",
        "meaning": "gửi, nhờ giữ hộ (tiền, đồ đạc)",
        "example": "銀行にお金を預けると、利子がつく",
        "unit": "Unit 2",
        "example_vi": "Gửi tiền vào ngân hàng thì sẽ có lãi"
    },
    {
        "id": "vocab_144",
        "kanji": "決まる",
        "furigana": "きまる",
        "meaning": "được quyết định (tự động từ)",
        "example": "帰国の日が決まった",
        "unit": "Unit 2",
        "example_vi": "Ngày về nước đã được quyết định"
    },
    {
        "id": "vocab_145",
        "kanji": "決める",
        "furigana": "きめる",
        "meaning": "quyết định (tha động từ)",
        "example": "進学か就職か、早く決めたほうがいいですよ",
        "unit": "Unit 2",
        "example_vi": "Nên học lên hay đi làm, bạn nên quyết định sớm đi nhé"
    },
    {
        "id": "vocab_146",
        "kanji": "写る",
        "furigana": "うつる",
        "meaning": "lên ảnh, hiện lên, phản chiếu (tự động từ)",
        "example": "このカメラは暗い所でも良く写る",
        "unit": "Unit 2",
        "example_vi": "Chiếc máy ảnh này ngay cả ở chỗ tối cũng lên hình rất rõ"
    },
    {
        "id": "vocab_147",
        "kanji": "写す",
        "furigana": "うつす",
        "meaning": "chụp (ảnh), sao chép (tha động từ)",
        "example": "写真を写す",
        "unit": "Unit 2",
        "example_vi": "Chụp ảnh"
    },
    {
        "id": "vocab_148",
        "kanji": "思い出す",
        "furigana": "おもいだす",
        "meaning": "nhớ ra, hồi tưởng lại",
        "example": "毎年春になると、高校の入学式を思い出します",
        "unit": "Unit 2",
        "example_vi": "Cứ mỗi độ xuân về, tôi lại nhớ ra lễ khai giảng trường cấp 3"
    },
    {
        "id": "vocab_149",
        "kanji": "教わる",
        "furigana": "おそわる",
        "meaning": "được dạy, học được (từ ai đó)",
        "example": "この料理の作り方は母から教わりました",
        "unit": "Unit 2",
        "example_vi": "Cách làm món ăn này là tôi được mẹ dạy cho"
    },
    {
        "id": "vocab_150",
        "kanji": "申し込む",
        "furigana": "もうしこむ",
        "meaning": "đăng ký, nộp đơn, đề nghị",
        "example": "パーティーに参加を申し込む",
        "unit": "Unit 2",
        "example_vi": "Đăng ký tham gia bữa tiệc"
    },
    {
        "id": "vocab_151",
        "kanji": "断る",
        "furigana": "ことわる",
        "meaning": "từ chối, xin phép trước",
        "example": "頼まれた仕事を断った",
        "unit": "Unit 2",
        "example_vi": "Tôi đã từ chối công việc được nhờ làm"
    },
    {
        "id": "vocab_152",
        "kanji": "見つかる",
        "furigana": "みつかる",
        "meaning": "được tìm thấy (tự động từ)",
        "example": "無くなったと思っていた指輪がソファーの下で見つかった",
        "unit": "Unit 2",
        "example_vi": "Chiếc nhẫn tưởng đã mất lại được tìm thấy ở dưới ghế sofa"
    },
    {
        "id": "vocab_153",
        "kanji": "見つける",
        "furigana": "みつける",
        "meaning": "tìm thấy, phát hiện (tha động từ)",
        "example": "無くなったと思っていた指輪をソファーの下で見つけた",
        "unit": "Unit 2",
        "example_vi": "Tôi đã tìm thấy chiếc nhẫn tưởng đã mất ở dưới ghế sofa"
    },
    {
        "id": "vocab_154",
        "kanji": "捕まる",
        "furigana": "つかまる",
        "meaning": "bị bắt, bám vào (tự động từ)",
        "example": "犯人が警察に捕まった",
        "unit": "Unit 2",
        "example_vi": "Thủ phạm đã bị cảnh sát bắt"
    },
    {
        "id": "vocab_155",
        "kanji": "捕まえる",
        "furigana": "つかまえる",
        "meaning": "bắt, tóm (tha động từ)",
        "example": "警察が泥棒を捕まえた",
        "unit": "Unit 2",
        "example_vi": "Cảnh sát đã bắt được tên trộm"
    },
    {
        "id": "vocab_156",
        "kanji": "乗る",
        "furigana": "のる",
        "meaning": "lên (xe, tàu), đi phương tiện (tự động từ)",
        "example": "毎朝電車に乗って、学校に通っている",
        "unit": "Unit 2",
        "example_vi": "Mỗi sáng tôi đều đi tàu điện đến trường"
    },
    {
        "id": "vocab_157",
        "kanji": "乗せる",
        "furigana": "のせる",
        "meaning": "cho lên xe, chở, đặt lên (tha động từ)",
        "example": "子供を車に乗せて、学校まで送って行った",
        "unit": "Unit 2",
        "example_vi": "Tôi cho con lên ô tô rồi chở đến trường"
    },
    {
        "id": "vocab_158",
        "kanji": "降りる／下りる",
        "furigana": "おりる",
        "meaning": "xuống (xe, cầu thang), rơi (sương) (tự động từ)",
        "example": "電車を降りる",
        "unit": "Unit 2",
        "example_vi": "Xuống tàu điện"
    },
    {
        "id": "vocab_159",
        "kanji": "降ろす／下ろす",
        "furigana": "おろす",
        "meaning": "cho xuống (xe), hạ xuống, rút (tiền) (tha động từ)",
        "example": "あの銀行の前で降ろしてください",
        "unit": "Unit 2",
        "example_vi": "Xin hãy cho tôi xuống ở trước ngân hàng kia"
    },
    {
        "id": "vocab_160",
        "kanji": "直る",
        "furigana": "なおる",
        "meaning": "được sửa, hồi phục (tự động từ)",
        "example": "壊れたパソコンが直った",
        "unit": "Unit 2",
        "example_vi": "Chiếc máy tính bị hỏng đã được sửa xong"
    },
    {
        "id": "vocab_161",
        "kanji": "直す",
        "furigana": "なおす",
        "meaning": "sửa, sửa chữa, chỉnh sửa (tha động từ)",
        "example": "壊れた時計を直す",
        "unit": "Unit 2",
        "example_vi": "Sửa đồng hồ bị hỏng"
    },
    {
        "id": "vocab_162",
        "kanji": "治る",
        "furigana": "なおる",
        "meaning": "khỏi (bệnh, vết thương) (tự động từ)",
        "example": "中々頭痛が治らない",
        "unit": "Unit 2",
        "example_vi": "Cơn đau đầu mãi chẳng khỏi"
    },
    {
        "id": "vocab_163",
        "kanji": "治す",
        "furigana": "なおす",
        "meaning": "chữa khỏi, điều trị (bệnh) (tha động từ)",
        "example": "良く休んで、早く風邪を治してください",
        "unit": "Unit 2",
        "example_vi": "Hãy nghỉ ngơi thật tốt để mau chữa khỏi cảm nhé"
    },
    {
        "id": "vocab_164",
        "kanji": "亡くなる",
        "furigana": "なくなる",
        "meaning": "qua đời, mất (tự động từ)",
        "example": "社長が九十歳で亡くなった",
        "unit": "Unit 2",
        "example_vi": "Giám đốc đã qua đời ở tuổi 90"
    },
    {
        "id": "vocab_165",
        "kanji": "亡くす",
        "furigana": "なくす",
        "meaning": "mất (người thân) (tha động từ)",
        "example": "彼は子供のとき、父親を亡くした",
        "unit": "Unit 2",
        "example_vi": "Anh ấy đã mất cha từ khi còn nhỏ"
    },
    {
        "id": "vocab_166",
        "kanji": "生まれる",
        "furigana": "うまれる",
        "meaning": "được sinh ra (tự động từ)",
        "example": "先月子供が生まれた",
        "unit": "Unit 2",
        "example_vi": "Tháng trước có em bé chào đời"
    },
    {
        "id": "vocab_167",
        "kanji": "産む／生む",
        "furigana": "うむ",
        "meaning": "sinh, đẻ; tạo ra (tha động từ)",
        "example": "妻が先日元気な女の子を産んだ",
        "unit": "Unit 2",
        "example_vi": "Hôm nọ vợ tôi đã sinh một bé gái khỏe mạnh"
    },
    {
        "id": "vocab_168",
        "kanji": "出会う",
        "furigana": "であう",
        "meaning": "tình cờ gặp, bắt gặp",
        "example": "駅で偶然大学時代の友人に出会った",
        "unit": "Unit 2",
        "example_vi": "Tôi tình cờ gặp một người bạn thời đại học ở nhà ga"
    },
    {
        "id": "vocab_169",
        "kanji": "訪ねる",
        "furigana": "たずねる",
        "meaning": "đến thăm, ghé thăm",
        "example": "友人の家を訪ねた",
        "unit": "Unit 2",
        "example_vi": "Tôi đã đến thăm nhà bạn"
    },
    {
        "id": "vocab_170",
        "kanji": "付き合う",
        "furigana": "つきあう",
        "meaning": "giao du, kết giao, hẹn hò",
        "example": "隣の家の人と親しく付き合っている",
        "unit": "Unit 2",
        "example_vi": "Tôi đang giao du thân thiết với người nhà bên cạnh"
    },
    {
        "id": "vocab_171",
        "kanji": "効く",
        "furigana": "きく",
        "meaning": "có tác dụng, có hiệu quả",
        "example": "この薬は頭痛に良く効く",
        "unit": "Unit 2",
        "example_vi": "Thuốc này rất có tác dụng với chứng đau đầu"
    },
    {
        "id": "vocab_172",
        "kanji": "はやる",
        "furigana": "はやる",
        "meaning": "thịnh hành, phổ biến; bùng phát (dịch bệnh)",
        "example": "この冬は赤い色が流行っている",
        "unit": "Unit 2",
        "example_vi": "Mùa đông năm nay màu đỏ đang thịnh hành"
    },
    {
        "id": "vocab_173",
        "kanji": "経つ",
        "furigana": "たつ",
        "meaning": "(thời gian) trôi qua",
        "example": "日本へ来てから、十年が経った",
        "unit": "Unit 2",
        "example_vi": "Mười năm đã trôi qua kể từ khi tôi đến Nhật Bản"
    },
    {
        "id": "vocab_174",
        "kanji": "間に合う",
        "furigana": "まにあう",
        "meaning": "kịp giờ, vừa đủ (tự động từ)",
        "example": "電車が遅れたが、駅から走って、何とか授業に間に合った",
        "unit": "Unit 2",
        "example_vi": "Tàu điện bị trễ nhưng tôi đã chạy từ ga và bằng cách nào đó cũng kịp giờ học"
    },
    {
        "id": "vocab_175",
        "kanji": "間に合わせる",
        "furigana": "まにあわせる",
        "meaning": "làm cho kịp giờ, xoay xở cho kịp (tha động từ)",
        "example": "レポートを、頑張って締め切りに間に合わせた",
        "unit": "Unit 2",
        "example_vi": "Tôi đã cố gắng làm bài báo cáo cho kịp hạn chót"
    },
    {
        "id": "vocab_176",
        "kanji": "通う",
        "furigana": "かよう",
        "meaning": "đi lại (hằng ngày đến trường, chỗ làm)",
        "example": "学校に通う",
        "unit": "Unit 2",
        "example_vi": "Đi học (hằng ngày)"
    },
    {
        "id": "vocab_177",
        "kanji": "込む",
        "furigana": "こむ",
        "meaning": "đông đúc, chật kín, tắc nghẽn",
        "example": "電車が込む",
        "unit": "Unit 2",
        "example_vi": "Tàu điện đông đúc"
    },
    {
        "id": "vocab_178",
        "kanji": "すれ違う",
        "furigana": "すれちがう",
        "meaning": "đi sượt qua nhau, tránh nhau, lỡ nhau",
        "example": "この道は狭いので、自動車がすれ違うのは大変だ",
        "unit": "Unit 2",
        "example_vi": "Đường này hẹp nên ô tô tránh nhau rất vất vả"
    },
    {
        "id": "vocab_179",
        "kanji": "掛かる",
        "furigana": "かかる",
        "meaning": "treo, vướng; rưới lên; mất (thời gian) (tự động từ)",
        "example": "このサラダには何も掛かっていないようだ",
        "unit": "Unit 2",
        "example_vi": "Món salad này có vẻ chưa rưới sốt gì cả"
    },
    {
        "id": "vocab_180",
        "kanji": "掛ける",
        "furigana": "かける",
        "meaning": "treo; rưới, rắc; gọi (điện thoại) (tha động từ)",
        "example": "料理に醤油を掛けて食べる",
        "unit": "Unit 2",
        "example_vi": "Rưới nước tương lên món ăn rồi ăn"
    },
    {
        "id": "vocab_181",
        "kanji": "動く",
        "furigana": "うごく",
        "meaning": "chuyển động, cử động, hoạt động (tự động từ)",
        "example": "写真を撮るから、動かないでください",
        "unit": "Unit 2",
        "example_vi": "Tôi chụp ảnh đây, xin đừng cử động nhé"
    },
    {
        "id": "vocab_182",
        "kanji": "動かす",
        "furigana": "うごかす",
        "meaning": "làm chuyển động, cử động, vận hành (tha động từ)",
        "example": "酷い怪我をして、体を動かすこともできない",
        "unit": "Unit 2",
        "example_vi": "Bị thương nặng đến mức không thể cử động cơ thể"
    },
    {
        "id": "vocab_183",
        "kanji": "離れる",
        "furigana": "はなれる",
        "meaning": "rời xa, tách ra, cách xa (tự động từ)",
        "example": "危ないから、ストーブから離れて遊びなさい",
        "unit": "Unit 2",
        "example_vi": "Nguy hiểm lắm nên hãy chơi cách xa lò sưởi ra"
    },
    {
        "id": "vocab_184",
        "kanji": "離す",
        "furigana": "はなす",
        "meaning": "tách ra, đặt cách xa nhau, buông ra (tha động từ)",
        "example": "テストのときは机を離して並べる",
        "unit": "Unit 2",
        "example_vi": "Khi làm bài kiểm tra thì xếp bàn cách xa nhau ra"
    },
    {
        "id": "vocab_185",
        "kanji": "ぶつかる",
        "furigana": "ぶつかる",
        "meaning": "va vào, đâm vào, đụng phải (tự động từ)",
        "example": "道で自転車にぶつかって、怪我をした",
        "unit": "Unit 2",
        "example_vi": "Tôi va phải xe đạp trên đường và bị thương"
    },
    {
        "id": "vocab_186",
        "kanji": "ぶつける",
        "furigana": "ぶつける",
        "meaning": "đâm vào, đập vào, ném vào (tha động từ)",
        "example": "運転していて、車を電柱にぶつけてしまった",
        "unit": "Unit 2",
        "example_vi": "Khi đang lái xe, tôi lỡ đâm ô tô vào cột điện mất rồi"
    },
    {
        "id": "vocab_187",
        "kanji": "こぼれる",
        "furigana": "こぼれる",
        "meaning": "tràn ra, đổ ra, rơi vãi (tự động từ)",
        "example": "手が震えて、お茶が零れてしまった",
        "unit": "Unit 2",
        "example_vi": "Tay run nên trà bị đổ ra mất rồi"
    },
    {
        "id": "vocab_188",
        "kanji": "こぼす",
        "furigana": "こぼす",
        "meaning": "làm đổ, làm tràn; than vãn (tha động từ)",
        "example": "コップを倒して、水を零してしまった",
        "unit": "Unit 2",
        "example_vi": "Tôi làm đổ cốc khiến nước đổ ra ngoài mất rồi"
    },
    {
        "id": "vocab_189",
        "kanji": "ふく",
        "furigana": "ふく",
        "meaning": "lau, chùi",
        "example": "汗を拭く",
        "unit": "Unit 2",
        "example_vi": "Lau mồ hôi"
    },
    {
        "id": "vocab_190",
        "kanji": "片付く",
        "furigana": "かたづく",
        "meaning": "gọn gàng, được dọn dẹp, được giải quyết (tự động từ)",
        "example": "大掃除をして、やっと部屋が片付いた",
        "unit": "Unit 2",
        "example_vi": "Sau khi tổng vệ sinh, cuối cùng căn phòng cũng gọn gàng"
    },
    {
        "id": "vocab_191",
        "kanji": "片付ける",
        "furigana": "かたづける",
        "meaning": "dọn dẹp, sắp xếp gọn gàng (tha động từ)",
        "example": "机の上を片付ける",
        "unit": "Unit 2",
        "example_vi": "Dọn dẹp mặt bàn"
    },
    {
        "id": "vocab_192",
        "kanji": "包む",
        "furigana": "つつむ",
        "meaning": "gói, bọc, bao bọc",
        "example": "プレゼントをきれいな紙で包む",
        "unit": "Unit 2",
        "example_vi": "Gói quà bằng giấy đẹp"
    },
    {
        "id": "vocab_193",
        "kanji": "張る",
        "furigana": "はる",
        "meaning": "căng ra, dán lên",
        "example": "壁にポスターを張る",
        "unit": "Unit 2",
        "example_vi": "Dán áp phích lên tường"
    },
    {
        "id": "vocab_194",
        "kanji": "無くなる",
        "furigana": "なくなる",
        "meaning": "bị mất, hết, cạn kiệt (tự động từ)",
        "example": "部屋の鍵が無くなってしまった",
        "unit": "Unit 2",
        "example_vi": "Chìa khóa phòng bị mất rồi"
    },
    {
        "id": "vocab_195",
        "kanji": "無くす",
        "furigana": "なくす",
        "meaning": "làm mất, đánh mất; loại bỏ (tha động từ)",
        "example": "パスポートを無くして、困っている",
        "unit": "Unit 2",
        "example_vi": "Tôi làm mất hộ chiếu nên đang rất khốn đốn"
    },
    {
        "id": "vocab_196",
        "kanji": "足りる",
        "furigana": "たりる",
        "meaning": "đủ, đầy đủ",
        "example": "この収入では生活するのに全然足りない",
        "unit": "Unit 2",
        "example_vi": "Với thu nhập này thì hoàn toàn không đủ sống"
    },
    {
        "id": "vocab_197",
        "kanji": "残る",
        "furigana": "のこる",
        "meaning": "còn lại, thừa lại, ở lại (tự động từ)",
        "example": "料理を作りすぎて、たくさん残ってしまった",
        "unit": "Unit 2",
        "example_vi": "Tôi đã nấu quá nhiều thức ăn và còn thừa rất nhiều"
    },
    {
        "id": "vocab_198",
        "kanji": "残す",
        "furigana": "のこす",
        "meaning": "để lại, để thừa (tha động từ)",
        "example": "ご飯を残してしまった",
        "unit": "Unit 2",
        "example_vi": "Tôi đã để thừa cơm mất rồi"
    },
    {
        "id": "vocab_199",
        "kanji": "腐る",
        "furigana": "くさる",
        "meaning": "bị thiu, ôi, thối, mục",
        "example": "腐った物を食べて、お腹を壊してしまった",
        "unit": "Unit 2",
        "example_vi": "Tôi ăn phải đồ bị thiu nên bị đau bụng mất rồi"
    },
    {
        "id": "vocab_200",
        "kanji": "むける",
        "furigana": "むける",
        "meaning": "bị tróc, bong ra, lột ra (tự động từ)",
        "example": "海で日焼けをして、背中の皮が剥けた",
        "unit": "Unit 2",
        "example_vi": "Tôi bị cháy nắng ở biển nên da lưng bị bong ra"
    },
    {
        "id": "vocab_201",
        "kanji": "むく",
        "furigana": "むく",
        "meaning": "gọt, bóc, lột (vỏ) (tha động từ)",
        "example": "果物の皮を剥く",
        "unit": "Unit 2",
        "example_vi": "Gọt vỏ trái cây"
    },
    {
        "id": "vocab_202",
        "kanji": "滑る",
        "furigana": "すべる",
        "meaning": "trượt (chân, băng, tuyết), trơn",
        "example": "新しいスケート場はきれいで、楽しく滑ることができた",
        "unit": "Unit 2",
        "example_vi": "Sân trượt băng mới vừa đẹp vừa sạch nên tôi đã trượt rất vui"
    },
    {
        "id": "vocab_203",
        "kanji": "積もる",
        "furigana": "つもる",
        "meaning": "chất đống, phủ dày, tích tụ (tự động từ)",
        "example": "昨日降った雪が積もっている",
        "unit": "Unit 2",
        "example_vi": "Tuyết rơi hôm qua đang phủ dày"
    },
    {
        "id": "vocab_204",
        "kanji": "積む",
        "furigana": "つむ",
        "meaning": "chất lên, xếp chồng, tích lũy (tha động từ)",
        "example": "机の上に本がたくさん積んである",
        "unit": "Unit 2",
        "example_vi": "Trên bàn có rất nhiều sách được xếp chồng lên"
    },
    {
        "id": "vocab_205",
        "kanji": "空く",
        "furigana": "あく",
        "meaning": "trống, rảnh, thủng (lỗ) (tự động từ)",
        "example": "靴下に穴が空いてしまった",
        "unit": "Unit 2",
        "example_vi": "Tất bị thủng một lỗ mất rồi"
    },
    {
        "id": "vocab_206",
        "kanji": "空ける",
        "furigana": "あける",
        "meaning": "làm trống, dọn trống, đục (lỗ) (tha động từ)",
        "example": "壁に穴を空ける",
        "unit": "Unit 2",
        "example_vi": "Đục một lỗ trên tường"
    },
    {
        "id": "vocab_207",
        "kanji": "下がる",
        "furigana": "さがる",
        "meaning": "giảm xuống, hạ xuống, lùi lại (tự động từ)",
        "example": "熱が下る",
        "unit": "Unit 2",
        "example_vi": "Hạ sốt / Cơn sốt hạ xuống"
    },
    {
        "id": "vocab_208",
        "kanji": "下げる",
        "furigana": "さげる",
        "meaning": "hạ xuống, giảm xuống, xách (tha động từ)",
        "example": "熱を下げる",
        "unit": "Unit 2",
        "example_vi": "Hạ sốt"
    },
    {
        "id": "vocab_209",
        "kanji": "冷える",
        "furigana": "ひえる",
        "meaning": "lạnh đi, trở lạnh (tự động từ)",
        "example": "寒い所に長くいたので、手足が冷えてしまった",
        "unit": "Unit 2",
        "example_vi": "Vì ở chỗ lạnh lâu nên tay chân bị lạnh cóng cả rồi"
    },
    {
        "id": "vocab_210",
        "kanji": "冷やす",
        "furigana": "ひやす",
        "meaning": "làm lạnh, ướp lạnh (tha động từ)",
        "example": "この果物は冷やして、食べたほうが美味しい",
        "unit": "Unit 2",
        "example_vi": "Loại trái cây này ướp lạnh rồi ăn thì ngon hơn"
    },
    {
        "id": "vocab_211",
        "kanji": "冷める",
        "furigana": "さめる",
        "meaning": "nguội đi (đồ ăn, tình cảm) (tự động từ)",
        "example": "この料理は冷めると、美味しくない",
        "unit": "Unit 2",
        "example_vi": "Món này để nguội ăn không ngon"
    },
    {
        "id": "vocab_212",
        "kanji": "冷ます",
        "furigana": "さます",
        "meaning": "làm nguội, để nguội (tha động từ)",
        "example": "お風呂のお湯が熱くなりすぎた、少し冷ましてから、入ろう",
        "unit": "Unit 2",
        "example_vi": "Nước bồn tắm nóng quá rồi, để nguội bớt một chút rồi hẵng vào"
    },
    {
        "id": "vocab_213",
        "kanji": "燃える",
        "furigana": "もえる",
        "meaning": "cháy, bốc cháy (tự động từ)",
        "example": "火が燃える",
        "unit": "Unit 2",
        "example_vi": "Lửa cháy"
    },
    {
        "id": "vocab_214",
        "kanji": "燃やす",
        "furigana": "もやす",
        "meaning": "đốt, đốt cháy (tha động từ)",
        "example": "火を燃やす",
        "unit": "Unit 2",
        "example_vi": "Đốt lửa"
    },
    {
        "id": "vocab_215",
        "kanji": "沸く",
        "furigana": "わく",
        "meaning": "sôi (nước), sôi nổi (tự động từ)",
        "example": "湯が沸く",
        "unit": "Unit 2",
        "example_vi": "Nước sôi"
    },
    {
        "id": "vocab_216",
        "kanji": "沸かす",
        "furigana": "わかす",
        "meaning": "đun sôi (nước); khuấy động (tha động từ)",
        "example": "湯を沸かす",
        "unit": "Unit 2",
        "example_vi": "Đun sôi nước"
    },
    {
        "id": "vocab_217",
        "kanji": "鳴る",
        "furigana": "なる",
        "meaning": "kêu, vang lên, reo (tự động từ)",
        "example": "雷が鳴っている",
        "unit": "Unit 2",
        "example_vi": "Sấm đang kêu / Trời đang nổi sấm"
    },
    {
        "id": "vocab_218",
        "kanji": "鳴らす",
        "furigana": "ならす",
        "meaning": "bấm, thổi, làm kêu/reo (tha động từ)",
        "example": "ブザーを鳴らす",
        "unit": "Unit 2",
        "example_vi": "Bấm chuông / thổi còi"
    },
    {
        "id": "vocab_219",
        "kanji": "役立つ／役に立つ",
        "furigana": "やくだつ／やくにたつ",
        "meaning": "có ích, hữu ích (tự động từ)",
        "example": "インタネットの情報は勉強や仕事の役に立つ",
        "unit": "Unit 2",
        "example_vi": "Thông tin trên Internet hữu ích cho việc học tập và làm việc"
    },
    {
        "id": "vocab_220",
        "kanji": "役立てる／役に立てる",
        "furigana": "やくだてる／やくにたてる",
        "meaning": "tận dụng, làm cho có ích (tha động từ)",
        "example": "インタネットの情報を勉強や仕事の役に立てる",
        "unit": "Unit 2",
        "example_vi": "Tận dụng thông tin trên Internet vào việc học tập và công việc"
    },
    {
        "id": "vocab_221",
        "kanji": "飾り",
        "furigana": "かざり",
        "meaning": "đồ trang trí, sự trang trí",
        "example": "",
        "unit": "Unit 2"
    },
    {
        "id": "vocab_222",
        "kanji": "遊び",
        "furigana": "あそび",
        "meaning": "sự vui chơi, trò chơi, giải trí",
        "example": "",
        "unit": "Unit 2"
    },
    {
        "id": "vocab_223",
        "kanji": "集まり",
        "furigana": "あつまり",
        "meaning": "buổi tụ họp, sự tập hợp, bộ sưu tập",
        "example": "",
        "unit": "Unit 2"
    },
    {
        "id": "vocab_224",
        "kanji": "教え",
        "furigana": "おしえ",
        "meaning": "lời dạy, sự chỉ dạy, giáo lý",
        "example": "",
        "unit": "Unit 2"
    },
    {
        "id": "vocab_225",
        "kanji": "踊り",
        "furigana": "おどり",
        "meaning": "điệu nhảy, điệu múa, khiêu vũ",
        "example": "",
        "unit": "Unit 2"
    },
    {
        "id": "vocab_226",
        "kanji": "思い",
        "furigana": "おもい",
        "meaning": "suy nghĩ, tâm tư, tình cảm",
        "example": "あの人に私の思いが届いた",
        "unit": "Unit 2",
        "example_vi": "Tình cảm của tôi đã chạm tới người đó"
    },
    {
        "id": "vocab_227",
        "kanji": "考え",
        "furigana": "かんがえ",
        "meaning": "suy nghĩ, ý tưởng, quan điểm",
        "example": "",
        "unit": "Unit 2"
    },
    {
        "id": "vocab_228",
        "kanji": "片づけ",
        "furigana": "かたづけ",
        "meaning": "sự dọn dẹp, sự sắp xếp",
        "example": "",
        "unit": "Unit 2"
    },
    {
        "id": "vocab_229",
        "kanji": "手伝い",
        "furigana": "てつだい",
        "meaning": "sự giúp đỡ, người phụ giúp",
        "example": "",
        "unit": "Unit 2"
    },
    {
        "id": "vocab_230",
        "kanji": "働き",
        "furigana": "はたらき",
        "meaning": "công việc, hoạt động, tác dụng",
        "example": "",
        "unit": "Unit 2"
    },
    {
        "id": "vocab_231",
        "kanji": "決まり",
        "furigana": "きまり",
        "meaning": "quy định, quy tắc, lệ thường",
        "example": "",
        "unit": "Unit 2"
    },
    {
        "id": "vocab_232",
        "kanji": "騒ぎ",
        "furigana": "さわぎ",
        "meaning": "sự ồn ào, náo loạn, vụ xôn xao",
        "example": "",
        "unit": "Unit 2"
    },
    {
        "id": "vocab_233",
        "kanji": "知らせ",
        "furigana": "しらせ",
        "meaning": "thông báo, tin báo, tin tức",
        "example": "",
        "unit": "Unit 2"
    },
    {
        "id": "vocab_234",
        "kanji": "頼み",
        "furigana": "たのみ",
        "meaning": "lời nhờ vả, yêu cầu, sự cậy nhờ",
        "example": "",
        "unit": "Unit 2"
    },
    {
        "id": "vocab_235",
        "kanji": "疲れ",
        "furigana": "つかれ",
        "meaning": "sự mệt mỏi, kiệt sức",
        "example": "",
        "unit": "Unit 2"
    },
    {
        "id": "vocab_236",
        "kanji": "違い",
        "furigana": "ちがい",
        "meaning": "sự khác biệt, điểm khác nhau, sai sót",
        "example": "",
        "unit": "Unit 2"
    },
    {
        "id": "vocab_237",
        "kanji": "始め",
        "furigana": "はじめ",
        "meaning": "sự bắt đầu, phần đầu, lúc đầu",
        "example": "",
        "unit": "Unit 2"
    },
    {
        "id": "vocab_238",
        "kanji": "続き",
        "furigana": "つづき",
        "meaning": "sự tiếp tục, phần tiếp theo",
        "example": "",
        "unit": "Unit 2"
    },
    {
        "id": "vocab_239",
        "kanji": "暮れ",
        "furigana": "くれ",
        "meaning": "lúc chiều tà, cuối năm, cuối mùa",
        "example": "",
        "unit": "Unit 2"
    },
    {
        "id": "vocab_240",
        "kanji": "行き",
        "furigana": "いき",
        "meaning": "chiều đi, lượt đi, hướng đi tới",
        "example": "",
        "unit": "Unit 2"
    },
    {
        "id": "vocab_241",
        "kanji": "帰り",
        "furigana": "かえり",
        "meaning": "chiều về, lượt về, đường về",
        "example": "",
        "unit": "Unit 2"
    },
    {
        "id": "vocab_242",
        "kanji": "急ぎ",
        "furigana": "いそぎ",
        "meaning": "sự vội vàng, việc gấp",
        "example": "",
        "unit": "Unit 2"
    },
    {
        "id": "vocab_243",
        "kanji": "遅れ",
        "furigana": "おくれ",
        "meaning": "sự chậm trễ, sự muộn, tụt hậu",
        "example": "",
        "unit": "Unit 2"
    },
    {
        "id": "vocab_244",
        "kanji": "貸し",
        "furigana": "かし",
        "meaning": "việc cho vay, việc cho thuê, khoản cho mượn",
        "example": "",
        "unit": "Unit 2"
    },
    {
        "id": "vocab_245",
        "kanji": "借り",
        "furigana": "かり",
        "meaning": "việc đi vay, khoản vay, món nợ",
        "example": "",
        "unit": "Unit 2"
    },
    {
        "id": "vocab_246",
        "kanji": "勝ち",
        "furigana": "かち",
        "meaning": "chiến thắng, phần thắng",
        "example": "",
        "unit": "Unit 2"
    },
    {
        "id": "vocab_247",
        "kanji": "負け",
        "furigana": "まけ",
        "meaning": "sự thua cuộc, thất bại",
        "example": "",
        "unit": "Unit 2"
    },
    {
        "id": "vocab_248",
        "kanji": "迎え",
        "furigana": "むかえ",
        "meaning": "sự đi đón, sự đón tiếp",
        "example": "",
        "unit": "Unit 2"
    },
    {
        "id": "vocab_249",
        "kanji": "始まり",
        "furigana": "はじまり",
        "meaning": "sự bắt đầu, khởi đầu",
        "example": "",
        "unit": "Unit 2"
    },
    {
        "id": "vocab_250",
        "kanji": "終わり",
        "furigana": "おわり",
        "meaning": "sự kết thúc, phần cuối",
        "example": "",
        "unit": "Unit 2"
    },
    {
        "id": "vocab_251",
        "kanji": "戻り",
        "furigana": "もどり",
        "meaning": "sự quay lại, đường về",
        "example": "",
        "unit": "Unit 2"
    },
    {
        "id": "vocab_252",
        "kanji": "別れ",
        "furigana": "わかれ",
        "meaning": "sự chia tay, sự chia ly, ngã rẽ",
        "example": "",
        "unit": "Unit 2"
    },
    {
        "id": "vocab_253",
        "kanji": "喜び",
        "furigana": "よろこび",
        "meaning": "niềm vui, sự vui mừng",
        "example": "",
        "unit": "Unit 2"
    },
    {
        "id": "vocab_254",
        "kanji": "楽しみ",
        "furigana": "たのしみ",
        "meaning": "niềm vui, sự thích thú, điều mong chờ",
        "example": "",
        "unit": "Unit 2"
    },
    {
        "id": "vocab_255",
        "kanji": "笑い",
        "furigana": "わらい",
        "meaning": "tiếng cười, nụ cười",
        "example": "",
        "unit": "Unit 2"
    },
    {
        "id": "vocab_256",
        "kanji": "驚き",
        "furigana": "おどろき",
        "meaning": "sự ngạc nhiên, sự kinh ngạc",
        "example": "",
        "unit": "Unit 2"
    },
    {
        "id": "vocab_257",
        "kanji": "怒り",
        "furigana": "いかり",
        "meaning": "cơn giận, sự tức giận",
        "example": "",
        "unit": "Unit 2"
    },
    {
        "id": "vocab_258",
        "kanji": "悲しみ",
        "furigana": "かなしみ",
        "meaning": "nỗi buồn, sự đau buồn",
        "example": "",
        "unit": "Unit 2"
    },
    {
        "id": "vocab_259",
        "kanji": "幸せな",
        "furigana": "しあわせな",
        "meaning": "hạnh phúc, may mắn",
        "example": "幸せな人生",
        "unit": "Unit 3",
        "example_vi": "Cuộc sống hạnh phúc"
    },
    {
        "id": "vocab_260",
        "kanji": "得意な",
        "furigana": "とくいな",
        "meaning": "giỏi, thành thạo, sở trường",
        "example": "彼女はギターが得意だ",
        "unit": "Unit 3",
        "example_vi": "Cô ấy chơi guitar giỏi"
    },
    {
        "id": "vocab_261",
        "kanji": "苦手な",
        "furigana": "にがてな",
        "meaning": "kém, yếu về, không thích",
        "example": "彼女はギターが苦手だ",
        "unit": "Unit 3",
        "example_vi": "Cô ấy chơi guitar không giỏi"
    },
    {
        "id": "vocab_262",
        "kanji": "熱心な",
        "furigana": "ねっしんな",
        "meaning": "nhiệt tình, hăng hái, chăm chỉ",
        "example": "熱心な仕事ぶりが認められて、昇進した",
        "unit": "Unit 3",
        "example_vi": "Thái độ làm việc nhiệt tình được công nhận nên đã được thăng chức"
    },
    {
        "id": "vocab_263",
        "kanji": "夢中な",
        "furigana": "むちゅうな",
        "meaning": "say mê, mải mê, đắm chìm",
        "example": "子供の頃、SF漫画に夢中になった",
        "unit": "Unit 3",
        "example_vi": "Hồi nhỏ, tôi đã từng say mê truyện tranh khoa học viễn tưởng"
    },
    {
        "id": "vocab_264",
        "kanji": "退屈な",
        "furigana": "たいくつな",
        "meaning": "nhàm chán, buồn tẻ",
        "example": "他の観客は笑いながら見ていたが、私には退屈な映画だった",
        "unit": "Unit 3",
        "example_vi": "Các khán giả khác vừa xem vừa cười nhưng đối với tôi đó là bộ phim nhàm chán"
    },
    {
        "id": "vocab_265",
        "kanji": "健康な",
        "furigana": "けんこうな",
        "meaning": "khỏe mạnh, lành mạnh",
        "example": "心も体も健康な子供を育てたい",
        "unit": "Unit 3",
        "example_vi": "Tôi muốn nuôi dạy một đứa trẻ khỏe mạnh cả về tinh thần lẫn thể chất"
    },
    {
        "id": "vocab_266",
        "kanji": "苦しい",
        "furigana": "くるしい",
        "meaning": "khó chịu, đau đớn, khó khăn",
        "example": "息が苦しい",
        "unit": "Unit 3",
        "example_vi": "Thật khó thở"
    },
    {
        "id": "vocab_267",
        "kanji": "平気な",
        "furigana": "へいきな",
        "meaning": "thản nhiên, bình thản, thờ ơ",
        "example": "彼女はどんなに悪口を言われても、平気な顔をしている",
        "unit": "Unit 3",
        "example_vi": "Dù bị nói xấu đến đâu, cô ấy vẫn tỏ ra bình thản như không"
    },
    {
        "id": "vocab_268",
        "kanji": "悔しい",
        "furigana": "くやしい",
        "meaning": "tiếc nuối, cay cú, ấm ức",
        "example": "何度練習しても、上手くできなくて、悔しい",
        "unit": "Unit 3",
        "example_vi": "Dù luyện tập bao nhiêu lần cũng không làm tốt được, thật ấm ức"
    },
    {
        "id": "vocab_269",
        "kanji": "うらやましい",
        "furigana": "うらやましい",
        "meaning": "ghen tị, ngưỡng mộ",
        "example": "才能の豊かな人が羨ましい",
        "unit": "Unit 3",
        "example_vi": "Tôi ghen tị với những người giàu tài năng"
    },
    {
        "id": "vocab_270",
        "kanji": "かゆい",
        "furigana": "かゆい",
        "meaning": "ngứa, ngứa ngáy",
        "example": "蚊に刺されて、首が痒い",
        "unit": "Unit 3",
        "example_vi": "Bị muỗi đốt nên cổ tôi bị ngứa"
    },
    {
        "id": "vocab_271",
        "kanji": "おとなしい",
        "furigana": "おとなしい",
        "meaning": "hiền lành, trầm tính, ít nói",
        "example": "彼は大人しい人だ",
        "unit": "Unit 3",
        "example_vi": "Anh ấy là một người trầm tính"
    },
    {
        "id": "vocab_272",
        "kanji": "我慢強い",
        "furigana": "がまんづよい",
        "meaning": "kiên nhẫn, nhẫn nại, chịu đựng giỏi",
        "example": "我慢強い性格",
        "unit": "Unit 3",
        "example_vi": "Tính cách kiên nhẫn"
    },
    {
        "id": "vocab_273",
        "kanji": "正直な",
        "furigana": "しょうじきな",
        "meaning": "trung thực, thật thà, thẳng thắn",
        "example": "彼は正直な人だから、嘘を吐くことができない",
        "unit": "Unit 3",
        "example_vi": "Vì anh ấy là người thật thà nên không thể nói dối được"
    },
    {
        "id": "vocab_274",
        "kanji": "けちな",
        "furigana": "けちな",
        "meaning": "keo kiệt, bủn xỉn",
        "example": "あの人はとてもけちだ",
        "unit": "Unit 3",
        "example_vi": "Người đó rất keo kiệt"
    },
    {
        "id": "vocab_275",
        "kanji": "我儘な",
        "furigana": "わがままな",
        "meaning": "ích kỷ, bướng bỉnh, tùy hứng",
        "example": "我が儘な人",
        "unit": "Unit 3",
        "example_vi": "Người ích kỷ (bướng bỉnh)"
    },
    {
        "id": "vocab_276",
        "kanji": "積極的な",
        "furigana": "せっきょくてきな",
        "meaning": "tích cực, chủ động, xông xáo",
        "example": "積極的な人",
        "unit": "Unit 3",
        "example_vi": "Người tích cực (năng nổ)"
    },
    {
        "id": "vocab_277",
        "kanji": "消極的な",
        "furigana": "しょうきょくてきな",
        "meaning": "tiêu cực, thụ động",
        "example": "消極的な人",
        "unit": "Unit 3",
        "example_vi": "Người thụ động (tiêu cực)"
    },
    {
        "id": "vocab_278",
        "kanji": "満足な",
        "furigana": "まんぞくな",
        "meaning": "thỏa đáng, hài lòng, đầy đủ",
        "example": "アルバイトだけでは満足な収入は得られない",
        "unit": "Unit 3",
        "example_vi": "Chỉ làm thêm thôi thì không thể có được thu nhập thỏa đáng"
    },
    {
        "id": "vocab_279",
        "kanji": "不満な",
        "furigana": "ふまんな",
        "meaning": "bất mãn, không hài lòng",
        "example": "この仕事に不満な点はない",
        "unit": "Unit 3",
        "example_vi": "Không có điểm nào không hài lòng về công việc này"
    },
    {
        "id": "vocab_280",
        "kanji": "不安な",
        "furigana": "ふあんな",
        "meaning": "lo lắng, bất an, không yên tâm",
        "example": "最近、体の調子が良くない、悪い病気ではないかと不安だ",
        "unit": "Unit 3",
        "example_vi": "Dạo này cơ thể không được khỏe, tôi lo không biết có phải mắc bệnh nặng không"
    },
    {
        "id": "vocab_281",
        "kanji": "大変な",
        "furigana": "たいへんな",
        "meaning": "vất vả, khó khăn, nghiêm trọng",
        "example": "子育て中のお母さんは大変だ",
        "unit": "Unit 3",
        "example_vi": "Những người mẹ đang nuôi con thật vất vả"
    },
    {
        "id": "vocab_282",
        "kanji": "無理な",
        "furigana": "むりな",
        "meaning": "vô lý, không thể, quá sức",
        "example": "たった百万円で家を建てるなんて、無理な話だ",
        "unit": "Unit 3",
        "example_vi": "Chuyện xây nhà chỉ với một triệu yên là điều không thể"
    },
    {
        "id": "vocab_283",
        "kanji": "不注意な",
        "furigana": "ふちゅういな",
        "meaning": "bất cẩn, thiếu chú ý",
        "example": "不注意な人",
        "unit": "Unit 3",
        "example_vi": "Người bất cẩn"
    },
    {
        "id": "vocab_284",
        "kanji": "楽な",
        "furigana": "らくな",
        "meaning": "thoải mái, nhàn nhã, dễ dàng",
        "example": "もう少し楽な暮らしがしたい",
        "unit": "Unit 3",
        "example_vi": "Tôi muốn sống một cuộc sống thoải mái hơn một chút"
    },
    {
        "id": "vocab_285",
        "kanji": "面倒な",
        "furigana": "めんどうな",
        "meaning": "phiền phức, rắc rối, mất công",
        "example": "ご入会には面倒な手続きは要りません",
        "unit": "Unit 3",
        "example_vi": "Để đăng ký tham gia thì không cần các thủ tục rắc rối"
    },
    {
        "id": "vocab_286",
        "kanji": "失礼な",
        "furigana": "しつれいな",
        "meaning": "thất lễ, bất lịch sự, thô lỗ",
        "example": "挨拶しても返事もしない、なんて失礼な人だろう",
        "unit": "Unit 3",
        "example_vi": "Chào hỏi mà cũng không thèm đáp lại, thật là người bất lịch sự"
    },
    {
        "id": "vocab_287",
        "kanji": "当然な",
        "furigana": "とうぜんな",
        "meaning": "đương nhiên, tất nhiên",
        "example": "お金を借りたら、返すのが当然だ",
        "unit": "Unit 3",
        "example_vi": "Vay tiền thì trả lại là đương nhiên"
    },
    {
        "id": "vocab_288",
        "kanji": "意外な",
        "furigana": "いがいな",
        "meaning": "bất ngờ, ngoài dự đoán",
        "example": "事故を調査するうちに意外な事実が分かった",
        "unit": "Unit 3",
        "example_vi": "Trong lúc điều tra vụ tai nạn, một sự thật bất ngờ đã sáng tỏ"
    },
    {
        "id": "vocab_289",
        "kanji": "結構な",
        "furigana": "けっこうな",
        "meaning": "tuyệt vời, ngon lành, đủ rồi",
        "example": "お味はいかがですか、大変結構です",
        "unit": "Unit 3",
        "example_vi": "Hương vị thế nào ạ? — Rất ngon (tuyệt) ạ"
    },
    {
        "id": "vocab_290",
        "kanji": "派手な",
        "furigana": "はでな",
        "meaning": "lòe loẹt, sặc sỡ, hào nhoáng",
        "example": "派手な人",
        "unit": "Unit 3",
        "example_vi": "Người hào nhoáng"
    },
    {
        "id": "vocab_291",
        "kanji": "地味な",
        "furigana": "じみな",
        "meaning": "giản dị, kín đáo, không nổi bật",
        "example": "地味な人",
        "unit": "Unit 3",
        "example_vi": "Người giản dị"
    },
    {
        "id": "vocab_292",
        "kanji": "おしゃれな",
        "furigana": "おしゃれな",
        "meaning": "sành điệu, hợp thời trang, chải chuốt",
        "example": "彼女はとてもお洒落だ",
        "unit": "Unit 3",
        "example_vi": "Cô ấy rất sành điệu (thời trang)"
    },
    {
        "id": "vocab_293",
        "kanji": "変な",
        "furigana": "へんな",
        "meaning": "kỳ lạ, kỳ quặc, bất thường",
        "example": "変なメールが届いたので、すぐに消した",
        "unit": "Unit 3",
        "example_vi": "Tôi nhận được email lạ nên đã xóa ngay"
    },
    {
        "id": "vocab_294",
        "kanji": "不思議な",
        "furigana": "ふしぎな",
        "meaning": "kỳ lạ, kỳ bí, huyền bí",
        "example": "この村には不思議な話が伝わっている",
        "unit": "Unit 3",
        "example_vi": "Ở ngôi làng này có lưu truyền một câu chuyện kỳ bí"
    },
    {
        "id": "vocab_295",
        "kanji": "ましな",
        "furigana": "ましな",
        "meaning": "đỡ hơn, khá hơn, tốt hơn",
        "example": "咳が酷かったが、うがいをしたら、前より増しになった",
        "unit": "Unit 3",
        "example_vi": "Tôi bị ho dữ dội nhưng sau khi súc họng thì thấy đỡ hơn trước"
    },
    {
        "id": "vocab_296",
        "kanji": "むだな",
        "furigana": "むだな",
        "meaning": "vô ích, lãng phí, uổng công",
        "example": "落ちると分かっているのに試験を受けるのは無駄なことだ",
        "unit": "Unit 3",
        "example_vi": "Biết chắc sẽ trượt mà vẫn đi thi là việc vô ích"
    },
    {
        "id": "vocab_297",
        "kanji": "自由な",
        "furigana": "じゆうな",
        "meaning": "tự do, thoải mái",
        "example": "赤ちゃんがいるので、自由な時間が殆どない",
        "unit": "Unit 3",
        "example_vi": "Vì có con nhỏ nên tôi hầu như không có thời gian rảnh"
    },
    {
        "id": "vocab_298",
        "kanji": "不自由な",
        "furigana": "ふじゆうな",
        "meaning": "bất tiện, thiếu thốn, khiếm khuyết",
        "example": "目が不自由な人",
        "unit": "Unit 3",
        "example_vi": "Người khiếm thị"
    },
    {
        "id": "vocab_299",
        "kanji": "暖まる／温まる",
        "furigana": "あたたまる",
        "meaning": "ấm lên, nóng lên",
        "example": "",
        "unit": "Unit 3"
    },
    {
        "id": "vocab_300",
        "kanji": "暖める／温める",
        "furigana": "あたためる",
        "meaning": "làm ấm, hâm nóng",
        "example": "",
        "unit": "Unit 3"
    },
    {
        "id": "vocab_301",
        "kanji": "高まる",
        "furigana": "たかまる",
        "meaning": "tăng lên, dâng cao",
        "example": "",
        "unit": "Unit 3"
    },
    {
        "id": "vocab_302",
        "kanji": "高める",
        "furigana": "たかめる",
        "meaning": "nâng cao, làm tăng lên",
        "example": "",
        "unit": "Unit 3"
    },
    {
        "id": "vocab_303",
        "kanji": "強まる",
        "furigana": "つよまる",
        "meaning": "mạnh lên, tăng lên",
        "example": "",
        "unit": "Unit 3"
    },
    {
        "id": "vocab_304",
        "kanji": "強める",
        "furigana": "つよめる",
        "meaning": "tăng cường, làm mạnh lên",
        "example": "",
        "unit": "Unit 3"
    },
    {
        "id": "vocab_305",
        "kanji": "弱まる",
        "furigana": "よわまる",
        "meaning": "yếu đi, suy yếu",
        "example": "",
        "unit": "Unit 3"
    },
    {
        "id": "vocab_306",
        "kanji": "弱める",
        "furigana": "よわめる",
        "meaning": "làm yếu đi, làm suy yếu",
        "example": "",
        "unit": "Unit 3"
    },
    {
        "id": "vocab_307",
        "kanji": "広まる",
        "furigana": "ひろまる",
        "meaning": "lan rộng, phổ biến",
        "example": "",
        "unit": "Unit 3"
    },
    {
        "id": "vocab_308",
        "kanji": "広める",
        "furigana": "ひろめる",
        "meaning": "mở rộng, truyền bá, phổ biến",
        "example": "",
        "unit": "Unit 3"
    },
    {
        "id": "vocab_309",
        "kanji": "深まる",
        "furigana": "ふかまる",
        "meaning": "sâu sắc thêm, sâu đậm thêm",
        "example": "",
        "unit": "Unit 3"
    },
    {
        "id": "vocab_310",
        "kanji": "深める",
        "furigana": "ふかめる",
        "meaning": "làm sâu sắc thêm, thắt chặt thêm",
        "example": "",
        "unit": "Unit 3"
    },
    {
        "id": "vocab_311",
        "kanji": "世話",
        "furigana": "せわ",
        "meaning": "chăm sóc, giúp đỡ, làm phiền",
        "example": "家ではペットの世話は私の仕事だ",
        "unit": "Unit 4",
        "example_vi": "Ở nhà, việc chăm sóc thú cưng là việc của tôi"
    },
    {
        "id": "vocab_312",
        "kanji": "家庭",
        "furigana": "かてい",
        "meaning": "gia đình, tổ ấm",
        "example": "田中課長は仕事では厳しいが、家庭では優しいお父さんだそうだ",
        "unit": "Unit 4",
        "example_vi": "Nghe nói trưởng phòng Tanaka trong công việc thì nghiêm khắc, nhưng ở nhà lại là người cha hiền lành"
    },
    {
        "id": "vocab_313",
        "kanji": "協力",
        "furigana": "きょうりょく",
        "meaning": "hợp tác, chung sức",
        "example": "家族で協力して祖母の介護をした",
        "unit": "Unit 4",
        "example_vi": "Cả gia đình đã chung sức chăm sóc bà"
    },
    {
        "id": "vocab_314",
        "kanji": "感謝",
        "furigana": "かんしゃ",
        "meaning": "cảm tạ, biết ơn",
        "example": "アドバイスしてくれた先輩にとても感謝している",
        "unit": "Unit 4",
        "example_vi": "Tôi rất biết ơn tiền bối đã cho lời khuyên"
    },
    {
        "id": "vocab_315",
        "kanji": "（お）礼",
        "furigana": "れい",
        "meaning": "lời cảm ơn, quà cảm ơn, lễ nghĩa",
        "example": "お世話になった方にお礼をした",
        "unit": "Unit 4",
        "example_vi": "Tôi đã gửi lời cảm ơn tới người đã giúp đỡ mình"
    },
    {
        "id": "vocab_316",
        "kanji": "（お）詫び",
        "furigana": "わび",
        "meaning": "lời xin lỗi, sự tạ lỗi",
        "example": "迷惑をかけた人にお詫びをした",
        "unit": "Unit 4",
        "example_vi": "Tôi đã xin lỗi người mà tôi đã gây phiền hà"
    },
    {
        "id": "vocab_317",
        "kanji": "お辞儀",
        "furigana": "おじぎ",
        "meaning": "cúi chào, cúi đầu chào",
        "example": "お客様には丁寧にお辞儀をしましょう",
        "unit": "Unit 4",
        "example_vi": "Hãy cúi chào khách hàng một cách lễ phép"
    },
    {
        "id": "vocab_318",
        "kanji": "握手",
        "furigana": "あくしゅ",
        "meaning": "bắt tay",
        "example": "コンサートで歌手と握手した",
        "unit": "Unit 4",
        "example_vi": "Tôi đã bắt tay với ca sĩ tại buổi hòa nhạc"
    },
    {
        "id": "vocab_319",
        "kanji": "いじわる",
        "furigana": "いじわる",
        "meaning": "xấu tính, bắt nạt, trêu chọc",
        "example": "好きな子にはつい意地悪してしまう",
        "unit": "Unit 4",
        "example_vi": "Với người mình thích, tôi cứ hay lỡ trêu chọc"
    },
    {
        "id": "vocab_320",
        "kanji": "いたずら",
        "furigana": "いたずら",
        "meaning": "trò nghịch ngợm, trò đùa, chơi khăm",
        "example": "悪戯をして先生に怒られた",
        "unit": "Unit 4",
        "example_vi": "Tôi bị giáo viên mắng vì bày trò nghịch ngợm"
    },
    {
        "id": "vocab_321",
        "kanji": "節約",
        "furigana": "せつやく",
        "meaning": "tiết kiệm",
        "example": "生活費の節約",
        "unit": "Unit 4",
        "example_vi": "Tiết kiệm chi phí sinh hoạt"
    },
    {
        "id": "vocab_322",
        "kanji": "経営",
        "furigana": "けいえい",
        "meaning": "kinh doanh, điều hành, quản lý",
        "example": "父はスーパーを経営している",
        "unit": "Unit 4",
        "example_vi": "Bố tôi đang kinh doanh siêu thị"
    },
    {
        "id": "vocab_323",
        "kanji": "反省",
        "furigana": "はんせい",
        "meaning": "tự kiểm điểm, suy ngẫm lại, hối lỗi",
        "example": "一日の反省を日記に書く",
        "unit": "Unit 4",
        "example_vi": "Viết lại những điều tự kiểm điểm trong một ngày vào nhật ký"
    },
    {
        "id": "vocab_324",
        "kanji": "実行",
        "furigana": "じっこう",
        "meaning": "thực hiện, thi hành, thực thi",
        "example": "この計画は実行が難しい",
        "unit": "Unit 4",
        "example_vi": "Kế hoạch này khó thực hiện"
    },
    {
        "id": "vocab_325",
        "kanji": "進歩",
        "furigana": "しんぽ",
        "meaning": "tiến bộ",
        "example": "英語を勉強しているが、進歩がない",
        "unit": "Unit 4",
        "example_vi": "Tôi đang học tiếng Anh nhưng không thấy tiến bộ"
    },
    {
        "id": "vocab_326",
        "kanji": "変化",
        "furigana": "へんか",
        "meaning": "thay đổi, biến đổi, chuyển biến",
        "example": "大きな変化",
        "unit": "Unit 4",
        "example_vi": "Sự thay đổi lớn"
    },
    {
        "id": "vocab_327",
        "kanji": "発達",
        "furigana": "はったつ",
        "meaning": "phát triển, tăng trưởng",
        "example": "体や心が発達する",
        "unit": "Unit 4",
        "example_vi": "Cơ thể và tinh thần phát triển"
    },
    {
        "id": "vocab_328",
        "kanji": "体力",
        "furigana": "たいりょく",
        "meaning": "thể lực, sức khỏe thể chất",
        "example": "若者の体力が低下している",
        "unit": "Unit 4",
        "example_vi": "Thể lực của giới trẻ đang suy giảm"
    },
    {
        "id": "vocab_329",
        "kanji": "出場",
        "furigana": "しゅつじょう",
        "meaning": "tham gia thi đấu, ra sân, xuất hiện",
        "example": "オリンピックへの出場が決まった",
        "unit": "Unit 4",
        "example_vi": "Đã có quyết định tham dự Thế vận hội"
    },
    {
        "id": "vocab_330",
        "kanji": "活躍",
        "furigana": "かつやく",
        "meaning": "hoạt động tích cực, tỏa sáng, đóng góp nổi bật",
        "example": "田中選手の活躍を期待する",
        "unit": "Unit 4",
        "example_vi": "Tôi kỳ vọng vào màn thể hiện xuất sắc của tuyển thủ Tanaka"
    },
    {
        "id": "vocab_331",
        "kanji": "競争",
        "furigana": "きょうそう",
        "meaning": "cạnh tranh, thi đua, ganh đua",
        "example": "どちらがいい成績を取るか、友達と競争した",
        "unit": "Unit 4",
        "example_vi": "Tôi đã thi đua với bạn xem ai đạt thành tích tốt hơn"
    },
    {
        "id": "vocab_332",
        "kanji": "応援",
        "furigana": "おうえん",
        "meaning": "cổ vũ, ủng hộ, tiếp sức",
        "example": "自分の学校のチームを応援する",
        "unit": "Unit 4",
        "example_vi": "Tôi cổ vũ cho đội của trường mình"
    },
    {
        "id": "vocab_333",
        "kanji": "拍手",
        "furigana": "はくしゅ",
        "meaning": "vỗ tay, tràng pháo tay",
        "example": "ステージの歌手に拍手をする",
        "unit": "Unit 4",
        "example_vi": "Vỗ tay tán thưởng ca sĩ trên sân khấu"
    },
    {
        "id": "vocab_334",
        "kanji": "人気",
        "furigana": "にんき",
        "meaning": "sự yêu thích, sự nổi tiếng, được ưa chuộng",
        "example": "彼はクラスで一番人気がある",
        "unit": "Unit 4",
        "example_vi": "Anh ấy được yêu thích nhất lớp"
    },
    {
        "id": "vocab_335",
        "kanji": "うわさ",
        "furigana": "うわさ",
        "meaning": "tin đồn, lời bàn tán",
        "example": "クラスメートの噂をしていたら、そこに本人が現れた",
        "unit": "Unit 4",
        "example_vi": "Đang bàn tán về bạn cùng lớp thì đúng người đó xuất hiện"
    },
    {
        "id": "vocab_336",
        "kanji": "情報",
        "furigana": "じょうほう",
        "meaning": "thông tin",
        "example": "テレビから色々な情報を得る",
        "unit": "Unit 4",
        "example_vi": "Nhận được nhiều thông tin khác nhau từ TV"
    },
    {
        "id": "vocab_337",
        "kanji": "交換",
        "furigana": "こうかん",
        "meaning": "trao đổi, thay thế",
        "example": "プレゼントを交換する",
        "unit": "Unit 4",
        "example_vi": "Trao đổi quà tặng"
    },
    {
        "id": "vocab_338",
        "kanji": "流行",
        "furigana": "りゅうこう",
        "meaning": "thịnh hành, xu hướng, mốt",
        "example": "新しい流行",
        "unit": "Unit 4",
        "example_vi": "Xu hướng mới"
    },
    {
        "id": "vocab_339",
        "kanji": "宣伝",
        "furigana": "せんでん",
        "meaning": "quảng cáo, tuyên truyền, quảng bá",
        "example": "バーゲンセールの宣伝が始まった",
        "unit": "Unit 4",
        "example_vi": "Việc quảng bá cho đợt giảm giá đã bắt đầu"
    },
    {
        "id": "vocab_340",
        "kanji": "広告",
        "furigana": "こうこく",
        "meaning": "quảng cáo, thông báo",
        "example": "新聞に新製品の広告が載っていた",
        "unit": "Unit 4",
        "example_vi": "Trên báo có đăng quảng cáo sản phẩm mới"
    },
    {
        "id": "vocab_341",
        "kanji": "注目",
        "furigana": "ちゅうもく",
        "meaning": "chú ý, quan tâm, thu hút ánh nhìn",
        "example": "有名歌手の結婚が注目を集めている",
        "unit": "Unit 4",
        "example_vi": "Đám cưới của ca sĩ nổi tiếng đang thu hút sự chú ý"
    },
    {
        "id": "vocab_342",
        "kanji": "通訳",
        "furigana": "つうやく",
        "meaning": "phiên dịch (nói), thông dịch viên",
        "example": "英語を日本語に通訳する",
        "unit": "Unit 4",
        "example_vi": "Phiên dịch từ tiếng Anh sang tiếng Nhật"
    },
    {
        "id": "vocab_343",
        "kanji": "翻訳",
        "furigana": "ほんやく",
        "meaning": "biên dịch (viết), dịch thuật",
        "example": "日本語の小説を英語に翻訳する",
        "unit": "Unit 4",
        "example_vi": "Dịch tiểu thuyết tiếng Nhật sang tiếng Anh"
    },
    {
        "id": "vocab_344",
        "kanji": "伝言",
        "furigana": "でんごん",
        "meaning": "lời nhắn, tin nhắn",
        "example": "留守番電話に伝言を残す",
        "unit": "Unit 4",
        "example_vi": "Để lại lời nhắn trên máy trả lời tự động"
    },
    {
        "id": "vocab_345",
        "kanji": "報告",
        "furigana": "ほうこく",
        "meaning": "báo cáo, thông báo",
        "example": "出張の報告",
        "unit": "Unit 4",
        "example_vi": "Báo cáo chuyến công tác"
    },
    {
        "id": "vocab_346",
        "kanji": "録画",
        "furigana": "ろくが",
        "meaning": "ghi hình, thu hình",
        "example": "テレビ番組をビデオに録画する",
        "unit": "Unit 4",
        "example_vi": "Ghi lại chương trình TV vào băng video"
    },
    {
        "id": "vocab_347",
        "kanji": "混雑",
        "furigana": "こんざつ",
        "meaning": "đông đúc, ùn tắc, hỗn loạn",
        "example": "デパートは大勢の人で混雑している",
        "unit": "Unit 4",
        "example_vi": "Trung tâm thương mại đang đông nghịt người"
    },
    {
        "id": "vocab_348",
        "kanji": "渋滞",
        "furigana": "じゅうたい",
        "meaning": "tắc đường, ùn tắc giao thông, trì trệ",
        "example": "道路が渋滞していて、会議に遅刻した",
        "unit": "Unit 4",
        "example_vi": "Đường bị tắc nên tôi đã đến muộn cuộc họp"
    },
    {
        "id": "vocab_349",
        "kanji": "衝突",
        "furigana": "しょうとつ",
        "meaning": "va chạm, đụng độ, xung đột",
        "example": "電車の衝突の場面を見た",
        "unit": "Unit 4",
        "example_vi": "Tôi đã thấy cảnh tàu điện va chạm"
    },
    {
        "id": "vocab_350",
        "kanji": "被害",
        "furigana": "ひがい",
        "meaning": "thiệt hại, tổn thất",
        "example": "台風の被害",
        "unit": "Unit 4",
        "example_vi": "Thiệt hại do bão"
    },
    {
        "id": "vocab_351",
        "kanji": "事故",
        "furigana": "じこ",
        "meaning": "tai nạn, sự cố",
        "example": "事故の原因を調べる",
        "unit": "Unit 4",
        "example_vi": "Điều tra nguyên nhân vụ tai nạn"
    },
    {
        "id": "vocab_352",
        "kanji": "事件",
        "furigana": "じけん",
        "meaning": "vụ việc, vụ án, sự kiện",
        "example": "近所で子供が次々とい無くなるという事件があった",
        "unit": "Unit 4",
        "example_vi": "Ở khu gần nhà đã xảy ra vụ việc trẻ em lần lượt mất tích"
    },
    {
        "id": "vocab_353",
        "kanji": "故障",
        "furigana": "こしょう",
        "meaning": "hỏng hóc, trục trặc",
        "example": "洗濯機が故障したので、コインランドリーへ行った",
        "unit": "Unit 4",
        "example_vi": "Vì máy giặt bị hỏng nên tôi đã ra tiệm giặt tự động"
    },
    {
        "id": "vocab_354",
        "kanji": "修理",
        "furigana": "しゅうり",
        "meaning": "sửa chữa, tu sửa",
        "example": "パソコンが壊れたので、修理に出した",
        "unit": "Unit 4",
        "example_vi": "Máy tính bị hỏng nên tôi đã mang đi sửa"
    },
    {
        "id": "vocab_355",
        "kanji": "停電",
        "furigana": "ていでん",
        "meaning": "mất điện, cúp điện",
        "example": "雷が落ちて停電した",
        "unit": "Unit 4",
        "example_vi": "Sét đánh nên bị mất điện"
    },
    {
        "id": "vocab_356",
        "kanji": "調子",
        "furigana": "ちょうし",
        "meaning": "tình trạng, phong độ, nhịp điệu",
        "example": "体の調子がいい",
        "unit": "Unit 4",
        "example_vi": "Tình trạng cơ thể đang rất tốt"
    },
    {
        "id": "vocab_357",
        "kanji": "緊張",
        "furigana": "きんちょう",
        "meaning": "căng thẳng, hồi hộp",
        "example": "面接では緊張して、上手く答えられなかった",
        "unit": "Unit 4",
        "example_vi": "Trong buổi phỏng vấn, vì căng thẳng nên tôi đã không trả lời tốt được"
    },
    {
        "id": "vocab_358",
        "kanji": "自信",
        "furigana": "じしん",
        "meaning": "sự tự tin, lòng tự tin",
        "example": "体力に自信がある",
        "unit": "Unit 4",
        "example_vi": "Tôi tự tin vào thể lực của mình"
    },
    {
        "id": "vocab_359",
        "kanji": "自慢",
        "furigana": "じまん",
        "meaning": "tự hào, khoe khoang, sở trường",
        "example": "自慢の料理を作る",
        "unit": "Unit 4",
        "example_vi": "Nấu món ăn sở trường của mình"
    },
    {
        "id": "vocab_360",
        "kanji": "感心",
        "furigana": "かんしん",
        "meaning": "ngưỡng mộ, khâm phục, thán phục",
        "example": "チンさんの進歩の速さに感心した",
        "unit": "Unit 4",
        "example_vi": "Tôi rất thán phục tốc độ tiến bộ nhanh của bạn Chin"
    },
    {
        "id": "vocab_361",
        "kanji": "感動",
        "furigana": "かんどう",
        "meaning": "cảm động, xúc động",
        "example": "パラリンピックを見て、とても感動した",
        "unit": "Unit 4",
        "example_vi": "Tôi đã rất xúc động khi xem Paralympic"
    },
    {
        "id": "vocab_362",
        "kanji": "興奮",
        "furigana": "こうふん",
        "meaning": "phấn khích, kích động, hưng phấn",
        "example": "試合を見ていた観客たちは、興奮して大声を出した",
        "unit": "Unit 4",
        "example_vi": "Các khán giả đang xem trận đấu đã phấn khích và hét lớn"
    },
    {
        "id": "vocab_363",
        "kanji": "感想",
        "furigana": "かんそう",
        "meaning": "cảm tưởng, cảm nhận, suy nghĩ",
        "example": "ご感想はいかがですか",
        "unit": "Unit 4",
        "example_vi": "Cảm tưởng của bạn thế nào ạ?"
    },
    {
        "id": "vocab_364",
        "kanji": "予想",
        "furigana": "よそう",
        "meaning": "dự đoán, phỏng đoán, dự kiến",
        "example": "選挙の結果を予想する",
        "unit": "Unit 4",
        "example_vi": "Dự đoán kết quả bầu cử"
    },
    {
        "id": "vocab_365",
        "kanji": "専門",
        "furigana": "せんもん",
        "meaning": "chuyên môn, chuyên ngành",
        "example": "専門は言語学です",
        "unit": "Unit 4",
        "example_vi": "Chuyên môn của tôi là ngôn ngữ học"
    },
    {
        "id": "vocab_366",
        "kanji": "研究",
        "furigana": "けんきゅう",
        "meaning": "nghiên cứu",
        "example": "私は大学で日本の政治を研究している",
        "unit": "Unit 4",
        "example_vi": "Tôi đang nghiên cứu chính trị Nhật Bản ở trường đại học"
    },
    {
        "id": "vocab_367",
        "kanji": "調査",
        "furigana": "ちょうさ",
        "meaning": "điều tra, khảo sát",
        "example": "調査を行う",
        "unit": "Unit 4",
        "example_vi": "Tiến hành điều tra"
    },
    {
        "id": "vocab_368",
        "kanji": "原因",
        "furigana": "げんいん",
        "meaning": "nguyên nhân, căn nguyên",
        "example": "今警察が事故の原因を調べている",
        "unit": "Unit 4",
        "example_vi": "Hiện cảnh sát đang điều tra nguyên nhân vụ tai nạn"
    },
    {
        "id": "vocab_369",
        "kanji": "結果",
        "furigana": "けっか",
        "meaning": "kết quả, hậu quả",
        "example": "一位になりたかったが、結果は三位だった",
        "unit": "Unit 4",
        "example_vi": "Tôi muốn đứng hạng nhất nhưng kết quả là đứng hạng ba"
    },
    {
        "id": "vocab_370",
        "kanji": "解決",
        "furigana": "かいけつ",
        "meaning": "giải quyết, tháo gỡ",
        "example": "大きな問題が解決した",
        "unit": "Unit 4",
        "example_vi": "Một vấn đề lớn đã được giải quyết"
    },
    {
        "id": "vocab_371",
        "kanji": "確認",
        "furigana": "かくにん",
        "meaning": "xác nhận, kiểm tra lại",
        "example": "間違いがないかどうかを確認する",
        "unit": "Unit 4",
        "example_vi": "Kiểm tra xem có sai sót gì hay không"
    },
    {
        "id": "vocab_372",
        "kanji": "利用",
        "furigana": "りよう",
        "meaning": "sử dụng, tận dụng",
        "example": "水不足なので、水道の利用を減らした",
        "unit": "Unit 4",
        "example_vi": "Vì thiếu nước nên tôi đã giảm việc sử dụng nước máy"
    },
    {
        "id": "vocab_373",
        "kanji": "理解",
        "furigana": "りかい",
        "meaning": "hiểu, thấu hiểu, lĩnh hội",
        "example": "意味の理解",
        "unit": "Unit 4",
        "example_vi": "Hiểu ý nghĩa"
    },
    {
        "id": "vocab_374",
        "kanji": "発見",
        "furigana": "はっけん",
        "meaning": "phát hiện, khám phá",
        "example": "大きな発見",
        "unit": "Unit 4",
        "example_vi": "Phát hiện lớn"
    },
    {
        "id": "vocab_375",
        "kanji": "発明",
        "furigana": "はつめい",
        "meaning": "phát minh, sáng chế",
        "example": "ベルは電話を発明した",
        "unit": "Unit 4",
        "example_vi": "Bell đã phát minh ra điện thoại"
    },
    {
        "id": "vocab_376",
        "kanji": "関係",
        "furigana": "かんけい",
        "meaning": "quan hệ, mối liên hệ, liên quan",
        "example": "お二人の関係は、親子です",
        "unit": "Unit 4",
        "example_vi": "Mối quan hệ của hai người là cha mẹ và con cái"
    },
    {
        "id": "vocab_377",
        "kanji": "団体",
        "furigana": "だんたい",
        "meaning": "đoàn thể, tập thể, tổ chức",
        "example": "博物館で団体のチケットを買う",
        "unit": "Unit 4",
        "example_vi": "Mua vé đoàn ở bảo tàng"
    },
    {
        "id": "vocab_378",
        "kanji": "選挙",
        "furigana": "せんきょ",
        "meaning": "bầu cử",
        "example": "一月に選挙が行われる",
        "unit": "Unit 4",
        "example_vi": "Cuộc bầu cử được tổ chức vào tháng 1"
    },
    {
        "id": "vocab_379",
        "kanji": "税金",
        "furigana": "ぜいきん",
        "meaning": "thuế, tiền thuế",
        "example": "年度末に税金を払う",
        "unit": "Unit 4",
        "example_vi": "Đóng thuế vào cuối năm tài chính"
    },
    {
        "id": "vocab_380",
        "kanji": "責任",
        "furigana": "せきにん",
        "meaning": "trách nhiệm",
        "example": "この失敗はあなたの責任ではない",
        "unit": "Unit 4",
        "example_vi": "Thất bại này không phải trách nhiệm của bạn"
    },
    {
        "id": "vocab_381",
        "kanji": "書類",
        "furigana": "しょるい",
        "meaning": "tài liệu, giấy tờ, hồ sơ",
        "example": "留学の手続きに必要な書類を準備する",
        "unit": "Unit 4",
        "example_vi": "Chuẩn bị các giấy tờ cần thiết cho thủ tục du học"
    },
    {
        "id": "vocab_382",
        "kanji": "題名",
        "furigana": "だいめい",
        "meaning": "tiêu đề, nhan đề",
        "example": "コンクールに出す作品に題名を付ける",
        "unit": "Unit 4",
        "example_vi": "Đặt tiêu đề cho tác phẩm gửi đi dự thi"
    },
    {
        "id": "vocab_383",
        "kanji": "条件",
        "furigana": "じょうけん",
        "meaning": "điều kiện, điều khoản",
        "example": "運転免許を持っていることが採用の条件だ",
        "unit": "Unit 4",
        "example_vi": "Việc có bằng lái xe là điều kiện tuyển dụng"
    },
    {
        "id": "vocab_384",
        "kanji": "締め切り",
        "furigana": "しめきり",
        "meaning": "hạn chót, thời hạn nộp",
        "example": "レポートの締め切りは三十日です",
        "unit": "Unit 4",
        "example_vi": "Hạn chót nộp báo cáo là ngày 30"
    },
    {
        "id": "vocab_385",
        "kanji": "期間",
        "furigana": "きかん",
        "meaning": "thời hạn, khoảng thời gian, giai đoạn",
        "example": "申し込み期間は十二月一日から三日までです",
        "unit": "Unit 4",
        "example_vi": "Thời gian đăng ký là từ ngày 1 đến ngày 3 tháng 12"
    },
    {
        "id": "vocab_386",
        "kanji": "倍",
        "furigana": "ばい",
        "meaning": "gấp đôi, nhân đôi, số lần",
        "example": "値段が倍になる",
        "unit": "Unit 4",
        "example_vi": "Giá tăng gấp đôi"
    },
    {
        "id": "vocab_387",
        "kanji": "くじ",
        "furigana": "くじ",
        "meaning": "xổ số, bốc thăm, rút thăm",
        "example": "スーパーで買い物をして、くじを引いたら、テレビが当たった",
        "unit": "Unit 4",
        "example_vi": "Đi mua sắm ở siêu thị rồi rút thăm trúng thưởng thì trúng được chiếc tivi"
    },
    {
        "id": "vocab_388",
        "kanji": "近道",
        "furigana": "ちかみち",
        "meaning": "đường tắt, lối đi ngắn nhất",
        "example": "駅への近道を通る",
        "unit": "Unit 4",
        "example_vi": "Đi đường tắt tới nhà ga"
    },
    {
        "id": "vocab_389",
        "kanji": "中心",
        "furigana": "ちゅうしん",
        "meaning": "trung tâm, trọng tâm",
        "example": "町の中心",
        "unit": "Unit 4",
        "example_vi": "Trung tâm thị trấn"
    },
    {
        "id": "vocab_390",
        "kanji": "辺り",
        "furigana": "あたり",
        "meaning": "xung quanh, vùng lân cận",
        "example": "辺りを見回す",
        "unit": "Unit 4",
        "example_vi": "Nhìn xung quanh"
    },
    {
        "id": "vocab_391",
        "kanji": "周り",
        "furigana": "まわり",
        "meaning": "xung quanh, chu vi, vùng lân cận",
        "example": "池の周りを歩く",
        "unit": "Unit 4",
        "example_vi": "Đi bộ quanh cái ao"
    },
    {
        "id": "vocab_392",
        "kanji": "穴",
        "furigana": "あな",
        "meaning": "cái lỗ, cái hố, hang",
        "example": "地面に穴を掘る",
        "unit": "Unit 4",
        "example_vi": "Đào một cái hố trên mặt đất"
    },
    {
        "id": "vocab_393",
        "kanji": "列",
        "furigana": "れつ",
        "meaning": "hàng, dãy, hàng người",
        "example": "入口の前には長い列ができていた",
        "unit": "Unit 4",
        "example_vi": "Trước lối vào có một hàng dài đang xếp hàng"
    },
    {
        "id": "vocab_394",
        "kanji": "幅",
        "furigana": "はば",
        "meaning": "chiều rộng, bề ngang, biên độ",
        "example": "道の幅が広い",
        "unit": "Unit 4",
        "example_vi": "Bề ngang của con đường rộng"
    },
    {
        "id": "vocab_395",
        "kanji": "範囲",
        "furigana": "はんい",
        "meaning": "phạm vi, giới hạn",
        "example": "試験の範囲",
        "unit": "Unit 4",
        "example_vi": "Phạm vi kỳ thi"
    },
    {
        "id": "vocab_396",
        "kanji": "内容",
        "furigana": "ないよう",
        "meaning": "nội dung",
        "example": "話の内容",
        "unit": "Unit 4",
        "example_vi": "Nội dung câu chuyện"
    },
    {
        "id": "vocab_397",
        "kanji": "中身",
        "furigana": "なかみ",
        "meaning": "đồ bên trong, ruột, nội dung",
        "example": "箱を開けて中身を見る",
        "unit": "Unit 4",
        "example_vi": "Mở hộp ra xem bên trong có gì"
    },
    {
        "id": "vocab_398",
        "kanji": "特徴",
        "furigana": "とくちょう",
        "meaning": "đặc trưng, đặc điểm nổi bật",
        "example": "商品の特徴を確かめる",
        "unit": "Unit 4",
        "example_vi": "Kiểm tra đặc điểm của sản phẩm"
    },
    {
        "id": "vocab_399",
        "kanji": "普通",
        "furigana": "ふつう",
        "meaning": "bình thường, thông thường",
        "example": "パスポートの申請には一週間ぐらいかかるのが普通だ",
        "unit": "Unit 4",
        "example_vi": "Việc xin cấp hộ chiếu mất khoảng một tuần là chuyện bình thường"
    },
    {
        "id": "vocab_400",
        "kanji": "当たり前",
        "furigana": "あたりまえ",
        "meaning": "đương nhiên, hiển nhiên, tất nhiên",
        "example": "そんな酷いことをされたら、怒るのが当たり前だ",
        "unit": "Unit 4",
        "example_vi": "Bị đối xử tệ như vậy thì tức giận là điều đương nhiên"
    },
    {
        "id": "vocab_401",
        "kanji": "偽",
        "furigana": "にせ",
        "meaning": "giả, giả mạo",
        "example": "偽の銀行員に騙されてお金を取られた",
        "unit": "Unit 4",
        "example_vi": "Tôi bị nhân viên ngân hàng giả mạo lừa mất tiền"
    },
    {
        "id": "vocab_402",
        "kanji": "別",
        "furigana": "べつ",
        "meaning": "khác, riêng biệt, sự khác biệt",
        "example": "米はご飯とは別の物だ",
        "unit": "Unit 4",
        "example_vi": "Gạo và cơm là hai thứ khác nhau"
    },
    {
        "id": "vocab_403",
        "kanji": "国籍",
        "furigana": "こくせき",
        "meaning": "quốc tịch",
        "example": "私はずっとアメリカで暮らしているが、国籍は日本だ",
        "unit": "Unit 4",
        "example_vi": "Tôi sống ở Mỹ suốt nhưng quốc tịch là Nhật Bản"
    },
    {
        "id": "vocab_404",
        "kanji": "東洋",
        "furigana": "とうよう",
        "meaning": "phương Đông",
        "example": "東洋の文化と西洋の文化を比べる",
        "unit": "Unit 4",
        "example_vi": "So sánh văn hóa phương Đông và văn hóa phương Tây"
    },
    {
        "id": "vocab_405",
        "kanji": "西洋",
        "furigana": "せいよう",
        "meaning": "phương Tây",
        "example": "東洋の文化と西洋の文化を比べる",
        "unit": "Unit 4",
        "example_vi": "So sánh văn hóa phương Đông và văn hóa phương Tây"
    },
    {
        "id": "vocab_406",
        "kanji": "国際",
        "furigana": "こくさい",
        "meaning": "quốc tế",
        "example": "日本企業の海外支社でのトラブルが国際問題に発展した",
        "unit": "Unit 4",
        "example_vi": "Rắc rối ở chi nhánh nước ngoài của công ty Nhật Bản đã phát triển thành vấn đề quốc tế"
    },
    {
        "id": "vocab_407",
        "kanji": "自然",
        "furigana": "しぜん",
        "meaning": "thiên nhiên, tự nhiên",
        "example": "山や海へ行って、自然の中で過ごす",
        "unit": "Unit 4",
        "example_vi": "Lên núi hoặc ra biển, dành thời gian giữa thiên nhiên"
    },
    {
        "id": "vocab_408",
        "kanji": "景色",
        "furigana": "けしき",
        "meaning": "phong cảnh, cảnh sắc",
        "example": "初めて日本の山に行った、素晴らしい景色だった",
        "unit": "Unit 4",
        "example_vi": "Lần đầu tiên tôi lên núi ở Nhật Bản, phong cảnh thật tuyệt vời"
    },
    {
        "id": "vocab_409",
        "kanji": "宗教",
        "furigana": "しゅうきょう",
        "meaning": "tôn giáo",
        "example": "世界には色々な宗教がある",
        "unit": "Unit 4",
        "example_vi": "Trên thế giới có nhiều tôn giáo khác nhau"
    },
    {
        "id": "vocab_410",
        "kanji": "愛",
        "furigana": "あい",
        "meaning": "tình yêu, tình thương",
        "example": "私は家族を愛している",
        "unit": "Unit 4",
        "example_vi": "Tôi yêu gia đình mình"
    },
    {
        "id": "vocab_411",
        "kanji": "届く",
        "furigana": "とどく",
        "meaning": "được gửi tới, đến nơi, chạm tới",
        "example": "父から手紙が届いた",
        "unit": "Unit 5",
        "example_vi": "Thư từ bố đã được gửi tới"
    },
    {
        "id": "vocab_412",
        "kanji": "届ける",
        "furigana": "とどける",
        "meaning": "gửi tới, giao tới, trình báo",
        "example": "隣の家に旅行のお土産を届けた",
        "unit": "Unit 5",
        "example_vi": "Tôi đã mang quà lưu niệm chuyến du lịch sang đưa cho nhà hàng xóm"
    },
    {
        "id": "vocab_413",
        "kanji": "かく",
        "furigana": "かく",
        "meaning": "gãi, cào, đổ (mồ hôi)",
        "example": "頭を掻く",
        "unit": "Unit 5",
        "example_vi": "Gãi đầu"
    },
    {
        "id": "vocab_414",
        "kanji": "つかむ",
        "furigana": "つかむ",
        "meaning": "nắm lấy, tóm lấy, chộp lấy",
        "example": "電車で突然腕を掴まれて、びっくりした",
        "unit": "Unit 5",
        "example_vi": "Trên tàu điện bất ngờ bị túm lấy cánh tay nên tôi giật mình"
    },
    {
        "id": "vocab_415",
        "kanji": "握る",
        "furigana": "にぎる",
        "meaning": "nắm, cầm chặt, nắm giữ",
        "example": "子供は怖がって、母親の手を強く握った",
        "unit": "Unit 5",
        "example_vi": "Đứa trẻ sợ hãi nên nắm chặt tay mẹ"
    },
    {
        "id": "vocab_416",
        "kanji": "押さえる",
        "furigana": "おさえる",
        "meaning": "ấn giữ, ôm giữ, kìm nén",
        "example": "あの人はお腹を押さえて、座っている、腹痛だろうか",
        "unit": "Unit 5",
        "example_vi": "Người kia đang ngồi ôm bụng, không biết có phải bị đau bụng không"
    },
    {
        "id": "vocab_417",
        "kanji": "近づく",
        "furigana": "ちかづく",
        "meaning": "lại gần, đến gần, tiếp cận",
        "example": "目的地が近づいてきた",
        "unit": "Unit 5",
        "example_vi": "Điểm đến đã đến gần"
    },
    {
        "id": "vocab_418",
        "kanji": "近づける",
        "furigana": "ちかづける",
        "meaning": "đưa lại gần, cho sát vào",
        "example": "車を道の脇に近づける",
        "unit": "Unit 5",
        "example_vi": "Cho xe tấp sát vào lề đường"
    },
    {
        "id": "vocab_419",
        "kanji": "合う",
        "furigana": "あう",
        "meaning": "hợp, vừa, khớp với nhau",
        "example": "不図顔を上げると、先生と目が合ってしまった",
        "unit": "Unit 5",
        "example_vi": "Bất chợt ngẩng mặt lên thì lỡ chạm mắt với thầy/cô giáo"
    },
    {
        "id": "vocab_420",
        "kanji": "合わせる",
        "furigana": "あわせる",
        "meaning": "hợp lại, ghép lại, điều chỉnh cho khớp",
        "example": "皆で力を合わせて頑張りましょう",
        "unit": "Unit 5",
        "example_vi": "Mọi người hãy cùng hợp sức cố gắng nhé"
    },
    {
        "id": "vocab_421",
        "kanji": "当たる",
        "furigana": "あたる",
        "meaning": "trúng, đập vào, trúng thưởng",
        "example": "ボールが当たって、窓ガラスが割れた",
        "unit": "Unit 5",
        "example_vi": "Quả bóng đập trúng làm vỡ kính cửa sổ"
    },
    {
        "id": "vocab_422",
        "kanji": "当てる",
        "furigana": "あてる",
        "meaning": "đánh trúng, chạm vào, áp vào",
        "example": "相手選手のボールが早いので、ラケットに当てるのも大変だ",
        "unit": "Unit 5",
        "example_vi": "Bóng của đối thủ nhanh quá nên chỉ việc đánh trúng bằng vợt thôi cũng vất vả"
    },
    {
        "id": "vocab_423",
        "kanji": "比べる",
        "furigana": "くらべる",
        "meaning": "so sánh, đối chiếu",
        "example": "東京と大阪の面積を比べる",
        "unit": "Unit 5",
        "example_vi": "So sánh diện tích của Tokyo và Osaka"
    },
    {
        "id": "vocab_424",
        "kanji": "似合う",
        "furigana": "にあう",
        "meaning": "hợp với (trang phục, vẻ ngoài)",
        "example": "彼女は着物が良く似合う",
        "unit": "Unit 5",
        "example_vi": "Cô ấy mặc kimono rất hợp"
    },
    {
        "id": "vocab_425",
        "kanji": "似る",
        "furigana": "にる",
        "meaning": "giống, tương tự",
        "example": "彼女は母親に良く似ている",
        "unit": "Unit 5",
        "example_vi": "Cô ấy rất giống mẹ"
    },
    {
        "id": "vocab_426",
        "kanji": "似せる",
        "furigana": "にせる",
        "meaning": "bắt chước, làm cho giống",
        "example": "アイドルに髪型を似せる",
        "unit": "Unit 5",
        "example_vi": "Làm kiểu tóc giống thần tượng"
    },
    {
        "id": "vocab_427",
        "kanji": "分かれる",
        "furigana": "わかれる",
        "meaning": "chia ra, tách ra, phân chia",
        "example": "トイレは男性用と女性用に分かれている",
        "unit": "Unit 5",
        "example_vi": "Nhà vệ sinh được chia thành khu cho nam và khu cho nữ"
    },
    {
        "id": "vocab_428",
        "kanji": "分ける",
        "furigana": "わける",
        "meaning": "chia ra, phân chia, tách ra",
        "example": "財産を三人の子供に分ける",
        "unit": "Unit 5",
        "example_vi": "Chia tài sản cho ba người con"
    },
    {
        "id": "vocab_429",
        "kanji": "足す",
        "furigana": "たす",
        "meaning": "thêm vào, cộng vào",
        "example": "味が薄かったので、塩を足した",
        "unit": "Unit 5",
        "example_vi": "Vì vị hơi nhạt nên tôi đã cho thêm muối"
    },
    {
        "id": "vocab_430",
        "kanji": "引く",
        "furigana": "ひく",
        "meaning": "kéo, trừ đi, vẽ (đường)",
        "example": "このドアは押すのではなく、引いて開けるんです",
        "unit": "Unit 5",
        "example_vi": "Cánh cửa này không phải đẩy mà là kéo ra để mở đấy"
    },
    {
        "id": "vocab_431",
        "kanji": "増える",
        "furigana": "ふえる",
        "meaning": "tăng lên, gia tăng",
        "example": "貯金が増える",
        "unit": "Unit 5",
        "example_vi": "Tiền tiết kiệm tăng lên"
    },
    {
        "id": "vocab_432",
        "kanji": "増やす",
        "furigana": "ふやす",
        "meaning": "làm tăng lên, tăng thêm",
        "example": "貯金を増やす",
        "unit": "Unit 5",
        "example_vi": "Tăng tiền tiết kiệm lên"
    },
    {
        "id": "vocab_433",
        "kanji": "減る",
        "furigana": "へる",
        "meaning": "giảm đi, sụt giảm",
        "example": "貯金が減る",
        "unit": "Unit 5",
        "example_vi": "Tiền tiết kiệm giảm đi"
    },
    {
        "id": "vocab_434",
        "kanji": "減らす",
        "furigana": "へらす",
        "meaning": "làm giảm đi, cắt giảm",
        "example": "貯金を減らす",
        "unit": "Unit 5",
        "example_vi": "Cắt giảm tiền tiết kiệm"
    },
    {
        "id": "vocab_435",
        "kanji": "変わる",
        "furigana": "かわる",
        "meaning": "thay đổi, biến đổi",
        "example": "季節が変わる",
        "unit": "Unit 5",
        "example_vi": "Các mùa thay đổi"
    },
    {
        "id": "vocab_436",
        "kanji": "変える",
        "furigana": "かえる",
        "meaning": "làm thay đổi, đổi",
        "example": "髪型を変える",
        "unit": "Unit 5",
        "example_vi": "Thay đổi kiểu tóc"
    },
    {
        "id": "vocab_437",
        "kanji": "代わる／替わる／換わる",
        "furigana": "かわる",
        "meaning": "thay thế, đổi người/vật khác",
        "example": "四月に店長が変わった",
        "unit": "Unit 5",
        "example_vi": "Cửa hàng trưởng đã thay đổi vào tháng 4"
    },
    {
        "id": "vocab_438",
        "kanji": "代える／替える／換える",
        "furigana": "かえる",
        "meaning": "thay thế, đổi lấy",
        "example": "千円札を百円玉に変えてもらった",
        "unit": "Unit 5",
        "example_vi": "Tôi đã nhờ đổi tờ 1.000 yên sang tiền xu 100 yên"
    },
    {
        "id": "vocab_439",
        "kanji": "返る",
        "furigana": "かえる",
        "meaning": "trở về, được trả lại",
        "example": "友達に貸したお金が返ってきた",
        "unit": "Unit 5",
        "example_vi": "Số tiền cho bạn vay đã được trả lại"
    },
    {
        "id": "vocab_440",
        "kanji": "返す",
        "furigana": "かえす",
        "meaning": "trả lại, hoàn trả",
        "example": "この本は二週間以内に図書館に返さなければならない",
        "unit": "Unit 5",
        "example_vi": "Cuốn sách này phải trả lại cho thư viện trong vòng hai tuần"
    },
    {
        "id": "vocab_441",
        "kanji": "譲る",
        "furigana": "ゆずる",
        "meaning": "nhường, nhượng lại, chuyển nhượng",
        "example": "電車の中で、お年寄りに席を譲った",
        "unit": "Unit 5",
        "example_vi": "Trên tàu điện, tôi đã nhường ghế cho người lớn tuổi"
    },
    {
        "id": "vocab_442",
        "kanji": "助かる",
        "furigana": "たすかる",
        "meaning": "được cứu, thoát nạn, nhẹ gánh",
        "example": "飛行機が落ちたが、三人が助かった",
        "unit": "Unit 5",
        "example_vi": "Máy bay rơi nhưng ba người đã sống sót"
    },
    {
        "id": "vocab_443",
        "kanji": "助ける",
        "furigana": "たすける",
        "meaning": "cứu, giúp đỡ",
        "example": "川に落ちた子供を助けた",
        "unit": "Unit 5",
        "example_vi": "Tôi đã cứu đứa trẻ bị rơi xuống sông"
    },
    {
        "id": "vocab_444",
        "kanji": "いじめる",
        "furigana": "いじめる",
        "meaning": "bắt nạt, hành hạ",
        "example": "弟を苛める",
        "unit": "Unit 5",
        "example_vi": "Bắt nạt em trai"
    },
    {
        "id": "vocab_445",
        "kanji": "だます",
        "furigana": "だます",
        "meaning": "lừa dối, đánh lừa",
        "example": "彼は独身だと騙して、五人の女性と付き合っていた",
        "unit": "Unit 5",
        "example_vi": "Anh ta nói dối mình còn độc thân để hẹn hò với năm người phụ nữ"
    },
    {
        "id": "vocab_446",
        "kanji": "盗む",
        "furigana": "ぬすむ",
        "meaning": "ăn trộm, lấy cắp",
        "example": "留守中に泥棒に入られて、お金を盗まれてしまった",
        "unit": "Unit 5",
        "example_vi": "Trong lúc vắng nhà, kẻ trộm lẻn vào lấy mất tiền"
    },
    {
        "id": "vocab_447",
        "kanji": "刺さる",
        "furigana": "ささる",
        "meaning": "đâm vào, găm vào, mắc kẹt",
        "example": "指に棘が刺さって、痛い",
        "unit": "Unit 5",
        "example_vi": "Ngón tay bị gai đâm vào nên rất đau"
    },
    {
        "id": "vocab_448",
        "kanji": "刺す",
        "furigana": "さす",
        "meaning": "đâm, chích, đốt",
        "example": "指に棘を刺してしまった",
        "unit": "Unit 5",
        "example_vi": "Tôi lỡ để gai đâm vào ngón tay"
    },
    {
        "id": "vocab_449",
        "kanji": "殺す",
        "furigana": "ころす",
        "meaning": "giết, sát hại",
        "example": "ゴキブリをスリッパで叩いて、殺した",
        "unit": "Unit 5",
        "example_vi": "Tôi dùng dép đập chết con gián"
    },
    {
        "id": "vocab_450",
        "kanji": "隠れる",
        "furigana": "かくれる",
        "meaning": "trốn, ẩn náu, khuất",
        "example": "逃げた犯人は空き家に隠れていた",
        "unit": "Unit 5",
        "example_vi": "Tên tội phạm bỏ trốn đang ẩn náu trong căn nhà trống"
    },
    {
        "id": "vocab_451",
        "kanji": "隠す",
        "furigana": "かくす",
        "meaning": "giấu, che giấu",
        "example": "お金を引き出しの奥に隠した",
        "unit": "Unit 5",
        "example_vi": "Tôi đã giấu tiền ở sâu trong ngăn kéo"
    },
    {
        "id": "vocab_452",
        "kanji": "埋まる",
        "furigana": "うまる",
        "meaning": "bị chôn vùi, được lấp đầy",
        "example": "山が崩れて家が埋まってしまった",
        "unit": "Unit 5",
        "example_vi": "Núi lở khiến ngôi nhà bị chôn vùi"
    },
    {
        "id": "vocab_453",
        "kanji": "埋める",
        "furigana": "うめる",
        "meaning": "chôn, lấp đầy",
        "example": "穴を掘って、ごみを埋めた",
        "unit": "Unit 5",
        "example_vi": "Đào hố rồi chôn rác"
    },
    {
        "id": "vocab_454",
        "kanji": "囲む",
        "furigana": "かこむ",
        "meaning": "vây quanh, bao quanh, quây quần",
        "example": "テーブルを囲んで、座る",
        "unit": "Unit 5",
        "example_vi": "Ngồi quây quần quanh bàn"
    },
    {
        "id": "vocab_455",
        "kanji": "詰まる",
        "furigana": "つまる",
        "meaning": "đầy ứ, bị tắc nghẽn, kẹt",
        "example": "かばんにたくさん荷物が詰まっていて、重い",
        "unit": "Unit 5",
        "example_vi": "Trong túi nhét đầy đồ đạc nên rất nặng"
    },
    {
        "id": "vocab_456",
        "kanji": "詰める",
        "furigana": "つめる",
        "meaning": "nhồi nhét, đóng gói, rút ngắn",
        "example": "かばんに荷物を詰める",
        "unit": "Unit 5",
        "example_vi": "Xếp đồ đạc vào túi"
    },
    {
        "id": "vocab_457",
        "kanji": "開く",
        "furigana": "ひらく",
        "meaning": "mở ra, tổ chức, khai mạc",
        "example": "ドアが開く",
        "unit": "Unit 5",
        "example_vi": "Cửa mở ra"
    },
    {
        "id": "vocab_458",
        "kanji": "閉じる",
        "furigana": "とじる",
        "meaning": "đóng lại, khép lại",
        "example": "エレベーターのドアが閉じた",
        "unit": "Unit 5",
        "example_vi": "Cửa thang máy đã đóng lại"
    },
    {
        "id": "vocab_459",
        "kanji": "飛ぶ",
        "furigana": "とぶ",
        "meaning": "bay, nhảy, phóng đi",
        "example": "鳥が空を飛んでいる",
        "unit": "Unit 5",
        "example_vi": "Chim đang bay trên bầu trời"
    },
    {
        "id": "vocab_460",
        "kanji": "飛ばす",
        "furigana": "とばす",
        "meaning": "phóng đi, thả bay, làm bay",
        "example": "紙飛行機を飛ばす",
        "unit": "Unit 5",
        "example_vi": "Phóng máy bay giấy"
    },
    {
        "id": "vocab_461",
        "kanji": "振る",
        "furigana": "ふる",
        "meaning": "vẫy, lắc, từ chối (tình cảm)",
        "example": "手を振る",
        "unit": "Unit 5",
        "example_vi": "Vẫy tay"
    },
    {
        "id": "vocab_462",
        "kanji": "めくる",
        "furigana": "めくる",
        "meaning": "lật (trang/thẻ), vén lên, bóc ra",
        "example": "カードを捲る",
        "unit": "Unit 5",
        "example_vi": "Lật thẻ bài"
    },
    {
        "id": "vocab_463",
        "kanji": "見かける",
        "furigana": "みかける",
        "meaning": "bắt gặp, tình cờ nhìn thấy",
        "example": "街で偶然、昔の友達を見かけた",
        "unit": "Unit 5",
        "example_vi": "Tôi tình cờ bắt gặp người bạn cũ trên phố"
    },
    {
        "id": "vocab_464",
        "kanji": "確かめる",
        "furigana": "たしかめる",
        "meaning": "xác nhận, kiểm tra lại",
        "example": "ファックスが届いたかどうか、相手に電話して確かめた",
        "unit": "Unit 5",
        "example_vi": "Tôi gọi điện cho đối phương để xác nhận xem bản fax đã đến chưa"
    },
    {
        "id": "vocab_465",
        "kanji": "試す",
        "furigana": "ためす",
        "meaning": "thử, thử nghiệm",
        "example": "洋服が似合うかどうか、着て試してみた",
        "unit": "Unit 5",
        "example_vi": "Tôi mặc thử quần áo xem có hợp với mình không"
    },
    {
        "id": "vocab_466",
        "kanji": "繰り返す",
        "furigana": "くりかえす",
        "meaning": "lặp lại, làm lại",
        "example": "同じ失敗を繰り返してはいけません",
        "unit": "Unit 5",
        "example_vi": "Không được lặp lại cùng một sai lầm"
    },
    {
        "id": "vocab_467",
        "kanji": "訳す",
        "furigana": "やくす",
        "meaning": "dịch, biên dịch",
        "example": "英語を日本語に訳す",
        "unit": "Unit 5",
        "example_vi": "Dịch tiếng Anh sang tiếng Nhật"
    },
    {
        "id": "vocab_468",
        "kanji": "行う",
        "furigana": "おこなう",
        "meaning": "tiến hành, tổ chức, thực hiện",
        "example": "試験を行う",
        "unit": "Unit 5",
        "example_vi": "Tổ chức kỳ thi"
    },
    {
        "id": "vocab_469",
        "kanji": "間違う",
        "furigana": "まちがう",
        "meaning": "nhầm lẫn, sai, mắc lỗi",
        "example": "この計算は間違っている",
        "unit": "Unit 5",
        "example_vi": "Phép tính này bị sai rồi"
    },
    {
        "id": "vocab_470",
        "kanji": "間違える",
        "furigana": "まちがえる",
        "meaning": "làm nhầm, mắc lỗi",
        "example": "テストの答えを間違えた",
        "unit": "Unit 5",
        "example_vi": "Tôi đã làm sai đáp án bài kiểm tra"
    },
    {
        "id": "vocab_471",
        "kanji": "許す",
        "furigana": "ゆるす",
        "meaning": "tha thứ, cho phép",
        "example": "酷いことを言われて、喧嘩になったが、相手が謝ったので許してあげた",
        "unit": "Unit 5",
        "example_vi": "Bị nói những lời quá đáng nên đã cãi nhau, nhưng vì đối phương xin lỗi nên tôi đã tha thứ cho họ"
    },
    {
        "id": "vocab_472",
        "kanji": "慣れる",
        "furigana": "なれる",
        "meaning": "quen, làm quen với",
        "example": "日本へ来て半年経って、生活にも慣れた",
        "unit": "Unit 5",
        "example_vi": "Đến Nhật được nửa năm rồi, tôi cũng đã quen với cuộc sống nơi đây"
    },
    {
        "id": "vocab_473",
        "kanji": "慣らす",
        "furigana": "ならす",
        "meaning": "tập cho quen, làm quen",
        "example": "準備運動をして、体を慣らしてから、プールに入ったほうがいい",
        "unit": "Unit 5",
        "example_vi": "Nên khởi động làm nóng cơ thể cho quen rồi mới xuống bể bơi"
    },
    {
        "id": "vocab_474",
        "kanji": "立つ",
        "furigana": "たつ",
        "meaning": "đứng, đứng dậy, trôi qua (thời gian)",
        "example": "名前を呼ばれたら、立ってください",
        "unit": "Unit 5",
        "example_vi": "Khi được gọi tên, xin hãy đứng dậy"
    },
    {
        "id": "vocab_475",
        "kanji": "立てる",
        "furigana": "たてる",
        "meaning": "dựng lên, lập (kế hoạch), cất (tiếng)",
        "example": "屋根の上にアンテナを立てる",
        "unit": "Unit 5",
        "example_vi": "Lắp dựng ăng-ten trên mái nhà"
    },
    {
        "id": "vocab_476",
        "kanji": "建つ",
        "furigana": "たつ",
        "meaning": "được xây dựng, mọc lên (nhà cửa)",
        "example": "家の前に大きなマンションが建った",
        "unit": "Unit 5",
        "example_vi": "Một tòa chung cư lớn đã được xây trước nhà tôi"
    },
    {
        "id": "vocab_477",
        "kanji": "建てる",
        "furigana": "たてる",
        "meaning": "xây dựng, cất (nhà)",
        "example": "都心に家を建てるのは大変だ",
        "unit": "Unit 5",
        "example_vi": "Xây nhà ở trung tâm thành phố thật vất vả"
    },
    {
        "id": "vocab_478",
        "kanji": "育つ",
        "furigana": "そだつ",
        "meaning": "lớn lên, phát triển, sinh trưởng",
        "example": "雨が多い年は、米が良く育つ",
        "unit": "Unit 5",
        "example_vi": "Những năm mưa nhiều, lúa phát triển rất tốt"
    },
    {
        "id": "vocab_479",
        "kanji": "育てる",
        "furigana": "そだてる",
        "meaning": "nuôi dưỡng, giáo dục, trồng trọt",
        "example": "母は五人の子供を育てた",
        "unit": "Unit 5",
        "example_vi": "Mẹ tôi đã nuôi lớn năm người con"
    },
    {
        "id": "vocab_480",
        "kanji": "生える",
        "furigana": "はえる",
        "meaning": "mọc (cây/tóc/râu/răng)",
        "example": "髪が生える",
        "unit": "Unit 5",
        "example_vi": "Tóc mọc"
    },
    {
        "id": "vocab_481",
        "kanji": "生やす",
        "furigana": "はやす",
        "meaning": "nuôi, để mọc (râu, tóc)",
        "example": "髭を生やす",
        "unit": "Unit 5",
        "example_vi": "Nuôi râu"
    },
    {
        "id": "vocab_482",
        "kanji": "汚れる",
        "furigana": "よごれる",
        "meaning": "bị bẩn, bị ô nhiễm",
        "example": "空気の汚れた所には住みたくない",
        "unit": "Unit 5",
        "example_vi": "Tôi không muốn sống ở nơi có không khí bị ô nhiễm"
    },
    {
        "id": "vocab_483",
        "kanji": "汚す",
        "furigana": "よごす",
        "meaning": "làm bẩn, gây ô nhiễm",
        "example": "泥遊びをして、服を汚した",
        "unit": "Unit 5",
        "example_vi": "Chơi bùn nên đã làm bẩn quần áo"
    },
    {
        "id": "vocab_484",
        "kanji": "壊れる",
        "furigana": "こわれる",
        "meaning": "bị hỏng, bị vỡ, sụp đổ",
        "example": "家が壊れる",
        "unit": "Unit 5",
        "example_vi": "Ngôi nhà bị sập"
    },
    {
        "id": "vocab_485",
        "kanji": "壊す",
        "furigana": "こわす",
        "meaning": "làm hỏng, phá hủy, đập vỡ",
        "example": "家を壊す",
        "unit": "Unit 5",
        "example_vi": "Phá hủy ngôi nhà"
    },
    {
        "id": "vocab_486",
        "kanji": "割れる",
        "furigana": "われる",
        "meaning": "bị vỡ, nứt, tách ra",
        "example": "ガラスが割れる",
        "unit": "Unit 5",
        "example_vi": "Kính bị vỡ"
    },
    {
        "id": "vocab_487",
        "kanji": "割る",
        "furigana": "わる",
        "meaning": "làm vỡ, đập vỡ, chia ra",
        "example": "ガラスを割る",
        "unit": "Unit 5",
        "example_vi": "Làm vỡ kính"
    },
    {
        "id": "vocab_488",
        "kanji": "折れる",
        "furigana": "おれる",
        "meaning": "bị gãy, gập lại",
        "example": "強い風で枝が折れた",
        "unit": "Unit 5",
        "example_vi": "Cành cây bị gãy do gió mạnh"
    },
    {
        "id": "vocab_489",
        "kanji": "折る",
        "furigana": "おる",
        "meaning": "bẻ gãy, gấp lại",
        "example": "スキーをして、足の骨を折った",
        "unit": "Unit 5",
        "example_vi": "Tôi đi trượt tuyết và bị gãy xương chân"
    },
    {
        "id": "vocab_490",
        "kanji": "破れる",
        "furigana": "やぶれる",
        "meaning": "bị rách, bị vỡ, tan vỡ",
        "example": "紙が破れる",
        "unit": "Unit 5",
        "example_vi": "Giấy bị rách"
    },
    {
        "id": "vocab_491",
        "kanji": "破る",
        "furigana": "やぶる",
        "meaning": "xé rách, phá vỡ (lời hứa, kỷ lục)",
        "example": "紙を破る",
        "unit": "Unit 5",
        "example_vi": "Xé giấy"
    },
    {
        "id": "vocab_492",
        "kanji": "曲がる",
        "furigana": "まがる",
        "meaning": "cong, rẽ, quanh co",
        "example": "曲がった道",
        "unit": "Unit 5",
        "example_vi": "Con đường quanh co"
    },
    {
        "id": "vocab_493",
        "kanji": "曲げる",
        "furigana": "まげる",
        "meaning": "uốn cong, bẻ cong",
        "example": "針金を曲げる",
        "unit": "Unit 5",
        "example_vi": "Uốn cong dây thép"
    },
    {
        "id": "vocab_494",
        "kanji": "外れる",
        "furigana": "はずれる",
        "meaning": "tuột ra, bật ra, trật",
        "example": "ボタンが外れる",
        "unit": "Unit 5",
        "example_vi": "Cúc áo bị tuột ra"
    },
    {
        "id": "vocab_495",
        "kanji": "外す",
        "furigana": "はずす",
        "meaning": "tháo ra, gỡ ra, rời khỏi",
        "example": "メガネを外す",
        "unit": "Unit 5",
        "example_vi": "Tháo kính ra"
    },
    {
        "id": "vocab_496",
        "kanji": "揺れる",
        "furigana": "ゆれる",
        "meaning": "rung lắc, đung đưa, dao động",
        "example": "風で木の葉が揺れている",
        "unit": "Unit 5",
        "example_vi": "Lá cây đang đung đưa trong gió"
    },
    {
        "id": "vocab_497",
        "kanji": "揺らす",
        "furigana": "ゆらす",
        "meaning": "làm rung, lắc, đẩy đung đưa",
        "example": "子供の乗ったブランコを揺らして遊ばせた",
        "unit": "Unit 5",
        "example_vi": "Tôi đẩy xích đu cho đứa trẻ ngồi chơi"
    },
    {
        "id": "vocab_498",
        "kanji": "流れる",
        "furigana": "ながれる",
        "meaning": "chảy, trôi theo dòng, trôi qua",
        "example": "町の中心を大きな川が流れている",
        "unit": "Unit 5",
        "example_vi": "Một con sông lớn chảy qua trung tâm thị trấn"
    },
    {
        "id": "vocab_499",
        "kanji": "流す",
        "furigana": "ながす",
        "meaning": "xả, cho chảy, thả trôi",
        "example": "汚れた水を川に流してはいけない",
        "unit": "Unit 5",
        "example_vi": "Không được xả nước bẩn ra sông"
    },
    {
        "id": "vocab_500",
        "kanji": "濡れる",
        "furigana": "ぬれる",
        "meaning": "bị ướt",
        "example": "雨に濡れて風邪を引いた",
        "unit": "Unit 5",
        "example_vi": "Bị ướt mưa nên tôi đã bị cảm lạnh"
    },
    {
        "id": "vocab_501",
        "kanji": "濡らす",
        "furigana": "ぬらす",
        "meaning": "làm ướt",
        "example": "水を零して、服を濡らしてしまった",
        "unit": "Unit 5",
        "example_vi": "Tôi lỡ làm đổ nước nên làm ướt quần áo"
    },
    {
        "id": "vocab_502",
        "kanji": "迷う",
        "furigana": "まよう",
        "meaning": "lạc đường, do dự, phân vân",
        "example": "道に迷う",
        "unit": "Unit 5",
        "example_vi": "Bị lạc đường"
    },
    {
        "id": "vocab_503",
        "kanji": "悩む",
        "furigana": "なやむ",
        "meaning": "phiền muộn, băn khoăn, trăn trở",
        "example": "就職するか、進学するか、悩んでいる",
        "unit": "Unit 5",
        "example_vi": "Tôi đang băn khoăn không biết nên đi làm hay học tiếp"
    },
    {
        "id": "vocab_504",
        "kanji": "慌てる",
        "furigana": "あわてる",
        "meaning": "hoảng hốt, cuống cuồng, vội vàng",
        "example": "学校に遅れそうになって、慌てて家を出た",
        "unit": "Unit 5",
        "example_vi": "Sắp muộn học nên tôi vội vã rời khỏi nhà"
    },
    {
        "id": "vocab_505",
        "kanji": "覚める",
        "furigana": "さめる",
        "meaning": "tỉnh giấc, tỉnh táo, nguôi đi",
        "example": "昨夜は暑くて、夜中に何度も目が覚めた",
        "unit": "Unit 5",
        "example_vi": "Đêm qua trời nóng nên giữa đêm tôi tỉnh giấc mấy lần"
    },
    {
        "id": "vocab_506",
        "kanji": "覚ます",
        "furigana": "さます",
        "meaning": "đánh thức, làm tỉnh giấc",
        "example": "目を覚ますと、もう十時だった",
        "unit": "Unit 5",
        "example_vi": "Khi tôi tỉnh giấc thì đã mười giờ rồi"
    },
    {
        "id": "vocab_507",
        "kanji": "眠る",
        "furigana": "ねむる",
        "meaning": "ngủ, thiếp đi",
        "example": "入試の前の日、緊張して良く眠れなかった",
        "unit": "Unit 5",
        "example_vi": "Đêm trước ngày thi tuyển sinh, vì căng thẳng nên tôi không ngủ ngon được"
    },
    {
        "id": "vocab_508",
        "kanji": "祈る",
        "furigana": "いのる",
        "meaning": "cầu nguyện, cầu chúc",
        "example": "家族の健康を神に祈った",
        "unit": "Unit 5",
        "example_vi": "Tôi đã cầu nguyện thần linh cho gia đình được khỏe mạnh"
    },
    {
        "id": "vocab_509",
        "kanji": "祝う",
        "furigana": "いわう",
        "meaning": "chúc mừng, ăn mừng, kỷ niệm",
        "example": "新年を祝って、乾杯した",
        "unit": "Unit 5",
        "example_vi": "Chúng tôi nâng ly chúc mừng năm mới"
    },
    {
        "id": "vocab_510",
        "kanji": "感じる",
        "furigana": "かんじる",
        "meaning": "cảm thấy, cảm nhận",
        "example": "寒さを感じる",
        "unit": "Unit 5",
        "example_vi": "Cảm thấy cái lạnh"
    },
    {
        "id": "vocab_511",
        "kanji": "クラスメート",
        "furigana": "クラスメート",
        "meaning": "bạn cùng lớp",
        "example": "",
        "unit": "Unit 6"
    },
    {
        "id": "vocab_512",
        "kanji": "グループ",
        "furigana": "グループ",
        "meaning": "nhóm",
        "example": "",
        "unit": "Unit 6"
    },
    {
        "id": "vocab_513",
        "kanji": "チーム",
        "furigana": "チーム",
        "meaning": "đội, nhóm",
        "example": "",
        "unit": "Unit 6"
    },
    {
        "id": "vocab_514",
        "kanji": "プロフェッショナル／プロ",
        "furigana": "プロフェッショナル／プロ",
        "meaning": "chuyên nghiệp, người chuyên nghiệp",
        "example": "",
        "unit": "Unit 6"
    },
    {
        "id": "vocab_515",
        "kanji": "アマチュア",
        "furigana": "アマチュア",
        "meaning": "nghiệp dư, người không chuyên",
        "example": "",
        "unit": "Unit 6"
    },
    {
        "id": "vocab_516",
        "kanji": "トレーニング",
        "furigana": "トレーニング",
        "meaning": "luyện tập, rèn luyện, đào tạo",
        "example": "",
        "unit": "Unit 6"
    },
    {
        "id": "vocab_517",
        "kanji": "マッサージ",
        "furigana": "マッサージ",
        "meaning": "xoa bóp, mát-xa",
        "example": "",
        "unit": "Unit 6"
    },
    {
        "id": "vocab_518",
        "kanji": "アドバイス",
        "furigana": "アドバイス",
        "meaning": "lời khuyên",
        "example": "",
        "unit": "Unit 6"
    },
    {
        "id": "vocab_519",
        "kanji": "アイデア／アイディア",
        "furigana": "アイデア／アイディア",
        "meaning": "ý tưởng, sáng kiến",
        "example": "",
        "unit": "Unit 6"
    },
    {
        "id": "vocab_520",
        "kanji": "トップ",
        "furigana": "トップ",
        "meaning": "hàng đầu, vị trí đứng đầu, đỉnh",
        "example": "",
        "unit": "Unit 6"
    },
    {
        "id": "vocab_521",
        "kanji": "スピード",
        "furigana": "スピード",
        "meaning": "tốc độ",
        "example": "",
        "unit": "Unit 6"
    },
    {
        "id": "vocab_522",
        "kanji": "ラッシュ",
        "furigana": "ラッシュ",
        "meaning": "giờ cao điểm, cảnh đông đúc",
        "example": "",
        "unit": "Unit 6"
    },
    {
        "id": "vocab_523",
        "kanji": "バイク",
        "furigana": "バイク",
        "meaning": "xe máy, mô tô",
        "example": "",
        "unit": "Unit 6"
    },
    {
        "id": "vocab_524",
        "kanji": "ヘルメット",
        "furigana": "ヘルメット",
        "meaning": "mũ bảo hiểm",
        "example": "",
        "unit": "Unit 6"
    },
    {
        "id": "vocab_525",
        "kanji": "コンタクトレンズ／コンタクト",
        "furigana": "コンタクトレンズ／コンタクト",
        "meaning": "kính áp tròng",
        "example": "",
        "unit": "Unit 6"
    },
    {
        "id": "vocab_526",
        "kanji": "ガラス",
        "furigana": "ガラス",
        "meaning": "thủy tinh, kính",
        "example": "",
        "unit": "Unit 6"
    },
    {
        "id": "vocab_527",
        "kanji": "プラスチック",
        "furigana": "プラスチック",
        "meaning": "nhựa, chất dẻo",
        "example": "",
        "unit": "Unit 6"
    },
    {
        "id": "vocab_528",
        "kanji": "ベランダ",
        "furigana": "ベランダ",
        "meaning": "ban công",
        "example": "",
        "unit": "Unit 6"
    },
    {
        "id": "vocab_529",
        "kanji": "ペット",
        "furigana": "ペット",
        "meaning": "thú cưng",
        "example": "",
        "unit": "Unit 6"
    },
    {
        "id": "vocab_530",
        "kanji": "ベンチ",
        "furigana": "ベンチ",
        "meaning": "ghế dài, ghế băng",
        "example": "",
        "unit": "Unit 6"
    },
    {
        "id": "vocab_531",
        "kanji": "デザイン",
        "furigana": "デザイン",
        "meaning": "thiết kế",
        "example": "",
        "unit": "Unit 6"
    },
    {
        "id": "vocab_532",
        "kanji": "バーゲンセール",
        "furigana": "バーゲンセール",
        "meaning": "đợt giảm giá, bán hạ giá",
        "example": "",
        "unit": "Unit 6"
    },
    {
        "id": "vocab_533",
        "kanji": "パート",
        "furigana": "パート",
        "meaning": "làm thêm theo giờ, phần",
        "example": "",
        "unit": "Unit 6"
    },
    {
        "id": "vocab_534",
        "kanji": "コンビニエンスストア／コンビニ",
        "furigana": "コンビニエンスストア／コンビニ",
        "meaning": "cửa hàng tiện lợi",
        "example": "",
        "unit": "Unit 6"
    },
    {
        "id": "vocab_535",
        "kanji": "レジ",
        "furigana": "レジ",
        "meaning": "quầy thu ngân, máy tính tiền",
        "example": "",
        "unit": "Unit 6"
    },
    {
        "id": "vocab_536",
        "kanji": "レシート",
        "furigana": "レシート",
        "meaning": "hóa đơn, biên lai",
        "example": "",
        "unit": "Unit 6"
    },
    {
        "id": "vocab_537",
        "kanji": "インスタント",
        "furigana": "インスタント",
        "meaning": "ăn liền, tức thì",
        "example": "",
        "unit": "Unit 6"
    },
    {
        "id": "vocab_538",
        "kanji": "ファストフード",
        "furigana": "ファストフード",
        "meaning": "đồ ăn nhanh, thức ăn nhanh",
        "example": "",
        "unit": "Unit 6"
    },
    {
        "id": "vocab_539",
        "kanji": "フルーツ",
        "furigana": "フルーツ",
        "meaning": "trái cây",
        "example": "",
        "unit": "Unit 6"
    },
    {
        "id": "vocab_540",
        "kanji": "デザート",
        "furigana": "デザート",
        "meaning": "món tráng miệng",
        "example": "",
        "unit": "Unit 6"
    },
    {
        "id": "vocab_541",
        "kanji": "インターネット",
        "furigana": "インターネット",
        "meaning": "Internet",
        "example": "",
        "unit": "Unit 6"
    },
    {
        "id": "vocab_542",
        "kanji": "チャイム",
        "furigana": "チャイム",
        "meaning": "chuông báo, chuông cửa",
        "example": "",
        "unit": "Unit 6"
    },
    {
        "id": "vocab_543",
        "kanji": "アナウンス",
        "furigana": "アナウンス",
        "meaning": "thông báo (qua loa)",
        "example": "",
        "unit": "Unit 6"
    },
    {
        "id": "vocab_544",
        "kanji": "メッセージ",
        "furigana": "メッセージ",
        "meaning": "tin nhắn, thông điệp",
        "example": "",
        "unit": "Unit 6"
    },
    {
        "id": "vocab_545",
        "kanji": "パンフレット",
        "furigana": "パンフレット",
        "meaning": "tờ rơi, sách giới thiệu",
        "example": "",
        "unit": "Unit 6"
    },
    {
        "id": "vocab_546",
        "kanji": "カード",
        "furigana": "カード",
        "meaning": "thẻ",
        "example": "",
        "unit": "Unit 6"
    },
    {
        "id": "vocab_547",
        "kanji": "インタビュー",
        "furigana": "インタビュー",
        "meaning": "phỏng vấn",
        "example": "",
        "unit": "Unit 6"
    },
    {
        "id": "vocab_548",
        "kanji": "アンケート",
        "furigana": "アンケート",
        "meaning": "bảng khảo sát, phiếu thăm dò",
        "example": "",
        "unit": "Unit 6"
    },
    {
        "id": "vocab_549",
        "kanji": "データ",
        "furigana": "データ",
        "meaning": "dữ liệu",
        "example": "",
        "unit": "Unit 6"
    },
    {
        "id": "vocab_550",
        "kanji": "パーセント",
        "furigana": "パーセント",
        "meaning": "phần trăm",
        "example": "",
        "unit": "Unit 6"
    },
    {
        "id": "vocab_551",
        "kanji": "濃い",
        "furigana": "こい",
        "meaning": "đậm, đặc, rậm",
        "example": "色が濃い",
        "unit": "Unit 7",
        "example_vi": "Màu đậm"
    },
    {
        "id": "vocab_552",
        "kanji": "薄い",
        "furigana": "うすい",
        "meaning": "mỏng, nhạt, loãng",
        "example": "薄い本",
        "unit": "Unit 7",
        "example_vi": "Cuốn sách mỏng"
    },
    {
        "id": "vocab_553",
        "kanji": "酸っぱい",
        "furigana": "すっぱい",
        "meaning": "chua",
        "example": "レモンは酸っぱい",
        "unit": "Unit 7",
        "example_vi": "Chanh có vị chua"
    },
    {
        "id": "vocab_554",
        "kanji": "臭い",
        "furigana": "くさい",
        "meaning": "hôi, có mùi khó chịu",
        "example": "納豆は臭いから、嫌いだという日本人も多い",
        "unit": "Unit 7",
        "example_vi": "Nhiều người Nhật cũng nói rằng họ ghét natto vì nó nặng mùi"
    },
    {
        "id": "vocab_555",
        "kanji": "おかしい",
        "furigana": "おかしい",
        "meaning": "buồn cười, kỳ lạ, vô lý",
        "example": "山本君は授業中にいつもおかしいことを言って、皆を笑わせる",
        "unit": "Unit 7",
        "example_vi": "Yamamoto trong giờ học lúc nào cũng nói những chuyện buồn cười làm mọi người bật cười"
    },
    {
        "id": "vocab_556",
        "kanji": "かっこいい",
        "furigana": "かっこいい",
        "meaning": "ngầu, bảnh bao, đẹp trai",
        "example": "あの先輩はかっこいいので、人気がある",
        "unit": "Unit 7",
        "example_vi": "Tiền bối kia rất ngầu nên được nhiều người yêu thích"
    },
    {
        "id": "vocab_557",
        "kanji": "うまい",
        "furigana": "うまい",
        "meaning": "ngon, khéo léo, giỏi",
        "example": "母は料理がうまい",
        "unit": "Unit 7",
        "example_vi": "Mẹ tôi nấu ăn rất ngon"
    },
    {
        "id": "vocab_558",
        "kanji": "親しい",
        "furigana": "したしい",
        "meaning": "thân thiết, gần gũi",
        "example": "私は田中さんと親しい",
        "unit": "Unit 7",
        "example_vi": "Tôi thân thiết với anh Tanaka"
    },
    {
        "id": "vocab_559",
        "kanji": "詳しい",
        "furigana": "くわしい",
        "meaning": "chi tiết, rành rọt, am hiểu",
        "example": "この地図はとても詳しい",
        "unit": "Unit 7",
        "example_vi": "Tấm bản đồ này rất chi tiết"
    },
    {
        "id": "vocab_560",
        "kanji": "細かい",
        "furigana": "こまかい",
        "meaning": "nhỏ, tỉ mỉ, lẻ (tiền)",
        "example": "新聞の字は細かくて、お年寄りには読みづらい",
        "unit": "Unit 7",
        "example_vi": "Chữ trên báo nhỏ nên người lớn tuổi khó đọc"
    },
    {
        "id": "vocab_561",
        "kanji": "浅い",
        "furigana": "あさい",
        "meaning": "nông, cạn, hời hợt",
        "example": "この川は浅いので、子供が泳いでも危なくない",
        "unit": "Unit 7",
        "example_vi": "Con sông này nông nên trẻ con bơi cũng không nguy hiểm"
    },
    {
        "id": "vocab_562",
        "kanji": "固い／硬い",
        "furigana": "かたい",
        "meaning": "cứng, chắc chắn, cứng nhắc",
        "example": "このパンはとても固い",
        "unit": "Unit 7",
        "example_vi": "Chiếc bánh mì này rất cứng"
    },
    {
        "id": "vocab_563",
        "kanji": "ぬるい",
        "furigana": "ぬるい",
        "meaning": "âm ấm, nguội (nước/đồ uống)",
        "example": "温いコーヒーは美味しくない",
        "unit": "Unit 7",
        "example_vi": "Cà phê nguội không ngon"
    },
    {
        "id": "vocab_564",
        "kanji": "まぶしい",
        "furigana": "まぶしい",
        "meaning": "chói lòa, chói mắt",
        "example": "カーテンを開けたら、太陽が眩しかった",
        "unit": "Unit 7",
        "example_vi": "Khi kéo rèm ra, ánh mặt trời thật chói chang"
    },
    {
        "id": "vocab_565",
        "kanji": "蒸し暑い",
        "furigana": "むしあつい",
        "meaning": "oi bức, nóng ẩm",
        "example": "日本の夏は蒸し暑い",
        "unit": "Unit 7",
        "example_vi": "Mùa hè ở Nhật Bản rất oi bức"
    },
    {
        "id": "vocab_566",
        "kanji": "清潔な",
        "furigana": "せいけつな",
        "meaning": "sạch sẽ, vệ sinh",
        "example": "清潔な服を身につける",
        "unit": "Unit 7",
        "example_vi": "Mặc quần áo sạch sẽ"
    },
    {
        "id": "vocab_567",
        "kanji": "新鮮な",
        "furigana": "しんせんな",
        "meaning": "tươi mới, tươi sống",
        "example": "新鮮な魚は美味しい",
        "unit": "Unit 7",
        "example_vi": "Cá tươi thì rất ngon"
    },
    {
        "id": "vocab_568",
        "kanji": "豊かな",
        "furigana": "ゆたかな",
        "meaning": "phong phú, dồi dào, giàu có",
        "example": "豊かな資源",
        "unit": "Unit 7",
        "example_vi": "Tài nguyên phong phú"
    },
    {
        "id": "vocab_569",
        "kanji": "立派な",
        "furigana": "りっぱな",
        "meaning": "xuất sắc, đáng kính, lộng lẫy",
        "example": "立派な人",
        "unit": "Unit 7",
        "example_vi": "Người đáng kính"
    },
    {
        "id": "vocab_570",
        "kanji": "正確な",
        "furigana": "せいかくな",
        "meaning": "chính xác, đúng đắn",
        "example": "正確な数は分からないが、この観客は五千人ぐらいだろう",
        "unit": "Unit 7",
        "example_vi": "Không rõ con số chính xác nhưng lượng khán giả này chắc khoảng năm nghìn người"
    },
    {
        "id": "vocab_571",
        "kanji": "確かな",
        "furigana": "たしかな",
        "meaning": "chắc chắn, đáng tin cậy",
        "example": "新聞は確かな事実だけを伝えなければならない",
        "unit": "Unit 7",
        "example_vi": "Báo chí chỉ được phép đưa tin những sự thật xác thực"
    },
    {
        "id": "vocab_572",
        "kanji": "重要な",
        "furigana": "じゅうような",
        "meaning": "quan trọng, trọng yếu",
        "example": "今日は午後から重要な会議がある",
        "unit": "Unit 7",
        "example_vi": "Chiều nay có một cuộc họp quan trọng"
    },
    {
        "id": "vocab_573",
        "kanji": "必要な",
        "furigana": "ひつような",
        "meaning": "cần thiết",
        "example": "子供に必要なのは、親の温かい愛情だ",
        "unit": "Unit 7",
        "example_vi": "Điều cần thiết đối với trẻ em là tình yêu thương ấm áp của cha mẹ"
    },
    {
        "id": "vocab_574",
        "kanji": "もったいない",
        "furigana": "もったいない",
        "meaning": "lãng phí, đáng tiếc",
        "example": "流行遅れでも、まだ着られる服を捨てるのは勿体ない",
        "unit": "Unit 7",
        "example_vi": "Dù đã lỗi mốt nhưng vứt bỏ quần áo vẫn còn mặc được thì thật lãng phí"
    },
    {
        "id": "vocab_575",
        "kanji": "すごい",
        "furigana": "すごい",
        "meaning": "tuyệt vời, ghê gớm, khủng khiếp",
        "example": "昨日の台風はすごかった",
        "unit": "Unit 7",
        "example_vi": "Cơn bão hôm qua thật kinh khủng"
    },
    {
        "id": "vocab_576",
        "kanji": "ひどい",
        "furigana": "ひどい",
        "meaning": "tàn nhẫn, tồi tệ, quá đáng",
        "example": "一人を大勢で苛めるとは酷い",
        "unit": "Unit 7",
        "example_vi": "Nhiều người hùa vào bắt nạt một người thì thật quá đáng"
    },
    {
        "id": "vocab_577",
        "kanji": "激しい",
        "furigana": "はげしい",
        "meaning": "dữ dội, mãnh liệt, gay gắt",
        "example": "雨が激しい",
        "unit": "Unit 7",
        "example_vi": "Mưa rơi dữ dội"
    },
    {
        "id": "vocab_578",
        "kanji": "そっくりな",
        "furigana": "そっくりな",
        "meaning": "giống hệt, y như đúc",
        "example": "兄は父に顔も声もそっくりだ",
        "unit": "Unit 7",
        "example_vi": "Anh trai tôi từ khuôn mặt đến giọng nói đều giống hệt bố"
    },
    {
        "id": "vocab_579",
        "kanji": "急な",
        "furigana": "きゅうな",
        "meaning": "đột ngột, khẩn cấp, dốc đứng",
        "example": "急に歯が痛みだした",
        "unit": "Unit 7",
        "example_vi": "Răng đột nhiên đau nhức"
    },
    {
        "id": "vocab_580",
        "kanji": "適当な",
        "furigana": "てきとうな",
        "meaning": "phù hợp, thích hợp, qua loa",
        "example": "家庭教師を探しているが、適当な人が中々いない",
        "unit": "Unit 7",
        "example_vi": "Tôi đang tìm gia sư nhưng mãi không có người phù hợp"
    },
    {
        "id": "vocab_581",
        "kanji": "特別な",
        "furigana": "とくべつな",
        "meaning": "đặc biệt",
        "example": "彼女には音楽家としての特別な才能がある",
        "unit": "Unit 7",
        "example_vi": "Cô ấy có tài năng đặc biệt với tư cách là một nhạc sĩ"
    },
    {
        "id": "vocab_582",
        "kanji": "完全な",
        "furigana": "かんぜんな",
        "meaning": "hoàn hảo, hoàn chỉnh, hoàn toàn",
        "example": "土の中から古代の器が完全な形で出てきた",
        "unit": "Unit 7",
        "example_vi": "Từ dưới lòng đất, một chiếc bình cổ đã lộ ra trong trạng thái nguyên vẹn"
    },
    {
        "id": "vocab_583",
        "kanji": "盛んな",
        "furigana": "さかんな",
        "meaning": "phát triển mạnh, thịnh hành, sôi nổi",
        "example": "私の故郷は農業が盛んだ",
        "unit": "Unit 7",
        "example_vi": "Quê hương tôi có ngành nông nghiệp phát triển mạnh"
    },
    {
        "id": "vocab_584",
        "kanji": "様々な",
        "furigana": "さまざまな",
        "meaning": "đa dạng, đủ loại, nhiều loại",
        "example": "インタネットから様々な情報が得られる",
        "unit": "Unit 7",
        "example_vi": "Có thể thu thập được nhiều loại thông tin đa dạng từ Internet"
    },
    {
        "id": "vocab_585",
        "kanji": "可能な",
        "furigana": "かのうな",
        "meaning": "có thể, khả thi",
        "example": "科学が進歩して、今まで不可能だったことも可能になった",
        "unit": "Unit 7",
        "example_vi": "Nhờ khoa học tiến bộ, những điều trước đây bất khả thi nay đã trở nên khả thi"
    },
    {
        "id": "vocab_586",
        "kanji": "不可能な",
        "furigana": "ふかのうな",
        "meaning": "bất khả thi, không thể",
        "example": "不可能な計画なら、始めから立てないほうがいい",
        "unit": "Unit 7",
        "example_vi": "Nếu là một kế hoạch bất khả thi thì ngay từ đầu không nên lập ra"
    },
    {
        "id": "vocab_587",
        "kanji": "基本的な",
        "furigana": "きほんてきな",
        "meaning": "cơ bản, căn bản",
        "example": "パソコンの基本的な使い方はマニュアルに書いてある",
        "unit": "Unit 7",
        "example_vi": "Cách sử dụng máy tính cơ bản được ghi trong sách hướng dẫn"
    },
    {
        "id": "vocab_588",
        "kanji": "国際的な",
        "furigana": "こくさいてきな",
        "meaning": "mang tính quốc tế, quốc tế",
        "example": "東京で国際的なアニメフェスティバルが開かれた",
        "unit": "Unit 7",
        "example_vi": "Một lễ hội anime quốc tế đã được tổ chức tại Tokyo"
    },
    {
        "id": "vocab_589",
        "kanji": "ばらばらな",
        "furigana": "ばらばらな",
        "meaning": "rời rạc, tản mác, khác nhau",
        "example": "皆の意見がばらばらで、中々結論が出ない",
        "unit": "Unit 7",
        "example_vi": "Ý kiến của mọi người mỗi người một kiểu nên mãi không đi đến kết luận được"
    },
    {
        "id": "vocab_590",
        "kanji": "ぼろぼろな",
        "furigana": "ぼろぼろな",
        "meaning": "rách nát, tả tơi, tơi tả",
        "example": "ぼろぼろな服",
        "unit": "Unit 7",
        "example_vi": "Quần áo rách nát"
    },
    {
        "id": "vocab_591",
        "kanji": "非常に",
        "furigana": "ひじょうに",
        "meaning": "cực kỳ, vô cùng, rất",
        "example": "これは非常に高価な物ですので、気をつけて運んでください",
        "unit": "Unit 8",
        "example_vi": "Đây là món đồ vô cùng đắt tiền nên xin hãy cẩn thận khi vận chuyển"
    },
    {
        "id": "vocab_592",
        "kanji": "大変（に）",
        "furigana": "たいへん（に）",
        "meaning": "vô cùng, rất, vất vả",
        "example": "朝夕は電車が大変込むので、疲れる",
        "unit": "Unit 8",
        "example_vi": "Sáng và tối tàu điện rất đông đúc nên thật mệt mỏi"
    },
    {
        "id": "vocab_593",
        "kanji": "ほとんど",
        "furigana": "ほとんど",
        "meaning": "hầu hết, gần như",
        "example": "準備は殆どできた",
        "unit": "Unit 8",
        "example_vi": "Việc chuẩn bị hầu như đã xong rồi"
    },
    {
        "id": "vocab_594",
        "kanji": "大体",
        "furigana": "だいたい",
        "meaning": "đại khái, phần lớn, gần như",
        "example": "今日の試験は大体できた",
        "unit": "Unit 8",
        "example_vi": "Bài thi hôm nay tôi làm được phần lớn rồi"
    },
    {
        "id": "vocab_595",
        "kanji": "かなり",
        "furigana": "かなり",
        "meaning": "khá, tương đối",
        "example": "頭痛の薬を飲んだら、三十分ぐらいで可也良くなった",
        "unit": "Unit 8",
        "example_vi": "Sau khi uống thuốc đau đầu, khoảng 30 phút sau tôi đã đỡ hơn khá nhiều"
    },
    {
        "id": "vocab_596",
        "kanji": "ずいぶん",
        "furigana": "ずいぶん",
        "meaning": "rất, khá nhiều, đáng kể",
        "example": "暫く会わない間に、チンさんは随分日本語が上手になっていた",
        "unit": "Unit 8",
        "example_vi": "Trong thời gian không gặp, tiếng Nhật của chị Chin đã giỏi lên rất nhiều"
    },
    {
        "id": "vocab_597",
        "kanji": "けっこう",
        "furigana": "けっこう",
        "meaning": "khá, đủ rồi, ổn",
        "example": "日曜日なので、込んでいるかと思ったら、結構空いていた",
        "unit": "Unit 8",
        "example_vi": "Vì là Chủ nhật nên tôi tưởng sẽ đông đúc, nào ngờ lại khá vắng"
    },
    {
        "id": "vocab_598",
        "kanji": "大分",
        "furigana": "だいぶ／だいぶん",
        "meaning": "khá nhiều, đáng kể",
        "example": "病気は大分良くなった",
        "unit": "Unit 8",
        "example_vi": "Bệnh tình đã đỡ hơn rất nhiều rồi"
    },
    {
        "id": "vocab_599",
        "kanji": "もっと",
        "furigana": "もっと",
        "meaning": "hơn nữa, thêm nữa",
        "example": "リンゴよりイチゴのほうが好きだ、でもメロンはもっと好きだ",
        "unit": "Unit 8",
        "example_vi": "Tôi thích dâu tây hơn táo, nhưng dưa lưới thì tôi còn thích hơn nữa"
    },
    {
        "id": "vocab_600",
        "kanji": "しっかり",
        "furigana": "しっかり",
        "meaning": "chắc chắn, đàng hoàng, vững vàng",
        "example": "桜の花はもうすっかり散ってしまった",
        "unit": "Unit 8",
        "example_vi": "Hoa anh đào đã rụng hết hoàn toàn rồi"
    },
    {
        "id": "vocab_601",
        "kanji": "一杯",
        "furigana": "いっぱい",
        "meaning": "đầy, đầy ắp, rất nhiều",
        "example": "会場には子供たちが一杯いて、とても賑やかだった",
        "unit": "Unit 8",
        "example_vi": "Trong hội trường có rất đông trẻ em nên vô cùng náo nhiệt"
    },
    {
        "id": "vocab_602",
        "kanji": "ぎりぎり",
        "furigana": "ぎりぎり",
        "meaning": "sát nút, vừa kịp, vừa đủ",
        "example": "走れば、九時の電車にぎりぎり間に合うだろう",
        "unit": "Unit 8",
        "example_vi": "Nếu chạy thì chắc sẽ kịp sát nút chuyến tàu lúc 9 giờ"
    },
    {
        "id": "vocab_603",
        "kanji": "ぴったり（と）",
        "furigana": "ぴったり（と）",
        "meaning": "vừa khít, đúng chính xác, vừa vặn",
        "example": "七時ぴったりに目覚まし時計をセットした",
        "unit": "Unit 8",
        "example_vi": "Tôi đặt đồng hồ báo thức đúng 7 giờ"
    },
    {
        "id": "vocab_604",
        "kanji": "たいてい",
        "furigana": "たいてい",
        "meaning": "thường, thông thường, đại đa số",
        "example": "日曜日は大抵家にいます",
        "unit": "Unit 8",
        "example_vi": "Chủ nhật tôi thường ở nhà"
    },
    {
        "id": "vocab_605",
        "kanji": "同時に",
        "furigana": "どうじに",
        "meaning": "đồng thời, cùng lúc",
        "example": "二人は同時にゴールした",
        "unit": "Unit 8",
        "example_vi": "Hai người đã về đích cùng lúc"
    },
    {
        "id": "vocab_606",
        "kanji": "前もって",
        "furigana": "まえもって",
        "meaning": "trước, sẵn từ trước",
        "example": "もし欠席する場合は、前もってご連絡します",
        "unit": "Unit 8",
        "example_vi": "Nếu vắng mặt, tôi sẽ liên lạc trước"
    },
    {
        "id": "vocab_607",
        "kanji": "すぐ（に）",
        "furigana": "すぐ（に）",
        "meaning": "ngay lập tức, ngay",
        "example": "チャイムを鳴らすと、すぐにドアが開いた",
        "unit": "Unit 8",
        "example_vi": "Vừa bấm chuông thì cửa mở ra ngay lập tức"
    },
    {
        "id": "vocab_608",
        "kanji": "もうすぐ",
        "furigana": "もうすぐ",
        "meaning": "chẳng bao lâu nữa, sắp",
        "example": "日本へ来て、もうすぐ三年になる",
        "unit": "Unit 8",
        "example_vi": "Đến Nhật sắp được ba năm rồi"
    },
    {
        "id": "vocab_609",
        "kanji": "突然",
        "furigana": "とつぜん",
        "meaning": "đột nhiên, bất ngờ, thình lình",
        "example": "子供が突然飛び出してきたので、急ブレーキを掛けた",
        "unit": "Unit 8",
        "example_vi": "Vì có đứa trẻ đột ngột lao ra nên tôi đã phanh gấp"
    },
    {
        "id": "vocab_610",
        "kanji": "あっという間（に）",
        "furigana": "あっというま（に）",
        "meaning": "trong chớp mắt, thoáng cái",
        "example": "子供の成長は早い、あっという間に、もう小学生だ",
        "unit": "Unit 8",
        "example_vi": "Trẻ con lớn nhanh thật, thoáng cái đã lên tiểu học rồi"
    },
    {
        "id": "vocab_611",
        "kanji": "いつの間にか",
        "furigana": "いつのまにか",
        "meaning": "từ lúc nào không hay",
        "example": "いつの間にか、外は暗くなっていた",
        "unit": "Unit 8",
        "example_vi": "Bên ngoài trời đã tối từ lúc nào không hay"
    },
    {
        "id": "vocab_612",
        "kanji": "しばらく",
        "furigana": "しばらく",
        "meaning": "một lúc, một lát, một thời gian",
        "example": "ただ今窓口が込んでいますので、もう暫くお待ちください",
        "unit": "Unit 8",
        "example_vi": "Hiện tại quầy giao dịch đang đông nên xin vui lòng đợi thêm một lát"
    },
    {
        "id": "vocab_613",
        "kanji": "ずっと",
        "furigana": "ずっと",
        "meaning": "suốt, hơn hẳn, mãi",
        "example": "バスよりも地下鉄で行くほうがずっと速い",
        "unit": "Unit 8",
        "example_vi": "Đi bằng tàu điện ngầm nhanh hơn hẳn so với đi xe buýt"
    },
    {
        "id": "vocab_614",
        "kanji": "相変わらず",
        "furigana": "あいかわらず",
        "meaning": "vẫn như mọi khi, không thay đổi",
        "example": "あの女優は年を取った今も相変わらずきれいだ",
        "unit": "Unit 8",
        "example_vi": "Nữ diễn viên đó dù bây giờ đã có tuổi nhưng vẫn đẹp như ngày nào"
    },
    {
        "id": "vocab_615",
        "kanji": "次々に／と",
        "furigana": "つぎつぎに／と",
        "meaning": "lần lượt, liên tiếp",
        "example": "新しいタイプのインスタント食品が次々に発売されている",
        "unit": "Unit 8",
        "example_vi": "Các loại thực phẩm ăn liền kiểu mới đang được tung ra thị trường liên tiếp"
    },
    {
        "id": "vocab_616",
        "kanji": "どんどん",
        "furigana": "どんどん",
        "meaning": "nhanh chóng, liên tục, ầm ầm",
        "example": "今日は体調も良く、仕事がどんどん進んだ",
        "unit": "Unit 8",
        "example_vi": "Hôm nay sức khỏe tốt nên công việc tiến triển nhanh chóng"
    },
    {
        "id": "vocab_617",
        "kanji": "ますます",
        "furigana": "ますます",
        "meaning": "ngày càng, càng lúc càng",
        "example": "朝から降っていた雨は、午後になると益々強くなった",
        "unit": "Unit 8",
        "example_vi": "Cơn mưa rơi từ sáng đến chiều lại càng lúc càng nặng hạt hơn"
    },
    {
        "id": "vocab_618",
        "kanji": "やっと",
        "furigana": "やっと",
        "meaning": "cuối cùng cũng, mãi mới, suýt soát",
        "example": "三十分も待って、やっとバスが来た",
        "unit": "Unit 8",
        "example_vi": "Đợi tận 30 phút thì xe buýt mới tới"
    },
    {
        "id": "vocab_619",
        "kanji": "とうとう",
        "furigana": "とうとう",
        "meaning": "cuối cùng thì, rốt cuộc",
        "example": "長い間使っていた洗濯機が到頭壊れてしまった",
        "unit": "Unit 8",
        "example_vi": "Chiếc máy giặt dùng suốt bao lâu nay cuối cùng cũng bị hỏng mất rồi"
    },
    {
        "id": "vocab_620",
        "kanji": "ついに",
        "furigana": "ついに",
        "meaning": "cuối cùng, rốt cuộc",
        "example": "若い頃の夢を遂に実現することができた",
        "unit": "Unit 8",
        "example_vi": "Cuối cùng tôi cũng đã thực hiện được ước mơ thời trẻ của mình"
    },
    {
        "id": "vocab_621",
        "kanji": "もちろん",
        "furigana": "もちろん",
        "meaning": "tất nhiên, dĩ nhiên",
        "example": "マンションを買った、勿論、ローンでだ",
        "unit": "Unit 8",
        "example_vi": "Tôi đã mua căn hộ chung cư, tất nhiên là mua trả góp"
    },
    {
        "id": "vocab_622",
        "kanji": "やはり",
        "furigana": "やはり",
        "meaning": "quả nhiên, đúng như dự đoán, xét cho cùng",
        "example": "矢張りAチームが勝った、予想通りだった",
        "unit": "Unit 8",
        "example_vi": "Quả nhiên đội A đã thắng, đúng như dự đoán"
    },
    {
        "id": "vocab_623",
        "kanji": "きっと",
        "furigana": "きっと",
        "meaning": "chắc chắn, nhất định",
        "example": "田中さんはいつも遅刻するから、今日もきっと遅れてくるだろう",
        "unit": "Unit 8",
        "example_vi": "Anh Tanaka lúc nào cũng đi muộn nên chắc chắn hôm nay anh ấy cũng sẽ đến muộn thôi"
    },
    {
        "id": "vocab_624",
        "kanji": "ぜひ",
        "furigana": "ぜひ",
        "meaning": "nhất định, rất mong",
        "example": "若いときに、是非留学したいと思っている",
        "unit": "Unit 8",
        "example_vi": "Tôi nhất định muốn đi du học khi còn trẻ"
    },
    {
        "id": "vocab_625",
        "kanji": "なるべく",
        "furigana": "なるべく",
        "meaning": "càng... càng tốt, cố gắng hết mức",
        "example": "成るべく辞書を見ないで、この本を読んでみてください",
        "unit": "Unit 8",
        "example_vi": "Hãy cố gắng đọc cuốn sách này mà hạn chế tra từ điển hết mức có thể"
    },
    {
        "id": "vocab_626",
        "kanji": "案外",
        "furigana": "あんがい",
        "meaning": "không ngờ, ngoài dự đoán",
        "example": "今日は曇っているが、案外暖かい",
        "unit": "Unit 8",
        "example_vi": "Hôm nay trời nhiều mây nhưng lại ấm áp không ngờ"
    },
    {
        "id": "vocab_627",
        "kanji": "もしかすると／もしかしたら／もしかして",
        "furigana": "もしかすると／もしかしたら／もしかして",
        "meaning": "có lẽ, biết đâu, nhỡ đâu",
        "example": "体調が悪いので、もしかすると、明日休むかもしれません",
        "unit": "Unit 8",
        "example_vi": "Vì sức khỏe không tốt nên có lẽ ngày mai tôi sẽ xin nghỉ"
    },
    {
        "id": "vocab_628",
        "kanji": "まさか",
        "furigana": "まさか",
        "meaning": "chẳng lẽ nào, không thể nào",
        "example": "あの二人、離婚するそうだよ、真逆あんなに仲が良くかったのに",
        "unit": "Unit 8",
        "example_vi": "Nghe nói hai người đó sắp ly hôn đấy, thật không thể tin nổi, họ từng thân thiết thế cơ mà"
    },
    {
        "id": "vocab_629",
        "kanji": "うっかり",
        "furigana": "うっかり",
        "meaning": "lơ đễnh, sơ ý, vô tình",
        "example": "うっかりして、砂糖と塩を間違えて入れてしまった",
        "unit": "Unit 8",
        "example_vi": "Vì sơ ý nên tôi đã cho nhầm muối với đường"
    },
    {
        "id": "vocab_630",
        "kanji": "つい",
        "furigana": "つい",
        "meaning": "lỡ, vô tình, buột miệng",
        "example": "禁煙しようと思うのだが、食事の後などについ吸ってしまう",
        "unit": "Unit 8",
        "example_vi": "Tôi định cai thuốc nhưng sau bữa ăn cứ lỡ hút mất"
    },
    {
        "id": "vocab_631",
        "kanji": "思わず",
        "furigana": "おもわず",
        "meaning": "bất giác, vô thức, không kìm được",
        "example": "夜道で急に肩を叩かれ、思わずワーッと叫んでしまった",
        "unit": "Unit 8",
        "example_vi": "Đi đường tối bất ngờ bị vỗ vai, tôi bất giác hét toáng lên"
    },
    {
        "id": "vocab_632",
        "kanji": "ほっと",
        "furigana": "ほっと",
        "meaning": "nhẹ nhõm, thở phào",
        "example": "試験が終わってほっとした",
        "unit": "Unit 8",
        "example_vi": "Kỳ thi kết thúc nên tôi thấy nhẹ nhõm hẳn"
    },
    {
        "id": "vocab_633",
        "kanji": "いらいら",
        "furigana": "いらいら",
        "meaning": "bực bội, cáu kỉnh, sốt ruột",
        "example": "急いでいるのに、バスが中々来なくて、いらいらした",
        "unit": "Unit 8",
        "example_vi": "Đang vội mà xe buýt mãi không tới khiến tôi sốt ruột phát cáu"
    },
    {
        "id": "vocab_634",
        "kanji": "のんびり",
        "furigana": "のんびり",
        "meaning": "thư thả, thong dong, thảnh thơi",
        "example": "半年ほどとても忙しかった、温泉へでも行ってのんびりしたい",
        "unit": "Unit 8",
        "example_vi": "Khoảng nửa năm nay tôi bận rộn quá, muốn đi suối nước nóng thư giãn một chuyến"
    },
    {
        "id": "vocab_635",
        "kanji": "実は",
        "furigana": "じつは",
        "meaning": "thật ra, thực chất là",
        "example": "昨日言ったことは、実は嘘なんです",
        "unit": "Unit 8",
        "example_vi": "Chuyện tôi nói hôm qua thật ra là nói dối đấy"
    },
    {
        "id": "vocab_636",
        "kanji": "読書",
        "furigana": "どくしょ",
        "meaning": "đọc sách",
        "example": "趣味は読書だ",
        "unit": "Unit 9",
        "example_vi": "Sở thích của tôi là đọc sách"
    },
    {
        "id": "vocab_637",
        "kanji": "演奏",
        "furigana": "えんそう",
        "meaning": "biểu diễn (nhạc cụ), tấu nhạc",
        "example": "楽器を演奏する",
        "unit": "Unit 9",
        "example_vi": "Chơi nhạc cụ"
    },
    {
        "id": "vocab_638",
        "kanji": "芸術",
        "furigana": "げいじゅつ",
        "meaning": "nghệ thuật",
        "example": "美術、音楽、文学、演劇などは、みな、芸術の一種であると言える",
        "unit": "Unit 9",
        "example_vi": "Mỹ thuật, âm nhạc, văn học, sân khấu... đều có thể xem là một loại hình nghệ thuật"
    },
    {
        "id": "vocab_639",
        "kanji": "検査",
        "furigana": "けんさ",
        "meaning": "kiểm tra, xét nghiệm, thanh tra",
        "example": "胃の検査",
        "unit": "Unit 9",
        "example_vi": "Kiểm tra dạ dày"
    },
    {
        "id": "vocab_640",
        "kanji": "血液",
        "furigana": "けつえき",
        "meaning": "máu, huyết dịch",
        "example": "体の中を血液が流れている",
        "unit": "Unit 9",
        "example_vi": "Máu đang chảy trong cơ thể"
    },
    {
        "id": "vocab_641",
        "kanji": "治療",
        "furigana": "ちりょう",
        "meaning": "điều trị, chữa trị",
        "example": "病気を治療した",
        "unit": "Unit 9",
        "example_vi": "Đã điều trị bệnh"
    },
    {
        "id": "vocab_642",
        "kanji": "症状",
        "furigana": "しょうじょう",
        "meaning": "triệu chứng",
        "example": "風邪の症状は熱、咳、鼻水などだ",
        "unit": "Unit 9",
        "example_vi": "Triệu chứng của cảm lạnh là sốt, ho, sổ mũi..."
    },
    {
        "id": "vocab_643",
        "kanji": "予防",
        "furigana": "よぼう",
        "meaning": "phòng ngừa, phòng bệnh",
        "example": "風邪の予防",
        "unit": "Unit 9",
        "example_vi": "Phòng chống cảm lạnh"
    },
    {
        "id": "vocab_644",
        "kanji": "栄養",
        "furigana": "えいよう",
        "meaning": "dinh dưỡng",
        "example": "栄養の、ある食べ物",
        "unit": "Unit 9",
        "example_vi": "Thức ăn giàu dinh dưỡng"
    },
    {
        "id": "vocab_645",
        "kanji": "手術",
        "furigana": "しゅじゅつ",
        "meaning": "phẫu thuật, ca mổ",
        "example": "胃の手術をした",
        "unit": "Unit 9",
        "example_vi": "Tôi đã phẫu thuật dạ dày"
    },
    {
        "id": "vocab_646",
        "kanji": "死亡",
        "furigana": "しぼう",
        "meaning": "tử vong, qua đời, cái chết",
        "example": "死亡の原因を調べる",
        "unit": "Unit 9",
        "example_vi": "Điều tra nguyên nhân tử vong"
    },
    {
        "id": "vocab_647",
        "kanji": "命",
        "furigana": "いのち",
        "meaning": "sinh mạng, tính mạng",
        "example": "命は大切にしなければならない",
        "unit": "Unit 9",
        "example_vi": "Phải biết trân trọng sinh mạng"
    },
    {
        "id": "vocab_648",
        "kanji": "一生",
        "furigana": "いっしょう",
        "meaning": "suốt đời, cả cuộc đời",
        "example": "ピカソの一生を調べる",
        "unit": "Unit 9",
        "example_vi": "Tìm hiểu cuộc đời của Picasso"
    },
    {
        "id": "vocab_649",
        "kanji": "誤解",
        "furigana": "ごかい",
        "meaning": "hiểu lầm, ngộ nhận",
        "example": "誤解がないようにするには、良く話し合うことが大切だ",
        "unit": "Unit 9",
        "example_vi": "Để không xảy ra hiểu lầm, điều quan trọng là phải trao đổi kỹ với nhau"
    },
    {
        "id": "vocab_650",
        "kanji": "後悔",
        "furigana": "こうかい",
        "meaning": "hối hận, ăn năn",
        "example": "私は若い頃に勉強しなかったことを、とても後悔している",
        "unit": "Unit 9",
        "example_vi": "Tôi rất hối hận vì hồi trẻ đã không chịu học hành"
    },
    {
        "id": "vocab_651",
        "kanji": "訳",
        "furigana": "わけ",
        "meaning": "lý do, nguyên nhân, ý nghĩa",
        "example": "遅刻した訳を話す",
        "unit": "Unit 9",
        "example_vi": "Nói rõ lý do đi muộn"
    },
    {
        "id": "vocab_652",
        "kanji": "態度",
        "furigana": "たいど",
        "meaning": "thái độ, cử chỉ",
        "example": "あの学生は授業中の態度が悪い",
        "unit": "Unit 9",
        "example_vi": "Sinh viên kia có thái độ không tốt trong giờ học"
    },
    {
        "id": "vocab_653",
        "kanji": "癖",
        "furigana": "くせ",
        "meaning": "thói quen, tật",
        "example": "私の癖は困ったとき、頭を掻くことだ",
        "unit": "Unit 9",
        "example_vi": "Thói quen của tôi là hễ gặp chuyện khó xử lại gãi đầu"
    },
    {
        "id": "vocab_654",
        "kanji": "礼儀",
        "furigana": "れいぎ",
        "meaning": "lễ nghi, phép lịch sự",
        "example": "目上の人への礼儀",
        "unit": "Unit 9",
        "example_vi": "Lễ nghi đối với người bề trên"
    },
    {
        "id": "vocab_655",
        "kanji": "文句",
        "furigana": "もんく",
        "meaning": "lời phàn nàn, than phiền, câu chữ",
        "example": "給料に文句がある",
        "unit": "Unit 9",
        "example_vi": "Có điều bất mãn về tiền lương"
    },
    {
        "id": "vocab_656",
        "kanji": "表情",
        "furigana": "ひょうじょう",
        "meaning": "biểu cảm (khuôn mặt), nét mặt",
        "example": "顔の表情",
        "unit": "Unit 9",
        "example_vi": "Biểu cảm khuôn mặt"
    },
    {
        "id": "vocab_657",
        "kanji": "表面",
        "furigana": "ひょうめん",
        "meaning": "bề mặt, mặt ngoài",
        "example": "水の表面",
        "unit": "Unit 9",
        "example_vi": "Bề mặt nước"
    },
    {
        "id": "vocab_658",
        "kanji": "禁煙",
        "furigana": "きんえん",
        "meaning": "cấm hút thuốc",
        "example": "この部屋は禁煙です",
        "unit": "Unit 9",
        "example_vi": "Phòng này cấm hút thuốc"
    },
    {
        "id": "vocab_659",
        "kanji": "禁止",
        "furigana": "きんし",
        "meaning": "cấm, nghiêm cấm",
        "example": "美術館の中では、写真を撮ることは禁止されている",
        "unit": "Unit 9",
        "example_vi": "Bên trong bảo tàng mỹ thuật nghiêm cấm chụp ảnh"
    },
    {
        "id": "vocab_660",
        "kanji": "完成",
        "furigana": "かんせい",
        "meaning": "hoàn thành, hoàn tất",
        "example": "建物が完成した",
        "unit": "Unit 9",
        "example_vi": "Tòa nhà đã hoàn thành"
    },
    {
        "id": "vocab_661",
        "kanji": "課題",
        "furigana": "かだい",
        "meaning": "vấn đề, đề tài, nhiệm vụ",
        "example": "現在の日本には、高齢か、ごみ問題など、多くの課題がある",
        "unit": "Unit 9",
        "example_vi": "Nhật Bản hiện nay có nhiều vấn đề như già hóa dân số và vấn đề rác thải"
    },
    {
        "id": "vocab_662",
        "kanji": "例外",
        "furigana": "れいがい",
        "meaning": "ngoại lệ",
        "example": "どんな規則にも例外がある",
        "unit": "Unit 9",
        "example_vi": "Quy tắc nào cũng có ngoại lệ"
    },
    {
        "id": "vocab_663",
        "kanji": "基本",
        "furigana": "きほん",
        "meaning": "cơ bản, nền tảng",
        "example": "何の練習でも、基本が大切だ",
        "unit": "Unit 9",
        "example_vi": "Trong bất kỳ việc luyện tập nào, điều cơ bản cũng rất quan trọng"
    },
    {
        "id": "vocab_664",
        "kanji": "記録",
        "furigana": "きろく",
        "meaning": "ghi chép, biên bản, kỷ lục",
        "example": "先週の会議の記録を読んだ",
        "unit": "Unit 9",
        "example_vi": "Tôi đã đọc biên bản cuộc họp tuần trước"
    },
    {
        "id": "vocab_665",
        "kanji": "状態",
        "furigana": "じょうたい",
        "meaning": "trạng thái, tình trạng",
        "example": "あの会社は、今経営の状態が良くない",
        "unit": "Unit 9",
        "example_vi": "Công ty đó hiện nay tình trạng kinh doanh không tốt"
    },
    {
        "id": "vocab_666",
        "kanji": "出来事",
        "furigana": "できごと",
        "meaning": "sự việc, biến cố",
        "example": "大きな出来事",
        "unit": "Unit 9",
        "example_vi": "Một sự việc lớn"
    },
    {
        "id": "vocab_667",
        "kanji": "場面",
        "furigana": "ばめん",
        "meaning": "cảnh tượng, bối cảnh, tình huống",
        "example": "目の前でトラックとバスが衝突した、その場面が夢に出てきた",
        "unit": "Unit 9",
        "example_vi": "Xe tải và xe buýt va chạm ngay trước mắt, cảnh tượng đó đã hiện lên trong giấc mơ của tôi"
    },
    {
        "id": "vocab_668",
        "kanji": "機会",
        "furigana": "きかい",
        "meaning": "cơ hội, dịp",
        "example": "彼女と二人で話したいのだが、中々機会がない",
        "unit": "Unit 9",
        "example_vi": "Tôi muốn nói chuyện riêng hai người với cô ấy nhưng mãi mà không có cơ hội"
    },
    {
        "id": "vocab_669",
        "kanji": "距離",
        "furigana": "きょり",
        "meaning": "khoảng cách, cự ly",
        "example": "駅からの距離を測る",
        "unit": "Unit 9",
        "example_vi": "Đo khoảng cách từ nhà ga"
    },
    {
        "id": "vocab_670",
        "kanji": "提案",
        "furigana": "ていあん",
        "meaning": "đề xuất, đề nghị",
        "example": "会議で提案をする",
        "unit": "Unit 9",
        "example_vi": "Đưa ra đề xuất tại cuộc họp"
    },
    {
        "id": "vocab_671",
        "kanji": "やり取り",
        "furigana": "やりとり",
        "meaning": "trao đổi, qua lại",
        "example": "友達とメールをやり取りする",
        "unit": "Unit 9",
        "example_vi": "Trao đổi email với bạn bè"
    },
    {
        "id": "vocab_672",
        "kanji": "知識",
        "furigana": "ちしき",
        "meaning": "kiến thức, tri thức",
        "example": "本を読んで、知識を身につける",
        "unit": "Unit 9",
        "example_vi": "Đọc sách để trau dồi kiến thức"
    },
    {
        "id": "vocab_673",
        "kanji": "実力",
        "furigana": "じつりょく",
        "meaning": "thực lực, năng lực thực sự",
        "example": "試合で実力を出す",
        "unit": "Unit 9",
        "example_vi": "Phát huy thực lực trong trận đấu"
    },
    {
        "id": "vocab_674",
        "kanji": "手段",
        "furigana": "しゅだん",
        "meaning": "phương tiện, biện pháp, cách thức",
        "example": "問題を解決するために、必要な手段を取る",
        "unit": "Unit 9",
        "example_vi": "Áp dụng các biện pháp cần thiết để giải quyết vấn đề"
    },
    {
        "id": "vocab_675",
        "kanji": "代表",
        "furigana": "だいひょう",
        "meaning": "đại diện, tiêu biểu",
        "example": "クラスの代表として、会議に参加する",
        "unit": "Unit 9",
        "example_vi": "Tham dự cuộc họp với tư cách đại diện của lớp"
    },
    {
        "id": "vocab_676",
        "kanji": "影響",
        "furigana": "えいきょう",
        "meaning": "ảnh hưởng, tác động",
        "example": "両親の影響で、私も子供の頃から絵を書き始めた",
        "unit": "Unit 9",
        "example_vi": "Do ảnh hưởng từ bố mẹ, tôi cũng bắt đầu vẽ tranh từ hồi nhỏ"
    },
    {
        "id": "vocab_677",
        "kanji": "効果",
        "furigana": "こうか",
        "meaning": "hiệu quả, tác dụng",
        "example": "この薬を飲んだら、すぐに効果が出た",
        "unit": "Unit 9",
        "example_vi": "Uống thuốc này vào là thấy có hiệu quả ngay"
    },
    {
        "id": "vocab_678",
        "kanji": "印象",
        "furigana": "いんしょう",
        "meaning": "ấn tượng",
        "example": "彼女と初めて会ったとき、優しそうな人だという印象を受けた",
        "unit": "Unit 9",
        "example_vi": "Lần đầu gặp cô ấy, tôi có ấn tượng cô ấy có vẻ là người hiền lành"
    },
    {
        "id": "vocab_679",
        "kanji": "印",
        "furigana": "しるし",
        "meaning": "dấu, ký hiệu, dấu hiệu",
        "example": "地図の目的地に印を付ける",
        "unit": "Unit 9",
        "example_vi": "Đánh dấu điểm đến trên bản đồ"
    },
    {
        "id": "vocab_680",
        "kanji": "合図",
        "furigana": "あいず",
        "meaning": "tín hiệu, ra hiệu",
        "example": "友達に目で合図する",
        "unit": "Unit 9",
        "example_vi": "Ra hiệu bằng mắt cho bạn"
    },
    {
        "id": "vocab_681",
        "kanji": "共通",
        "furigana": "きょうつう",
        "meaning": "chung, điểm chung",
        "example": "二人の共通の趣味は音楽だ",
        "unit": "Unit 9",
        "example_vi": "Sở thích chung của hai người là âm nhạc"
    },
    {
        "id": "vocab_682",
        "kanji": "強調",
        "furigana": "きょうちょう",
        "meaning": "nhấn mạnh",
        "example": "大事な点を強調して、説明する",
        "unit": "Unit 9",
        "example_vi": "Nhấn mạnh và giải thích những điểm quan trọng"
    },
    {
        "id": "vocab_683",
        "kanji": "省略",
        "furigana": "しょうりゃく",
        "meaning": "lược bỏ, giản lược, viết tắt",
        "example": "詳しい説明を省略して、簡単に話す",
        "unit": "Unit 9",
        "example_vi": "Lược bỏ phần giải thích chi tiết và nói ngắn gọn"
    },
    {
        "id": "vocab_684",
        "kanji": "挑戦",
        "furigana": "ちょうせん",
        "meaning": "thử thách, thách thức",
        "example": "難しい課題に挑戦する",
        "unit": "Unit 9",
        "example_vi": "Thử sức với những vấn đề khó"
    },
    {
        "id": "vocab_685",
        "kanji": "やる気",
        "furigana": "やるき",
        "meaning": "động lực, tinh thần muốn làm",
        "example": "やる気のある人",
        "unit": "Unit 9",
        "example_vi": "Người có động lực làm việc"
    },
    {
        "id": "vocab_686",
        "kanji": "勇気",
        "furigana": "ゆうき",
        "meaning": "dũng khí, sự can đảm",
        "example": "困難に立ち向かう勇気",
        "unit": "Unit 9",
        "example_vi": "Dũng khí đương đầu với khó khăn"
    },
    {
        "id": "vocab_687",
        "kanji": "資格",
        "furigana": "しかく",
        "meaning": "tư cách, bằng cấp, chứng chỉ",
        "example": "弁護士の資格を取る",
        "unit": "Unit 9",
        "example_vi": "Lấy bằng cấp luật sư"
    },
    {
        "id": "vocab_688",
        "kanji": "申請",
        "furigana": "しんせい",
        "meaning": "đơn xin, đăng ký, nộp đơn",
        "example": "パスポートの申請",
        "unit": "Unit 9",
        "example_vi": "Nộp đơn xin hộ chiếu"
    },
    {
        "id": "vocab_689",
        "kanji": "本人",
        "furigana": "ほんにん",
        "meaning": "chính chủ, bản thân đương sự",
        "example": "通帳は貯金をする本人が作らなければならない",
        "unit": "Unit 9",
        "example_vi": "Sổ ngân hàng phải do chính người gửi tiết kiệm tự làm"
    },
    {
        "id": "vocab_690",
        "kanji": "契約",
        "furigana": "けいやく",
        "meaning": "hợp đồng, ký kết",
        "example": "アパートを二年間借りる契約をした",
        "unit": "Unit 9",
        "example_vi": "Tôi đã ký hợp đồng thuê căn hộ trong hai năm"
    },
    {
        "id": "vocab_691",
        "kanji": "証明",
        "furigana": "しょうめい",
        "meaning": "chứng minh, xác nhận",
        "example": "銀行口座を開くときには、身分を証明する物が必要だ",
        "unit": "Unit 9",
        "example_vi": "Khi mở tài khoản ngân hàng, cần phải có giấy tờ chứng minh nhân thân"
    },
    {
        "id": "vocab_692",
        "kanji": "変更",
        "furigana": "へんこう",
        "meaning": "thay đổi, điều chỉnh",
        "example": "予定の変更を行う",
        "unit": "Unit 9",
        "example_vi": "Thực hiện việc thay đổi lịch trình"
    },
    {
        "id": "vocab_693",
        "kanji": "保存",
        "furigana": "ほぞん",
        "meaning": "bảo quản, lưu giữ",
        "example": "食料の保存",
        "unit": "Unit 9",
        "example_vi": "Bảo quản thực phẩm"
    },
    {
        "id": "vocab_694",
        "kanji": "保護",
        "furigana": "ほご",
        "meaning": "bảo vệ, bảo tồn",
        "example": "自然を保護する",
        "unit": "Unit 9",
        "example_vi": "Bảo vệ thiên nhiên"
    },
    {
        "id": "vocab_695",
        "kanji": "環境",
        "furigana": "かんきょう",
        "meaning": "môi trường",
        "example": "都心より、環境のいい郊外に住みたい",
        "unit": "Unit 9",
        "example_vi": "Tôi muốn sống ở vùng ngoại ô có môi trường tốt hơn là ở trung tâm thành phố"
    },
    {
        "id": "vocab_696",
        "kanji": "資源",
        "furigana": "しげん",
        "meaning": "tài nguyên",
        "example": "資源を有効に利用する",
        "unit": "Unit 9",
        "example_vi": "Sử dụng tài nguyên một cách hiệu quả"
    },
    {
        "id": "vocab_697",
        "kanji": "不足",
        "furigana": "ふそく",
        "meaning": "thiếu hụt, không đủ",
        "example": "野菜が不足した食事",
        "unit": "Unit 9",
        "example_vi": "Bữa ăn thiếu rau"
    },
    {
        "id": "vocab_698",
        "kanji": "平均",
        "furigana": "へいきん",
        "meaning": "trung bình, bình quân",
        "example": "テストの点を平均する",
        "unit": "Unit 9",
        "example_vi": "Tính điểm trung bình của bài kiểm tra"
    },
    {
        "id": "vocab_699",
        "kanji": "割合",
        "furigana": "わりあい",
        "meaning": "tỷ lệ, phần trăm",
        "example": "デパートの客は女性の割合が高い",
        "unit": "Unit 9",
        "example_vi": "Khách hàng ở cửa hàng bách hóa có tỷ lệ nữ giới cao"
    },
    {
        "id": "vocab_700",
        "kanji": "商売",
        "furigana": "しょうばい",
        "meaning": "buôn bán, kinh doanh",
        "example": "父は衣料品の商売をしている",
        "unit": "Unit 9",
        "example_vi": "Bố tôi kinh doanh quần áo"
    },
    {
        "id": "vocab_701",
        "kanji": "商品",
        "furigana": "しょうひん",
        "meaning": "hàng hóa, sản phẩm",
        "example": "店に商品を並べる",
        "unit": "Unit 9",
        "example_vi": "Bày hàng hóa ra cửa hàng"
    },
    {
        "id": "vocab_702",
        "kanji": "質",
        "furigana": "しつ",
        "meaning": "chất lượng, bản chất",
        "example": "このメーカーの製品は質がいい",
        "unit": "Unit 9",
        "example_vi": "Sản phẩm của nhà sản xuất này có chất lượng tốt"
    },
    {
        "id": "vocab_703",
        "kanji": "型",
        "furigana": "かた",
        "meaning": "kiểu, mẫu, khuôn",
        "example": "新しい型のパソコンを買った",
        "unit": "Unit 9",
        "example_vi": "Tôi đã mua một chiếc máy tính kiểu mới"
    },
    {
        "id": "vocab_704",
        "kanji": "生産",
        "furigana": "せいさん",
        "meaning": "sản xuất",
        "example": "日本は農作物の生産が少ない",
        "unit": "Unit 9",
        "example_vi": "Nhật Bản có sản lượng nông sản ít"
    },
    {
        "id": "vocab_705",
        "kanji": "消費",
        "furigana": "しょうひ",
        "meaning": "tiêu thụ, tiêu dùng",
        "example": "牛乳の消費が減っている",
        "unit": "Unit 9",
        "example_vi": "Lượng tiêu thụ sữa đang giảm"
    },
    {
        "id": "vocab_706",
        "kanji": "物価",
        "furigana": "ぶっか",
        "meaning": "vật giá, giá cả",
        "example": "東京は物価が高い",
        "unit": "Unit 9",
        "example_vi": "Vật giá ở Tokyo đắt đỏ"
    },
    {
        "id": "vocab_707",
        "kanji": "倒産",
        "furigana": "とうさん",
        "meaning": "phá sản",
        "example": "会社が倒産する",
        "unit": "Unit 9",
        "example_vi": "Công ty phá sản"
    },
    {
        "id": "vocab_708",
        "kanji": "携帯",
        "furigana": "けいたい",
        "meaning": "mang theo bên mình, điện thoại di động",
        "example": "外国人はいつも外国人登録証を携帯していなければならない",
        "unit": "Unit 9",
        "example_vi": "Người nước ngoài phải luôn mang theo thẻ đăng ký người nước ngoài"
    },
    {
        "id": "vocab_709",
        "kanji": "現代",
        "furigana": "げんだい",
        "meaning": "hiện đại, thời nay",
        "example": "現代は情報の時代だと言われている",
        "unit": "Unit 9",
        "example_vi": "Người ta nói thời nay là thời đại thông tin"
    },
    {
        "id": "vocab_710",
        "kanji": "世紀",
        "furigana": "せいき",
        "meaning": "thế kỷ",
        "example": "二十一世紀が始まった",
        "unit": "Unit 9",
        "example_vi": "Thế kỷ 21 đã bắt đầu"
    },
    {
        "id": "vocab_711",
        "kanji": "文化",
        "furigana": "ぶんか",
        "meaning": "văn hóa",
        "example": "日本の文化",
        "unit": "Unit 9",
        "example_vi": "Văn hóa Nhật Bản"
    },
    {
        "id": "vocab_712",
        "kanji": "都市",
        "furigana": "とし",
        "meaning": "đô thị, thành phố",
        "example": "都市に人口が集中する",
        "unit": "Unit 9",
        "example_vi": "Dân số tập trung vào các đô thị"
    },
    {
        "id": "vocab_713",
        "kanji": "地方",
        "furigana": "ちほう",
        "meaning": "địa phương, vùng, miền",
        "example": "雨が多い地方では植物が良く育つ",
        "unit": "Unit 9",
        "example_vi": "Ở những vùng mưa nhiều, thực vật phát triển tốt"
    },
    {
        "id": "vocab_714",
        "kanji": "戦争",
        "furigana": "せんそう",
        "meaning": "chiến tranh",
        "example": "A国とB国の間で戦争が起きた",
        "unit": "Unit 9",
        "example_vi": "Chiến tranh đã nổ ra giữa nước A và nước B"
    },
    {
        "id": "vocab_715",
        "kanji": "平和",
        "furigana": "へいわ",
        "meaning": "hòa bình, yên bình",
        "example": "世界の平和を守る",
        "unit": "Unit 9",
        "example_vi": "Bảo vệ hòa bình thế giới"
    },
    {
        "id": "vocab_716",
        "kanji": "上る",
        "furigana": "のぼる",
        "meaning": "leo lên, đi lên",
        "example": "階段を上る",
        "unit": "Unit 10",
        "example_vi": "Đi lên cầu thang"
    },
    {
        "id": "vocab_717",
        "kanji": "下る",
        "furigana": "くだる",
        "meaning": "đi xuống, xuôi xuống",
        "example": "坂を下る",
        "unit": "Unit 10",
        "example_vi": "Đi xuống dốc"
    },
    {
        "id": "vocab_718",
        "kanji": "進む",
        "furigana": "すすむ",
        "meaning": "tiến lên, tiến triển, đi tới",
        "example": "出口に向かって進む",
        "unit": "Unit 10",
        "example_vi": "Tiến về phía lối ra"
    },
    {
        "id": "vocab_719",
        "kanji": "進める",
        "furigana": "すすめる",
        "meaning": "đưa lên trước, thúc đẩy, tiến hành",
        "example": "もう少し車を前に進めてください",
        "unit": "Unit 10",
        "example_vi": "Xin hãy cho xe tiến lên phía trước thêm một chút"
    },
    {
        "id": "vocab_720",
        "kanji": "通る",
        "furigana": "とおる",
        "meaning": "đi qua, thông qua, đỗ",
        "example": "この道は車がたくさん通る",
        "unit": "Unit 10",
        "example_vi": "Con đường này có nhiều xe ô tô đi qua"
    },
    {
        "id": "vocab_721",
        "kanji": "通す",
        "furigana": "とおす",
        "meaning": "cho đi qua, xuyên qua, thông suốt",
        "example": "カーテンを通して、光が部屋の中に入ってくる",
        "unit": "Unit 10",
        "example_vi": "Ánh sáng xuyên qua rèm cửa chiếu vào trong phòng"
    },
    {
        "id": "vocab_722",
        "kanji": "超える／越える",
        "furigana": "こえる",
        "meaning": "vượt qua, vượt quá",
        "example": "この山を越えると隣の県だ",
        "unit": "Unit 10",
        "example_vi": "Vượt qua ngọn núi này là sang tỉnh bên cạnh"
    },
    {
        "id": "vocab_723",
        "kanji": "過ぎる",
        "furigana": "すぎる",
        "meaning": "đi qua, trôi qua, quá mức",
        "example": "列車は広島駅を過ぎた",
        "unit": "Unit 10",
        "example_vi": "Đoàn tàu đã đi qua ga Hiroshima"
    },
    {
        "id": "vocab_724",
        "kanji": "過ごす",
        "furigana": "すごす",
        "meaning": "trải qua (thời gian), sinh sống",
        "example": "大学時代を東京で過ごした",
        "unit": "Unit 10",
        "example_vi": "Tôi đã trải qua thời đại học ở Tokyo"
    },
    {
        "id": "vocab_725",
        "kanji": "移る",
        "furigana": "うつる",
        "meaning": "chuyển sang, di chuyển, lây",
        "example": "黒板の字が見えにくかったので、前の席に移った",
        "unit": "Unit 10",
        "example_vi": "Vì chữ trên bảng đen khó nhìn nên tôi đã chuyển lên hàng ghế trước"
    },
    {
        "id": "vocab_726",
        "kanji": "移す",
        "furigana": "うつす",
        "meaning": "di chuyển, dời đi, truyền (bệnh)",
        "example": "本社を大阪から東京に移した",
        "unit": "Unit 10",
        "example_vi": "Đã chuyển trụ sở chính từ Osaka sang Tokyo"
    },
    {
        "id": "vocab_727",
        "kanji": "連れる",
        "furigana": "つれる",
        "meaning": "dẫn theo, đưa đi cùng",
        "example": "子供を動物園へ連れていった",
        "unit": "Unit 10",
        "example_vi": "Tôi đã dẫn con đi sở thú"
    },
    {
        "id": "vocab_728",
        "kanji": "寄る",
        "furigana": "よる",
        "meaning": "lại gần, ghé qua, tụ tập",
        "example": "窓の側に寄って、外を見た",
        "unit": "Unit 10",
        "example_vi": "Tôi lại gần bên cửa sổ và nhìn ra ngoài"
    },
    {
        "id": "vocab_729",
        "kanji": "寄せる",
        "furigana": "よせる",
        "meaning": "đưa lại gần, tấp vào, tập hợp",
        "example": "地震のときは車を道の左側に寄せて、止めなければならない",
        "unit": "Unit 10",
        "example_vi": "Khi xảy ra động đất, phải cho xe tấp vào lề đường bên trái rồi dừng lại"
    },
    {
        "id": "vocab_730",
        "kanji": "与える",
        "furigana": "あたえる",
        "meaning": "trao cho, ban cho, gây ra",
        "example": "成績の良い学生に奨学金を与える",
        "unit": "Unit 10",
        "example_vi": "Trao học bổng cho sinh viên có thành tích tốt"
    },
    {
        "id": "vocab_731",
        "kanji": "得る",
        "furigana": "える",
        "meaning": "đạt được, thu được, có được",
        "example": "収入を得る",
        "unit": "Unit 10",
        "example_vi": "Có được thu nhập"
    },
    {
        "id": "vocab_732",
        "kanji": "向く",
        "furigana": "むく",
        "meaning": "hướng về, quay về, phù hợp",
        "example": "私の部屋は、東南を(に)向いている",
        "unit": "Unit 10",
        "example_vi": "Phòng của tôi hướng về phía đông nam"
    },
    {
        "id": "vocab_733",
        "kanji": "向ける",
        "furigana": "むける",
        "meaning": "hướng về phía, quay sang, dành cho",
        "example": "顔を右に向ける",
        "unit": "Unit 10",
        "example_vi": "Quay mặt sang phải"
    },
    {
        "id": "vocab_734",
        "kanji": "勧める",
        "furigana": "すすめる",
        "meaning": "khuyên bảo, rủ, đề nghị",
        "example": "ダイエットしている友人に、一緒にウォーキングをしようと勧めた",
        "unit": "Unit 10",
        "example_vi": "Tôi đã rủ người bạn đang ăn kiêng cùng đi bộ"
    },
    {
        "id": "vocab_735",
        "kanji": "薦める",
        "furigana": "すすめる",
        "meaning": "giới thiệu, tiến cử",
        "example": "先生に薦められた本を買った",
        "unit": "Unit 10",
        "example_vi": "Tôi đã mua cuốn sách được thầy cô giới thiệu"
    },
    {
        "id": "vocab_736",
        "kanji": "任せる",
        "furigana": "まかせる",
        "meaning": "giao phó, phó mặc",
        "example": "責任の重い仕事を新人に任せてみた",
        "unit": "Unit 10",
        "example_vi": "Tôi thử giao công việc có trọng trách nặng nề cho nhân viên mới"
    },
    {
        "id": "vocab_737",
        "kanji": "守る",
        "furigana": "まもる",
        "meaning": "bảo vệ, tuân thủ, giữ (lời hứa)",
        "example": "法律を守る",
        "unit": "Unit 10",
        "example_vi": "Tuân thủ pháp luật"
    },
    {
        "id": "vocab_738",
        "kanji": "争う",
        "furigana": "あらそう",
        "meaning": "tranh giành, cãi nhau, đấu tranh",
        "example": "あの兄弟はいつも小さなことで争っている",
        "unit": "Unit 10",
        "example_vi": "Hai anh em nhà đó lúc nào cũng cãi nhau vì những chuyện nhỏ nhặt"
    },
    {
        "id": "vocab_739",
        "kanji": "望む",
        "furigana": "のぞむ",
        "meaning": "mong muốn, hy vọng",
        "example": "卒業後は、教師になることを望んでいる",
        "unit": "Unit 10",
        "example_vi": "Sau khi tốt nghiệp, tôi mong muốn trở thành giáo viên"
    },
    {
        "id": "vocab_740",
        "kanji": "信じる",
        "furigana": "しんじる",
        "meaning": "tin, tin tưởng",
        "example": "昨日、幽霊を見たよ、嘘、信じられない",
        "unit": "Unit 10",
        "example_vi": "Hôm qua tôi thấy ma đấy. — Nói dối, không thể tin được!"
    },
    {
        "id": "vocab_741",
        "kanji": "通じる",
        "furigana": "つうじる",
        "meaning": "thông suốt, hiểu được, thông thạo",
        "example": "日本に来たとき、私の日本語が通じるかどうか心配だった",
        "unit": "Unit 10",
        "example_vi": "Khi đến Nhật, tôi đã lo lắng không biết tiếng Nhật của mình có được hiểu không"
    },
    {
        "id": "vocab_742",
        "kanji": "飽きる",
        "furigana": "あきる",
        "meaning": "chán, ngán",
        "example": "好きな物でも、毎日食べると、飽きてしまう",
        "unit": "Unit 10",
        "example_vi": "Dù là món mình thích nhưng nếu ngày nào cũng ăn thì sẽ bị ngán"
    },
    {
        "id": "vocab_743",
        "kanji": "思いつく",
        "furigana": "おもいつく",
        "meaning": "nghĩ ra, nảy ra (ý tưởng)",
        "example": "アイディアを思いつく",
        "unit": "Unit 10",
        "example_vi": "Nảy ra một ý tưởng"
    },
    {
        "id": "vocab_744",
        "kanji": "思いやる",
        "furigana": "おもいやる",
        "meaning": "quan tâm, cảm thông, nghĩ cho người khác",
        "example": "父親の言葉は厳しかったが、その言葉には子供を思いやる気持ちが表れていた",
        "unit": "Unit 10",
        "example_vi": "Lời của người cha tuy nghiêm khắc nhưng trong đó thể hiện tấm lòng nghĩ cho con cái"
    },
    {
        "id": "vocab_745",
        "kanji": "熱中する",
        "furigana": "ねっちゅうする",
        "meaning": "say mê, mải mê, đắm chìm",
        "example": "母は今カラオケに熱中している",
        "unit": "Unit 10",
        "example_vi": "Mẹ tôi hiện giờ đang say mê karaoke"
    },
    {
        "id": "vocab_746",
        "kanji": "暮らす",
        "furigana": "くらす",
        "meaning": "sống, sinh sống",
        "example": "都会で暮らすのは便利だが、お金がかかる",
        "unit": "Unit 10",
        "example_vi": "Sống ở thành thị thì tiện lợi nhưng tốn kém"
    },
    {
        "id": "vocab_747",
        "kanji": "巻く",
        "furigana": "まく",
        "meaning": "quấn, cuộn, vặn (dây cót)",
        "example": "マフラーを首に巻く",
        "unit": "Unit 10",
        "example_vi": "Quấn khăn quàng quanh cổ"
    },
    {
        "id": "vocab_748",
        "kanji": "結ぶ",
        "furigana": "むすぶ",
        "meaning": "buộc, thắt, ký kết",
        "example": "靴の紐を結ぶ",
        "unit": "Unit 10",
        "example_vi": "Buộc dây giày"
    },
    {
        "id": "vocab_749",
        "kanji": "済む",
        "furigana": "すむ",
        "meaning": "xong, hoàn tất, giải quyết xong",
        "example": "仕事が済んだら、すぐ帰る",
        "unit": "Unit 10",
        "example_vi": "Làm xong việc là về ngay"
    },
    {
        "id": "vocab_750",
        "kanji": "済ませる／済ます",
        "furigana": "すませる／すます",
        "meaning": "làm cho xong, hoàn thành, thanh toán",
        "example": "お金の支払いを済ませる",
        "unit": "Unit 10",
        "example_vi": "Hoàn tất việc thanh toán tiền"
    },
    {
        "id": "vocab_751",
        "kanji": "出来る",
        "furigana": "できる",
        "meaning": "làm được, hoàn thành, được xây dựng",
        "example": "駅前に新しいスーパーができた",
        "unit": "Unit 10",
        "example_vi": "Một siêu thị mới đã được mở ở trước nhà ga"
    },
    {
        "id": "vocab_752",
        "kanji": "切れる",
        "furigana": "きれる",
        "meaning": "sắc bén, đứt, hết hạn",
        "example": "このはさみは良く切れる",
        "unit": "Unit 10",
        "example_vi": "Cái kéo này cắt rất bén"
    },
    {
        "id": "vocab_753",
        "kanji": "切らす",
        "furigana": "きらす",
        "meaning": "dùng hết, để hết sạch",
        "example": "うっかりしていて、砂糖を切らしてしまった",
        "unit": "Unit 10",
        "example_vi": "Vì sơ ý nên tôi đã dùng hết sạch đường mất rồi"
    },
    {
        "id": "vocab_754",
        "kanji": "伝わる",
        "furigana": "つたわる",
        "meaning": "được truyền lại, lan truyền",
        "example": "彼が結婚するという噂が伝わってきた",
        "unit": "Unit 10",
        "example_vi": "Tin đồn anh ấy sắp kết hôn đã truyền đến tai tôi"
    },
    {
        "id": "vocab_755",
        "kanji": "伝える",
        "furigana": "つたえる",
        "meaning": "truyền đạt, nhắn lại, truyền lại",
        "example": "電話で用事を伝える",
        "unit": "Unit 10",
        "example_vi": "Truyền đạt công việc qua điện thoại"
    },
    {
        "id": "vocab_756",
        "kanji": "続く",
        "furigana": "つづく",
        "meaning": "tiếp tục, kéo dài, nối tiếp",
        "example": "雨の日が続く",
        "unit": "Unit 10",
        "example_vi": "Những ngày mưa kéo dài liên tục"
    },
    {
        "id": "vocab_757",
        "kanji": "続ける",
        "furigana": "つづける",
        "meaning": "tiếp tục",
        "example": "もう三時間も会議を続けている",
        "unit": "Unit 10",
        "example_vi": "Cuộc họp đã kéo dài suốt ba tiếng đồng hồ rồi"
    },
    {
        "id": "vocab_758",
        "kanji": "つながる",
        "furigana": "つながる",
        "meaning": "được kết nối, nối liền, liên kết",
        "example": "本州と四国は橋で繋がっている",
        "unit": "Unit 10",
        "example_vi": "Honshu và Shikoku được nối liền với nhau bằng một cây cầu"
    },
    {
        "id": "vocab_759",
        "kanji": "つなぐ",
        "furigana": "つなぐ",
        "meaning": "nối, kết nối, buộc",
        "example": "この橋は本州と四国を繋いでいる",
        "unit": "Unit 10",
        "example_vi": "Cây cầu này nối liền Honshu với Shikoku"
    },
    {
        "id": "vocab_760",
        "kanji": "つなげる",
        "furigana": "つなげる",
        "meaning": "nối lại, gắn kết, dẫn đến",
        "example": "このチャンスを是非成功に繋げたい",
        "unit": "Unit 10",
        "example_vi": "Tôi nhất định muốn biến cơ hội này thành thành công"
    },
    {
        "id": "vocab_761",
        "kanji": "伸びる",
        "furigana": "のびる",
        "meaning": "dài ra, cao lên, phát triển",
        "example": "背が伸びる",
        "unit": "Unit 10",
        "example_vi": "Chiều cao tăng lên"
    },
    {
        "id": "vocab_762",
        "kanji": "伸ばす",
        "furigana": "のばす",
        "meaning": "nuôi dài, kéo dài, phát triển",
        "example": "髪を伸ばす",
        "unit": "Unit 10",
        "example_vi": "Nuôi tóc dài"
    },
    {
        "id": "vocab_763",
        "kanji": "延びる",
        "furigana": "のびる",
        "meaning": "bị kéo dài, được gia hạn, bị hoãn",
        "example": "レポートの締め切りが延びて、良かった",
        "unit": "Unit 10",
        "example_vi": "Thật may vì hạn nộp báo cáo đã được gia hạn"
    },
    {
        "id": "vocab_764",
        "kanji": "延ばす",
        "furigana": "のばす",
        "meaning": "hoãn lại, kéo dài (thời hạn)",
        "example": "チケットが取れなかったので、帰国の日を延ばした",
        "unit": "Unit 10",
        "example_vi": "Vì không đặt được vé nên tôi đã lùi ngày về nước"
    },
    {
        "id": "vocab_765",
        "kanji": "重なる",
        "furigana": "かさなる",
        "meaning": "chồng lên nhau, trùng nhau",
        "example": "印刷したら、紙が二枚重なって出てきた",
        "unit": "Unit 10",
        "example_vi": "Khi in, hai tờ giấy bị dính chồng lên nhau đi ra"
    },
    {
        "id": "vocab_766",
        "kanji": "重ねる",
        "furigana": "かさねる",
        "meaning": "xếp chồng lên, lặp lại",
        "example": "皿を重ねて、置いておく",
        "unit": "Unit 10",
        "example_vi": "Xếp chồng các đĩa lên nhau rồi để sẵn đó"
    },
    {
        "id": "vocab_767",
        "kanji": "広がる",
        "furigana": "ひろがる",
        "meaning": "mở rộng, lan rộng",
        "example": "道幅が広がって、歩きやすくなった",
        "unit": "Unit 10",
        "example_vi": "Chiều rộng con đường được mở rộng nên đi bộ dễ dàng hơn"
    },
    {
        "id": "vocab_768",
        "kanji": "広げる",
        "furigana": "ひろげる",
        "meaning": "mở rộng, trải rộng",
        "example": "お客さんが増えているので、もっと店を広げたい",
        "unit": "Unit 10",
        "example_vi": "Vì lượng khách hàng đang tăng lên nên tôi muốn mở rộng cửa hàng hơn nữa"
    },
    {
        "id": "vocab_769",
        "kanji": "載る",
        "furigana": "のる",
        "meaning": "được chất lên, được đăng tải",
        "example": "この荷物は大きすぎて、私の車には載らないだろう",
        "unit": "Unit 10",
        "example_vi": "Hành lý này quá to nên chắc không chất vừa lên xe tôi đâu"
    },
    {
        "id": "vocab_770",
        "kanji": "載せる",
        "furigana": "のせる",
        "meaning": "đặt lên, chất lên, đăng tải",
        "example": "棚に荷物を載せる",
        "unit": "Unit 10",
        "example_vi": "Đặt hành lý lên giá"
    },
    {
        "id": "vocab_771",
        "kanji": "そろう",
        "furigana": "そろう",
        "meaning": "tập hợp đầy đủ, đều nhau",
        "example": "全員が揃ったら、出発しましょう",
        "unit": "Unit 10",
        "example_vi": "Khi tất cả mọi người có mặt đông đủ thì chúng ta cùng xuất phát nhé"
    },
    {
        "id": "vocab_772",
        "kanji": "そろえる",
        "furigana": "そろえる",
        "meaning": "tập hợp đủ, sắp xếp ngay ngắn, chuẩn bị đủ",
        "example": "マージャンをするため、メンバーを揃えた",
        "unit": "Unit 10",
        "example_vi": "Tôi đã tập hợp đủ thành viên để chơi mạt chược"
    },
    {
        "id": "vocab_773",
        "kanji": "まとまる",
        "furigana": "まとまる",
        "meaning": "được thống nhất, đi đến kết luận, gọn gàng",
        "example": "三時間話し合って、やっとクラスの意見が纏まった",
        "unit": "Unit 10",
        "example_vi": "Bàn bạc suốt ba tiếng đồng hồ, cuối cùng ý kiến của cả lớp cũng được thống nhất"
    },
    {
        "id": "vocab_774",
        "kanji": "まとめる",
        "furigana": "まとめる",
        "meaning": "gom lại, tổng hợp, thống nhất",
        "example": "引っ越しの前に、要らなくなった物を纏めて、捨てた",
        "unit": "Unit 10",
        "example_vi": "Trước khi chuyển nhà, tôi đã gom tất cả những đồ không cần dùng nữa rồi vứt đi"
    },
    {
        "id": "vocab_775",
        "kanji": "付く",
        "furigana": "つく",
        "meaning": "dính vào, bám vào, đi kèm",
        "example": "怪我をして、シャツに血が付いた",
        "unit": "Unit 10",
        "example_vi": "Tôi bị thương nên máu dính vào áo sơ mi"
    },
    {
        "id": "vocab_776",
        "kanji": "付ける",
        "furigana": "つける",
        "meaning": "gắn vào, bôi vào, đính kèm",
        "example": "パンにジャムを付ける",
        "unit": "Unit 10",
        "example_vi": "Phết mứt lên bánh mì"
    },
    {
        "id": "vocab_777",
        "kanji": "たまる",
        "furigana": "たまる",
        "meaning": "tích tụ, tích cóp, dồn lại",
        "example": "お金が溜まる",
        "unit": "Unit 10",
        "example_vi": "Tiền tích lũy được nhiều"
    },
    {
        "id": "vocab_778",
        "kanji": "ためる",
        "furigana": "ためる",
        "meaning": "tích lũy, tích cóp, để dành",
        "example": "お金を溜める",
        "unit": "Unit 10",
        "example_vi": "Tích cóp tiền"
    },
    {
        "id": "vocab_779",
        "kanji": "交じる／混じる",
        "furigana": "まじる",
        "meaning": "lẫn vào, hòa vào",
        "example": "女の子が男の子に混じって、サッカーをしている",
        "unit": "Unit 10",
        "example_vi": "Bé gái hòa lẫn cùng đám con trai chơi bóng đá"
    },
    {
        "id": "vocab_780",
        "kanji": "交ざる／混ざる",
        "furigana": "まざる",
        "meaning": "trộn lẫn với nhau, pha lẫn",
        "example": "男女が混ざってサッカーをした",
        "unit": "Unit 10",
        "example_vi": "Nam nữ chơi chung lẫn với nhau đá bóng"
    },
    {
        "id": "vocab_781",
        "kanji": "交ぜる／混ぜる",
        "furigana": "まぜる",
        "meaning": "trộn, pha trộn",
        "example": "お米に豆を混ぜて炊いた",
        "unit": "Unit 10",
        "example_vi": "Tôi trộn đậu vào gạo rồi nấu"
    },
    {
        "id": "vocab_782",
        "kanji": "解ける／溶ける",
        "furigana": "とける",
        "meaning": "tan ra, hòa tan, được giải quyết",
        "example": "三時間かかって、やっと問題が解けた",
        "unit": "Unit 10",
        "example_vi": "Mất ba tiếng đồng hồ, cuối cùng bài toán cũng giải được"
    },
    {
        "id": "vocab_783",
        "kanji": "解く／溶く／溶かす",
        "furigana": "とく／とかす",
        "meaning": "giải (bài), cởi ra, làm tan chảy",
        "example": "数学の問題を解く",
        "unit": "Unit 10",
        "example_vi": "Giải bài toán"
    },
    {
        "id": "vocab_784",
        "kanji": "含む",
        "furigana": "ふくむ",
        "meaning": "chứa, bao gồm",
        "example": "レモンはビタミンCを多く含んでいる",
        "unit": "Unit 10",
        "example_vi": "Chanh chứa rất nhiều vitamin C"
    },
    {
        "id": "vocab_785",
        "kanji": "含める",
        "furigana": "ふくめる",
        "meaning": "bao gồm, tính cả",
        "example": "家の家族は私を含めて五人です",
        "unit": "Unit 10",
        "example_vi": "Gia đình tôi tính cả tôi là có năm người"
    },
    {
        "id": "vocab_786",
        "kanji": "抜ける",
        "furigana": "ぬける",
        "meaning": "rụng, tuột ra, sót",
        "example": "髪の毛が抜ける",
        "unit": "Unit 10",
        "example_vi": "Tóc bị rụng"
    },
    {
        "id": "vocab_787",
        "kanji": "抜く",
        "furigana": "ぬく",
        "meaning": "rút ra, nhổ ra, vượt qua",
        "example": "虫歯を抜く",
        "unit": "Unit 10",
        "example_vi": "Nhổ răng sâu"
    },
    {
        "id": "vocab_788",
        "kanji": "現れる",
        "furigana": "あらわれる",
        "meaning": "xuất hiện, lộ diện",
        "example": "犯人は金を取りに現れたところを逮捕された",
        "unit": "Unit 10",
        "example_vi": "Hung thủ bị bắt ngay lúc xuất hiện để lấy tiền"
    },
    {
        "id": "vocab_789",
        "kanji": "現す",
        "furigana": "あらわす",
        "meaning": "làm lộ ra, xuất hiện",
        "example": "雲が無くなって、富士山が姿を現した",
        "unit": "Unit 10",
        "example_vi": "Mây tan đi, núi Phú Sĩ lộ rõ dáng hình"
    },
    {
        "id": "vocab_790",
        "kanji": "表れる",
        "furigana": "あらわれる",
        "meaning": "biểu hiện ra, thể hiện ra",
        "example": "彼の顔には合格した喜びが表れていた",
        "unit": "Unit 10",
        "example_vi": "Trên khuôn mặt anh ấy hiện rõ niềm vui thi đỗ"
    },
    {
        "id": "vocab_791",
        "kanji": "表す",
        "furigana": "あらわす",
        "meaning": "biểu hiện, thể hiện, diễn đạt",
        "example": "気持ちを言葉で表す",
        "unit": "Unit 10",
        "example_vi": "Diễn đạt cảm xúc bằng lời nói"
    },
    {
        "id": "vocab_792",
        "kanji": "散る",
        "furigana": "ちる",
        "meaning": "rụng, tản ra, tan tác",
        "example": "風で桜が散ってしまった",
        "unit": "Unit 10",
        "example_vi": "Hoa anh đào bị gió thổi rụng mất rồi"
    },
    {
        "id": "vocab_793",
        "kanji": "散らす",
        "furigana": "ちらす",
        "meaning": "làm rụng, thổi bay, phân tán",
        "example": "風が桜を散らしてしまった",
        "unit": "Unit 10",
        "example_vi": "Gió đã thổi rụng hết hoa anh đào"
    },
    {
        "id": "vocab_794",
        "kanji": "明ける",
        "furigana": "あける",
        "meaning": "rạng sáng, kết thúc (mùa, năm cũ)",
        "example": "夜が明ける",
        "unit": "Unit 10",
        "example_vi": "Trời rạng sáng"
    },
    {
        "id": "vocab_795",
        "kanji": "差す",
        "furigana": "さす",
        "meaning": "chiếu (nắng), che (ô), nhỏ (thuốc)",
        "example": "雨が止んで、日が差してきた",
        "unit": "Unit 10",
        "example_vi": "Mưa tạnh rồi, nắng bắt đầu chiếu xuống"
    },
    {
        "id": "vocab_796",
        "kanji": "パートナー",
        "furigana": "パートナー",
        "meaning": "đối tác, bạn đồng hành",
        "example": "",
        "unit": "Unit 11"
    },
    {
        "id": "vocab_797",
        "kanji": "リーダー",
        "furigana": "リーダー",
        "meaning": "người lãnh đạo, trưởng nhóm",
        "example": "",
        "unit": "Unit 11"
    },
    {
        "id": "vocab_798",
        "kanji": "ボランティア",
        "furigana": "ボランティア",
        "meaning": "tình nguyện, tình nguyện viên",
        "example": "",
        "unit": "Unit 11"
    },
    {
        "id": "vocab_799",
        "kanji": "コミュニケーション",
        "furigana": "コミュニケーション",
        "meaning": "giao tiếp",
        "example": "",
        "unit": "Unit 11"
    },
    {
        "id": "vocab_800",
        "kanji": "ユーモア",
        "furigana": "ユーモア",
        "meaning": "hài hước, óc hài hước",
        "example": "",
        "unit": "Unit 11"
    },
    {
        "id": "vocab_801",
        "kanji": "ショック",
        "furigana": "ショック",
        "meaning": "cú sốc, choáng váng",
        "example": "",
        "unit": "Unit 11"
    },
    {
        "id": "vocab_802",
        "kanji": "ストレス",
        "furigana": "ストレス",
        "meaning": "căng thẳng, stress",
        "example": "",
        "unit": "Unit 11"
    },
    {
        "id": "vocab_803",
        "kanji": "バランス",
        "furigana": "バランス",
        "meaning": "cân bằng, thăng bằng",
        "example": "",
        "unit": "Unit 11"
    },
    {
        "id": "vocab_804",
        "kanji": "レベル",
        "furigana": "レベル",
        "meaning": "cấp độ, trình độ",
        "example": "",
        "unit": "Unit 11"
    },
    {
        "id": "vocab_805",
        "kanji": "アップ",
        "furigana": "アップ",
        "meaning": "tăng lên, nâng cao",
        "example": "",
        "unit": "Unit 11"
    },
    {
        "id": "vocab_806",
        "kanji": "ダウン",
        "furigana": "ダウン",
        "meaning": "giảm xuống, gục ngã",
        "example": "",
        "unit": "Unit 11"
    },
    {
        "id": "vocab_807",
        "kanji": "プラス",
        "furigana": "プラス",
        "meaning": "cộng, tích cực, thêm vào",
        "example": "",
        "unit": "Unit 11"
    },
    {
        "id": "vocab_808",
        "kanji": "マイナス",
        "furigana": "マイナス",
        "meaning": "trừ, tiêu cực, bất lợi",
        "example": "",
        "unit": "Unit 11"
    },
    {
        "id": "vocab_809",
        "kanji": "イメージ",
        "furigana": "イメージ",
        "meaning": "hình ảnh, ấn tượng, hình dung",
        "example": "",
        "unit": "Unit 11"
    },
    {
        "id": "vocab_810",
        "kanji": "コンテスト",
        "furigana": "コンテスト",
        "meaning": "cuộc thi",
        "example": "",
        "unit": "Unit 11"
    },
    {
        "id": "vocab_811",
        "kanji": "マスコミ",
        "furigana": "マスコミ",
        "meaning": "truyền thông đại chúng",
        "example": "",
        "unit": "Unit 11"
    },
    {
        "id": "vocab_812",
        "kanji": "プライバシー",
        "furigana": "プライバシー",
        "meaning": "quyền riêng tư, đời tư",
        "example": "",
        "unit": "Unit 11"
    },
    {
        "id": "vocab_813",
        "kanji": "オフィス",
        "furigana": "オフィス",
        "meaning": "văn phòng",
        "example": "",
        "unit": "Unit 11"
    },
    {
        "id": "vocab_814",
        "kanji": "ルール",
        "furigana": "ルール",
        "meaning": "quy tắc, luật lệ",
        "example": "",
        "unit": "Unit 11"
    },
    {
        "id": "vocab_815",
        "kanji": "マナー",
        "furigana": "マナー",
        "meaning": "phép lịch sự, cách cư xử",
        "example": "",
        "unit": "Unit 11"
    },
    {
        "id": "vocab_816",
        "kanji": "ミス",
        "furigana": "ミス",
        "meaning": "lỗi, sai sót",
        "example": "",
        "unit": "Unit 11"
    },
    {
        "id": "vocab_817",
        "kanji": "スケジュール",
        "furigana": "スケジュール",
        "meaning": "lịch trình, kế hoạch",
        "example": "",
        "unit": "Unit 11"
    },
    {
        "id": "vocab_818",
        "kanji": "タイトル",
        "furigana": "タイトル",
        "meaning": "tiêu đề, nhan đề",
        "example": "",
        "unit": "Unit 11"
    },
    {
        "id": "vocab_819",
        "kanji": "テーマ",
        "furigana": "テーマ",
        "meaning": "chủ đề, đề tài",
        "example": "",
        "unit": "Unit 11"
    },
    {
        "id": "vocab_820",
        "kanji": "ストーリー",
        "furigana": "ストーリー",
        "meaning": "cốt truyện, câu chuyện",
        "example": "",
        "unit": "Unit 11"
    },
    {
        "id": "vocab_821",
        "kanji": "ヒット",
        "furigana": "ヒット",
        "meaning": "thành công vang dội, cú đánh",
        "example": "",
        "unit": "Unit 11"
    },
    {
        "id": "vocab_822",
        "kanji": "ブランド",
        "furigana": "ブランド",
        "meaning": "thương hiệu, nhãn hiệu",
        "example": "",
        "unit": "Unit 11"
    },
    {
        "id": "vocab_823",
        "kanji": "レンタル",
        "furigana": "レンタル",
        "meaning": "cho thuê, thuê",
        "example": "",
        "unit": "Unit 11"
    },
    {
        "id": "vocab_824",
        "kanji": "リサイクル",
        "furigana": "リサイクル",
        "meaning": "tái chế",
        "example": "",
        "unit": "Unit 11"
    },
    {
        "id": "vocab_825",
        "kanji": "ラベル",
        "furigana": "ラベル",
        "meaning": "nhãn dán, nhãn mác",
        "example": "",
        "unit": "Unit 11"
    },
    {
        "id": "vocab_826",
        "kanji": "タイプ",
        "furigana": "タイプ",
        "meaning": "kiểu, loại, mẫu người",
        "example": "",
        "unit": "Unit 11"
    },
    {
        "id": "vocab_827",
        "kanji": "スタイル",
        "furigana": "スタイル",
        "meaning": "phong cách, dáng người",
        "example": "",
        "unit": "Unit 11"
    },
    {
        "id": "vocab_828",
        "kanji": "セット",
        "furigana": "セット",
        "meaning": "bộ, cài đặt",
        "example": "",
        "unit": "Unit 11"
    },
    {
        "id": "vocab_829",
        "kanji": "ウイルス",
        "furigana": "ウイルス",
        "meaning": "virus",
        "example": "",
        "unit": "Unit 11"
    },
    {
        "id": "vocab_830",
        "kanji": "ロボット",
        "furigana": "ロボット",
        "meaning": "robot",
        "example": "",
        "unit": "Unit 11"
    },
    {
        "id": "vocab_831",
        "kanji": "エネルギー",
        "furigana": "エネルギー",
        "meaning": "năng lượng",
        "example": "",
        "unit": "Unit 11"
    },
    {
        "id": "vocab_832",
        "kanji": "デジタル",
        "furigana": "デジタル",
        "meaning": "kỹ thuật số",
        "example": "",
        "unit": "Unit 11"
    },
    {
        "id": "vocab_833",
        "kanji": "マイク",
        "furigana": "マイク",
        "meaning": "micro",
        "example": "",
        "unit": "Unit 11"
    },
    {
        "id": "vocab_834",
        "kanji": "ブレーキ",
        "furigana": "ブレーキ",
        "meaning": "phanh, thắng xe",
        "example": "",
        "unit": "Unit 11"
    },
    {
        "id": "vocab_835",
        "kanji": "ペンキ",
        "furigana": "ペンキ",
        "meaning": "sơn",
        "example": "",
        "unit": "Unit 11"
    },
    {
        "id": "vocab_836",
        "kanji": "炊ける",
        "furigana": "たける",
        "meaning": "được nấu chín (cơm)",
        "example": "ごはんがかけた",
        "unit": "Unit 11",
        "example_vi": "Cơm đã nấu chín rồi"
    },
    {
        "id": "vocab_837",
        "kanji": "炊く",
        "furigana": "たく",
        "meaning": "nấu (cơm)",
        "example": "ごはんをたく",
        "unit": "Unit 11",
        "example_vi": "Nấu cơm"
    },
    {
        "id": "vocab_838",
        "kanji": "煮える",
        "furigana": "にえる",
        "meaning": "được nấu chín, chín nhừ",
        "example": "",
        "unit": "Unit 11"
    },
    {
        "id": "vocab_839",
        "kanji": "煮る",
        "furigana": "にる",
        "meaning": "kho, hầm, ninh",
        "example": "",
        "unit": "Unit 11"
    },
    {
        "id": "vocab_840",
        "kanji": "炒める",
        "furigana": "いためる",
        "meaning": "xào",
        "example": "",
        "unit": "Unit 11"
    },
    {
        "id": "vocab_841",
        "kanji": "焼ける",
        "furigana": "やける",
        "meaning": "được nướng chín, bị cháy, rám nắng",
        "example": "よく焼けていない豚肉は食べないほうがいい",
        "unit": "Unit 11",
        "example_vi": "Không nên ăn thịt lợn chưa được nướng chín kỹ"
    },
    {
        "id": "vocab_842",
        "kanji": "焼く",
        "furigana": "やく",
        "meaning": "nướng, rán, đốt",
        "example": "フライパンでオムレツを焼く",
        "unit": "Unit 11",
        "example_vi": "Rán trứng ốp-la bằng chảo"
    },
    {
        "id": "vocab_843",
        "kanji": "ゆでる",
        "furigana": "ゆでる",
        "meaning": "luộc",
        "example": "厚い湯で卵をゆでる",
        "unit": "Unit 11",
        "example_vi": "Luộc trứng trong nước nóng"
    },
    {
        "id": "vocab_844",
        "kanji": "揚げる",
        "furigana": "あげる",
        "meaning": "chiên ngập dầu, rán",
        "example": "油揚天ぷらをあげる",
        "unit": "Unit 11",
        "example_vi": "Chiên món tempura"
    },
    {
        "id": "vocab_845",
        "kanji": "蒸す",
        "furigana": "むす",
        "meaning": "hấp, đồ, oi bức",
        "example": "雪をわかして、その湯気でギョーザをむす",
        "unit": "Unit 11",
        "example_vi": "Đun sôi tuyết lấy hơi nước để hấp bánh gyoza"
    },
    {
        "id": "vocab_846",
        "kanji": "ぐっすり",
        "furigana": "ぐっすり",
        "meaning": "ngủ say, say giấc",
        "example": "子供はぐっすり眠っていて、起こしても中々起きなかった",
        "unit": "Unit 12",
        "example_vi": "Đứa trẻ đang ngủ say, có đánh thức thế nào cũng mãi không dậy"
    },
    {
        "id": "vocab_847",
        "kanji": "きちんと",
        "furigana": "きちんと",
        "meaning": "ngay ngắn, đàng hoàng, chính xác",
        "example": "背中を真っ直ぐにして、きちんと座りなさい",
        "unit": "Unit 12",
        "example_vi": "Hãy giữ lưng thẳng và ngồi cho ngay ngắn"
    },
    {
        "id": "vocab_848",
        "kanji": "しっかり",
        "furigana": "しっかり",
        "meaning": "chắc chắn, vững vàng, đàng hoàng",
        "example": "まず基礎をしっかりと身につけることが大切だ",
        "unit": "Unit 12",
        "example_vi": "Trước hết, việc nắm vững kiến thức cơ bản một cách chắc chắn là rất quan trọng"
    },
    {
        "id": "vocab_849",
        "kanji": "はっきり",
        "furigana": "はっきり",
        "meaning": "rõ ràng, rành mạch",
        "example": "富士山がはっきり見える",
        "unit": "Unit 12",
        "example_vi": "Nhìn thấy rõ núi Phú Sĩ"
    },
    {
        "id": "vocab_850",
        "kanji": "じっと",
        "furigana": "じっと",
        "meaning": "chăm chú, đứng yên, nhẫn nhịn",
        "example": "じっと見る",
        "unit": "Unit 12",
        "example_vi": "Nhìn chăm chú"
    },
    {
        "id": "vocab_851",
        "kanji": "そっと",
        "furigana": "そっと",
        "meaning": "nhẹ nhàng, khe khẽ, lén lút",
        "example": "寝ている人を起こさないように、そっと部屋を出た",
        "unit": "Unit 12",
        "example_vi": "Tôi nhẹ nhàng rời khỏi phòng để không đánh thức người đang ngủ"
    },
    {
        "id": "vocab_852",
        "kanji": "別々に",
        "furigana": "べつべつに",
        "meaning": "riêng biệt, từng cái riêng",
        "example": "チョコレートとクッキーは別々に包んでください",
        "unit": "Unit 12",
        "example_vi": "Hãy gói riêng sô-cô-la và bánh quy giúp tôi"
    },
    {
        "id": "vocab_853",
        "kanji": "それぞれ",
        "furigana": "それぞれ",
        "meaning": "mỗi người, mỗi cái, từng cái riêng",
        "example": "皆は其れ其れ意見を言った",
        "unit": "Unit 12",
        "example_vi": "Mọi người đều đã nêu ý kiến riêng của mình"
    },
    {
        "id": "vocab_854",
        "kanji": "互いに",
        "furigana": "たがいに",
        "meaning": "lẫn nhau, cùng nhau",
        "example": "彼らは互いに励まし合って練習した",
        "unit": "Unit 12",
        "example_vi": "Họ đã động viên lẫn nhau để luyện tập"
    },
    {
        "id": "vocab_855",
        "kanji": "直接",
        "furigana": "ちょくせつ",
        "meaning": "trực tiếp, đích thân",
        "example": "新聞記者は関係者から直接話しを聞く必要がある",
        "unit": "Unit 12",
        "example_vi": "Phóng viên báo chí cần nghe câu chuyện trực tiếp từ những người có liên quan"
    },
    {
        "id": "vocab_856",
        "kanji": "本当に",
        "furigana": "ほんとうに",
        "meaning": "thực sự, thật sự",
        "example": "優勝できて、本当に嬉しい",
        "unit": "Unit 12",
        "example_vi": "Giành được chức vô địch, tôi thực sự rất vui"
    },
    {
        "id": "vocab_857",
        "kanji": "必ず",
        "furigana": "かならず",
        "meaning": "nhất định, chắc chắn",
        "example": "この書類は明日必ず出してください",
        "unit": "Unit 12",
        "example_vi": "Tài liệu này ngày mai nhất định hãy nộp nhé"
    },
    {
        "id": "vocab_858",
        "kanji": "絶対に",
        "furigana": "ぜったいに",
        "meaning": "tuyệt đối, chắc chắn",
        "example": "今年は絶対に合格するつもりだ",
        "unit": "Unit 12",
        "example_vi": "Năm nay tôi nhất định sẽ thi đỗ"
    },
    {
        "id": "vocab_859",
        "kanji": "特に",
        "furigana": "とくに",
        "meaning": "đặc biệt là",
        "example": "果物は何でも好きですが、特にメロンが好きです",
        "unit": "Unit 12",
        "example_vi": "Trái cây nào tôi cũng thích, nhưng đặc biệt thích dưa lưới"
    },
    {
        "id": "vocab_860",
        "kanji": "ただ",
        "furigana": "ただ",
        "meaning": "chỉ, đơn thuần, miễn phí",
        "example": "子供は何を聞いても、ただ泣いているだけだった",
        "unit": "Unit 12",
        "example_vi": "Đứa trẻ dù hỏi gì cũng chỉ biết khóc thôi"
    },
    {
        "id": "vocab_861",
        "kanji": "少なくとも",
        "furigana": "すくなくとも",
        "meaning": "ít nhất, tối thiểu",
        "example": "個々から駅まで歩いたら、少なくとも三十分はかかるだろう",
        "unit": "Unit 12",
        "example_vi": "Nếu đi bộ từ đây đến nhà ga thì chắc mất ít nhất 30 phút"
    },
    {
        "id": "vocab_862",
        "kanji": "決して",
        "furigana": "けっして",
        "meaning": "quyết không, tuyệt đối không",
        "example": "このことは決して他の人には言わないつもりだ",
        "unit": "Unit 12",
        "example_vi": "Chuyện này tôi quyết không nói với người khác"
    },
    {
        "id": "vocab_863",
        "kanji": "少しも",
        "furigana": "すこしも",
        "meaning": "chút nào cũng không, hoàn toàn không",
        "example": "毎日運動しているのに、少しも体重が減らない",
        "unit": "Unit 12",
        "example_vi": "Dù ngày nào cũng tập thể dục nhưng cân nặng vẫn không giảm chút nào"
    },
    {
        "id": "vocab_864",
        "kanji": "ちっとも",
        "furigana": "ちっとも",
        "meaning": "chút nào cũng không, chẳng hề",
        "example": "あの二人、付き合っているらしいよ、へえ、ちっとも知らなかった",
        "unit": "Unit 12",
        "example_vi": "Nghe nói hai người kia đang hẹn hò đấy. — Ủa vậy à, tôi chẳng biết chút nào luôn"
    },
    {
        "id": "vocab_865",
        "kanji": "全く",
        "furigana": "まったく",
        "meaning": "hoàn toàn, thật sự",
        "example": "タンさんが帰国したことを、私は全く知らなかった",
        "unit": "Unit 12",
        "example_vi": "Tôi hoàn toàn không biết việc anh Tân đã về nước"
    },
    {
        "id": "vocab_866",
        "kanji": "とても",
        "furigana": "とても",
        "meaning": "rất, vô cùng",
        "example": "このレポートはとても良く書けている",
        "unit": "Unit 12",
        "example_vi": "Báo cáo này được viết rất tốt"
    },
    {
        "id": "vocab_867",
        "kanji": "どんなに",
        "furigana": "どんなに",
        "meaning": "biết bao, đến mức nào",
        "example": "どうして連絡してくれなかったの、どんなに心配したか、分かる",
        "unit": "Unit 12",
        "example_vi": "Sao cậu không liên lạc cho tớ vậy? Cậu có biết tớ đã lo lắng đến mức nào không?"
    },
    {
        "id": "vocab_868",
        "kanji": "どうしても",
        "furigana": "どうしても",
        "meaning": "bằng mọi giá, dù thế nào cũng",
        "example": "このレポートはどうしても明日までに完成させなければならない",
        "unit": "Unit 12",
        "example_vi": "Bản báo cáo này dù thế nào cũng phải hoàn thành trước ngày mai"
    },
    {
        "id": "vocab_869",
        "kanji": "まるで",
        "furigana": "まるで",
        "meaning": "như thể, cứ như là, hoàn toàn",
        "example": "まだ五月なのに、まるで真夏のように、暑い",
        "unit": "Unit 12",
        "example_vi": "Mới tháng 5 thôi mà trời nóng cứ như giữa mùa hè vậy"
    },
    {
        "id": "vocab_870",
        "kanji": "一体",
        "furigana": "いったい",
        "meaning": "rốt cuộc, tóm lại là",
        "example": "あの人は一体何をしているのだろう",
        "unit": "Unit 12",
        "example_vi": "Rốt cuộc người kia đang làm gì vậy nhỉ?"
    },
    {
        "id": "vocab_871",
        "kanji": "別に",
        "furigana": "べつに",
        "meaning": "không hẳn là, không có gì đặc biệt, riêng",
        "example": "別に用はなかったが、声が聞きたくなって、母に電話した",
        "unit": "Unit 12",
        "example_vi": "Không có việc gì đặc biệt đâu, nhưng muốn nghe giọng mẹ nên tôi đã gọi điện cho mẹ"
    },
    {
        "id": "vocab_872",
        "kanji": "たった",
        "furigana": "たった",
        "meaning": "chỉ, chỉ có",
        "example": "五千人の会場に、たった(の)百人しかお客さんが来なかった",
        "unit": "Unit 12",
        "example_vi": "Hội trường sức chứa năm nghìn người mà chỉ có vẻn vẹn một trăm khách đến"
    },
    {
        "id": "vocab_873",
        "kanji": "ほんの",
        "furigana": "ほんの",
        "meaning": "chỉ một chút, chỉ",
        "example": "個々から、隣町まで、バスで本の五分しかかからない",
        "unit": "Unit 12",
        "example_vi": "Từ đây đến thị trấn bên cạnh đi xe buýt chỉ mất có 5 phút thôi"
    },
    {
        "id": "vocab_874",
        "kanji": "それで",
        "furigana": "それで",
        "meaning": "vì thế, cho nên",
        "example": "今朝駅で事故があった、それで、二三時間電車が遅れた",
        "unit": "Unit 12",
        "example_vi": "Sáng nay ở nhà ga xảy ra tai nạn, vì vậy tàu điện bị trễ khoảng hai ba tiếng"
    },
    {
        "id": "vocab_875",
        "kanji": "そこで",
        "furigana": "そこで",
        "meaning": "do đó, vì vậy",
        "example": "新しいパソコンが必要になった、そこで、銀行から、貯金を少し下ろすことにした",
        "unit": "Unit 12",
        "example_vi": "Tôi cần mua một chiếc máy tính mới, vì vậy tôi quyết định rút một ít tiền tiết kiệm từ ngân hàng"
    },
    {
        "id": "vocab_876",
        "kanji": "そのうえ",
        "furigana": "そのうえ",
        "meaning": "hơn nữa, ngoài ra",
        "example": "彼女は優秀な研究者だ、そのうえ、性格もいいので、皆から尊敬されている",
        "unit": "Unit 12",
        "example_vi": "Cô ấy là một nhà nghiên cứu xuất sắc, hơn nữa tính cách cũng tốt nên được mọi người kính trọng"
    },
    {
        "id": "vocab_877",
        "kanji": "また",
        "furigana": "また",
        "meaning": "lại, hơn nữa, đồng thời",
        "example": "彼は銀行員で、また、有名な作家でもある",
        "unit": "Unit 12",
        "example_vi": "Anh ấy là nhân viên ngân hàng, đồng thời cũng là một nhà văn nổi tiếng"
    },
    {
        "id": "vocab_878",
        "kanji": "または",
        "furigana": "または",
        "meaning": "hoặc là",
        "example": "この書類は黒又は青のペンで書くこと",
        "unit": "Unit 12",
        "example_vi": "Tài liệu này phải viết bằng bút đen hoặc bút xanh"
    },
    {
        "id": "vocab_879",
        "kanji": "それとも",
        "furigana": "それとも",
        "meaning": "hay là",
        "example": "コーヒーにしますか、それとも紅茶にしますか",
        "unit": "Unit 12",
        "example_vi": "Bạn dùng cà phê hay là hồng trà?"
    },
    {
        "id": "vocab_880",
        "kanji": "つまり",
        "furigana": "つまり",
        "meaning": "tức là, nói cách khác, tóm lại là",
        "example": "彼は父の姉の息子、詰まり私の従兄弟にあたる",
        "unit": "Unit 12",
        "example_vi": "Anh ấy là con trai của chị gái bố tôi, tức là anh họ của tôi"
    }
];
