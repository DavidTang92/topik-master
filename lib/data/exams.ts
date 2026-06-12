import { Exam, Question, QuestionType } from "@/types";

export const EXAMS: Exam[] = [
  {
    id: "exam-t1-1",
    title: "TOPIK I 模擬試題 第 1 回",
    level: "TOPIK_I",
    year: 2026,
    session: 1,
    description: "初級（1-2 級）模擬試題：聽力 6 題 + 閱讀 6 題，體驗版計時 20 分鐘。",
    minutes: 20,
  },
  {
    id: "exam-t2-1",
    title: "TOPIK II 模擬試題 第 1 回",
    level: "TOPIK_II",
    year: 2026,
    session: 1,
    description: "中高級（3-6 級）模擬試題：聽力 5 題 + 寫作 2 題 + 閱讀 5 題，體驗版計時 25 分鐘。",
    minutes: 25,
  },
];

export const QUESTIONS: Question[] = [
  // ═════════ TOPIK I 聽力 ═════════
  {
    id: "q-t1-l1",
    examId: "exam-t1-1",
    type: "LISTENING",
    level: "TOPIK_I",
    difficulty: 1,
    content: {
      question: "請聽音檔，選出正確的回答。",
      audioScript: "이름이 뭐예요?",
    },
    options: ["네, 학생이에요.", "저는 김민수예요.", "학교에 가요.", "아니요, 없어요."],
    answer: 1,
    explanation:
      "音檔問「이름이 뭐예요?（你叫什麼名字？）」，正確回答是自我介紹姓名「저는 김민수예요.（我是金民秀。）」其他選項分別回答身分、去向與有無，皆答非所問。",
    grammarTags: ["g101"],
  },
  {
    id: "q-t1-l2",
    examId: "exam-t1-1",
    type: "LISTENING",
    level: "TOPIK_I",
    difficulty: 1,
    content: {
      question: "請聽音檔，選出對話發生的場所。",
      audioScript: "어서 오세요. 뭘 드릴까요? — 비빔밥 하나 주세요.",
    },
    options: ["醫院", "餐廳", "銀行", "圖書館"],
    answer: 1,
    explanation:
      "對話內容是「歡迎光臨，請問需要什麼？」「請給我一份拌飯。」點餐情境只會發生在餐廳（식당）。聽力中常考場所題，掌握各場所的關鍵字非常重要。",
    grammarTags: [],
  },
  {
    id: "q-t1-l3",
    examId: "exam-t1-1",
    type: "LISTENING",
    level: "TOPIK_I",
    difficulty: 2,
    content: {
      question: "請聽音檔，選出與內容相符的選項。",
      audioScript: "내일 친구하고 영화를 볼 거예요. 영화관은 학교 앞에 있어요.",
    },
    options: [
      "說話者昨天看了電影。",
      "說話者明天要和朋友看電影。",
      "電影院在車站前面。",
      "說話者一個人去看電影。",
    ],
    answer: 1,
    explanation:
      "音檔說「明天要和朋友看電影，電影院在學校前面」。「내일（明天）」「친구하고（和朋友）」是關鍵詞，因此選項 2 正確。電影院位置是「學校前」不是「車站前」。",
    grammarTags: [],
  },
  {
    id: "q-t1-l4",
    examId: "exam-t1-1",
    type: "LISTENING",
    level: "TOPIK_I",
    difficulty: 2,
    content: {
      question: "請聽對話，選出女生接下來會做的事。",
      audioScript:
        "남자: 수미 씨, 어디에 가요? — 여자: 도서관에 가요. 내일 시험이 있어서 공부해야 해요.",
    },
    options: ["去看電影", "去圖書館讀書", "去餐廳吃飯", "回家睡覺"],
    answer: 1,
    explanation:
      "女生說「도서관에 가요（我要去圖書館）」並說明原因「明天有考試必須讀書」。此題型考聽懂行動與理由，「-아서/어서」表示原因。",
    grammarTags: ["g202"],
  },
  {
    id: "q-t1-l5",
    examId: "exam-t1-1",
    type: "LISTENING",
    level: "TOPIK_I",
    difficulty: 3,
    content: {
      question: "請聽音檔，選出說話者的目的。",
      audioScript:
        "여러분, 안내 말씀 드립니다. 오늘 오후 세 시부터 다섯 시까지 수영장을 청소합니다. 이 시간에는 수영장을 이용할 수 없습니다.",
    },
    options: ["介紹游泳課程", "通知游泳池清掃時間", "宣傳新游泳池開幕", "招募清潔人員"],
    answer: 1,
    explanation:
      "廣播內容為「今天下午三點到五點清掃游泳池，此時段無法使用」，是設施公告題。「안내 말씀 드립니다（為您廣播）」是公告的固定開場，「이용할 수 없습니다（無法使用）」用到「-(으)ㄹ 수 없다」。",
    grammarTags: ["g201"],
  },
  {
    id: "q-t1-l6",
    examId: "exam-t1-1",
    type: "LISTENING",
    level: "TOPIK_I",
    difficulty: 3,
    content: {
      question: "請聽對話，選出男生為什麼遲到。",
      audioScript:
        "여자: 민호 씨, 왜 이렇게 늦었어요? — 남자: 미안해요. 버스를 잘못 타서 다시 돌아와야 했어요.",
    },
    options: ["睡過頭了", "搭錯公車", "路上塞車", "忘記約定"],
    answer: 1,
    explanation:
      "男生說「버스를 잘못 타서（因為搭錯公車）」所以必須折返。「잘못 + 動詞」表示「做錯～」，「-아서/어서」表原因，都是初級聽力高頻考點。",
    grammarTags: ["g202"],
  },

  // ═════════ TOPIK I 閱讀 ═════════
  {
    id: "q-t1-r1",
    examId: "exam-t1-1",
    type: "READING",
    level: "TOPIK_I",
    difficulty: 1,
    content: {
      question: "請選出（　）中最適合的詞語。",
      passage: "저는 매일 아침 일곱 시에 일어나요. 그리고 빵과 우유를（　）.",
    },
    options: ["마셔요", "먹어요", "봐요", "만나요"],
    answer: 1,
    explanation:
      "「麵包和牛奶」一起當受詞時用「먹다（吃）」最自然。雖然牛奶單獨出現用「마시다（喝）」，但「빵과 우유」以吃為主的動作優先。本題考「-아요/어요」變化與動詞搭配。",
    grammarTags: ["g102"],
  },
  {
    id: "q-t1-r2",
    examId: "exam-t1-1",
    type: "READING",
    level: "TOPIK_I",
    difficulty: 2,
    content: {
      question: "下列是什麼內容的告示？",
      passage: "【공지】 5월 5일은 어린이날입니다. 도서관은 쉽니다. 5월 6일에 다시 문을 엽니다.",
    },
    options: ["圖書館休館通知", "兒童節活動報名", "新書到館通知", "開放時間延長公告"],
    answer: 0,
    explanation:
      "告示寫著「5 月 5 日是兒童節，圖書館休息（쉽니다），5 月 6 日重新開門」，因此是休館通知。「쉬다（休息）」「문을 열다（開門）」是公告文常見表達。",
    grammarTags: [],
  },
  {
    id: "q-t1-r3",
    examId: "exam-t1-1",
    type: "READING",
    level: "TOPIK_I",
    difficulty: 2,
    content: {
      question: "請選出與文章內容相符的選項。",
      passage:
        "저는 지난 주말에 부산에 여행을 갔습니다. 기차를 타고 갔습니다. 바다를 보고 생선회도 먹었습니다. 아주 즐거웠습니다.",
    },
    options: [
      "我上週末去了首爾旅行。",
      "我搭飛機去釜山。",
      "我在釜山看了海、吃了生魚片。",
      "旅行很無聊。",
    ],
    answer: 2,
    explanation:
      "文章說上週末「搭火車（기차를 타고）」去釜山旅行，「看了海（바다를 보고）、吃了生魚片（생선회도 먹었습니다）」，而且「非常愉快（즐거웠습니다）」。因此選項 3 正確。",
    grammarTags: [],
  },
  {
    id: "q-t1-r4",
    examId: "exam-t1-1",
    type: "READING",
    level: "TOPIK_I",
    difficulty: 3,
    content: {
      question: "請選出（　）中最適合的句子。",
      passage:
        "저는 한국 드라마를 좋아합니다. 드라마를 보면서 한국어 공부도 할 수 있습니다. （　）그래서 단어를 공부할 때 드라마 대사를 자주 씁니다.",
    },
    options: [
      "드라마에는 새로운 단어가 많이 나옵니다.",
      "드라마는 너무 길어서 재미없습니다.",
      "저는 영화를 더 좋아합니다.",
      "한국어 공부는 어렵습니다.",
    ],
    answer: 0,
    explanation:
      "空格後說「所以背單字時常用電視劇台詞」，前面應鋪陳「電視劇中出現很多新單字」才有因果連貫。閱讀填句題要找前後文的邏輯線索，「그래서（所以）」是關鍵連接詞。",
    grammarTags: ["g201"],
  },
  {
    id: "q-t1-r5",
    examId: "exam-t1-1",
    type: "READING",
    level: "TOPIK_I",
    difficulty: 3,
    content: {
      question: "請閱讀文章，選出中心思想。",
      passage:
        "운동은 건강에 좋습니다. 하지만 갑자기 심한 운동을 하면 몸이 아플 수 있습니다. 처음에는 가벼운 운동부터 시작하는 것이 좋습니다.",
    },
    options: [
      "運動對健康不好。",
      "一開始就要做激烈運動。",
      "運動應從輕度開始循序漸進。",
      "生病時更要運動。",
    ],
    answer: 2,
    explanation:
      "文章主旨在最後一句「처음에는 가벼운 운동부터 시작하는 것이 좋습니다（一開始從輕度運動開始比較好）」。「하지만（但是）」之後通常是作者真正想說的重點，是中心思想題的解題關鍵。",
    grammarTags: [],
  },
  {
    id: "q-t1-r6",
    examId: "exam-t1-1",
    type: "READING",
    level: "TOPIK_I",
    difficulty: 3,
    content: {
      question: "請依文意排出正確順序。",
      passage:
        "(가) 그래서 약속 시간에 늦었습니다.\n(나) 어제 친구와 약속이 있었습니다.\n(다) 친구가 화를 냈지만 곧 괜찮아졌습니다.\n(라) 그런데 늦게 일어났습니다.",
    },
    options: ["나 → 라 → 가 → 다", "나 → 가 → 라 → 다", "라 → 나 → 다 → 가", "다 → 나 → 라 → 가"],
    answer: 0,
    explanation:
      "正確順序：有約定（나）→ 但是晚起（라）→ 所以遲到（가）→ 朋友生氣後來沒事（다）。排序題抓「그래서（所以）」「그런데（但是）」等連接詞與時間邏輯即可。",
    grammarTags: [],
  },

  // ═════════ TOPIK II 聽力 ═════════
  {
    id: "q-t2-l1",
    examId: "exam-t2-1",
    type: "LISTENING",
    level: "TOPIK_II",
    difficulty: 3,
    content: {
      question: "請聽對話，選出女生的中心想法。",
      audioScript:
        "남자: 요즘 너무 바빠서 운동할 시간이 없어요. — 여자: 시간이 없어도 조금씩 몸을 움직이는 게 좋아요. 건강을 잃으면 일도 할 수 없잖아요.",
    },
    options: [
      "工作比運動更重要。",
      "再忙也應該活動身體照顧健康。",
      "沒時間就不要運動。",
      "運動會妨礙工作。",
    ],
    answer: 1,
    explanation:
      "女生主張「시간이 없어도 조금씩 몸을 움직이는 게 좋아요（即使沒時間也要稍微活動身體）」，理由是「失去健康就無法工作」。中心想法題要聽出說話者的主張句，而非細節。",
    grammarTags: ["g201"],
  },
  {
    id: "q-t2-l2",
    examId: "exam-t2-1",
    type: "LISTENING",
    level: "TOPIK_II",
    difficulty: 3,
    content: {
      question: "請聽音檔，選出這是什麼類型的談話。",
      audioScript:
        "오늘부터 일주일 동안 봄맞이 할인 행사를 진행합니다. 과일은 이십 퍼센트, 채소는 삼십 퍼센트 할인됩니다. 많은 이용 바랍니다.",
    },
    options: ["天氣預報", "賣場促銷廣播", "電影介紹", "交通資訊"],
    answer: 1,
    explanation:
      "內容是「即日起一週進行迎春折扣活動，水果八折、蔬菜七折」，為賣場（마트）促銷廣播。「할인 행사（折扣活動）」「퍼센트（百分比）」是賣場廣播的關鍵詞。",
    grammarTags: [],
  },
  {
    id: "q-t2-l3",
    examId: "exam-t2-1",
    type: "LISTENING",
    level: "TOPIK_II",
    difficulty: 4,
    content: {
      question: "請聽對話，選出男生接下來會做的行動。",
      audioScript:
        "여자: 부장님, 회의 자료를 다 만들었습니다. 확인해 주시겠어요? — 남자: 네, 지금 볼게요. 아, 그런데 작년 판매 자료도 추가하는 게 좋겠어요. — 여자: 알겠습니다. 바로 찾아서 보내 드리겠습니다. — 남자: 그럼 그것까지 보고 나서 회의실로 가겠습니다.",
    },
    options: ["立刻去會議室", "先確認資料再去會議室", "重新製作會議資料", "尋找去年的銷售資料"],
    answer: 1,
    explanation:
      "男生最後說「그것까지 보고 나서 회의실로 가겠습니다（看完那份資料後再去會議室）」，所以是「先確認資料再去會議室」。尋找去年資料的人是女生，不要被混淆。",
    grammarTags: [],
  },
  {
    id: "q-t2-l4",
    examId: "exam-t2-1",
    type: "LISTENING",
    level: "TOPIK_II",
    difficulty: 4,
    content: {
      question: "請聽訪談，選出與內容相符的選項。",
      audioScript:
        "기자: 이번에 출간하신 책이 큰 인기를 얻고 있는데요, 비결이 뭐라고 생각하십니까? — 작가: 독자들이 일상에서 느끼는 감정을 솔직하게 담았기 때문인 것 같습니다. 특별한 이야기가 아니라 누구나 경험할 수 있는 이야기를 썼거든요.",
    },
    options: [
      "作家寫的是特別罕見的故事。",
      "這本書銷量不佳。",
      "作家認為書暢銷是因為真實呈現日常情感。",
      "記者不喜歡這本書。",
    ],
    answer: 2,
    explanation:
      "作家說人氣秘訣是「독자들이 일상에서 느끼는 감정을 솔직하게 담았기 때문（因為真實地呈現了讀者日常感受到的情感）」，並強調寫的是「誰都可能經歷的故事」而非特別的故事。「-기 때문이다」表示理由。",
    grammarTags: ["g302"],
  },
  {
    id: "q-t2-l5",
    examId: "exam-t2-1",
    type: "LISTENING",
    level: "TOPIK_II",
    difficulty: 5,
    content: {
      question: "請聽演講，選出說話者的態度。",
      audioScript:
        "최근 인공지능 기술이 빠르게 발전함에 따라 많은 직업이 사라질 것이라는 우려가 있습니다. 그러나 역사적으로 볼 때 기술 발전은 일자리를 없애기보다 새로운 일자리를 만들어 왔습니다. 따라서 무조건 두려워하기보다는 변화에 맞춰 준비하는 자세가 필요합니다.",
    },
    options: [
      "對 AI 發展持悲觀恐懼的態度。",
      "主張應禁止人工智慧發展。",
      "認為與其恐懼不如準備迎接變化。",
      "認為技術發展與工作無關。",
    ],
    answer: 2,
    explanation:
      "演講者先提出憂慮，再以「그러나（然而）」轉折，主張「무조건 두려워하기보다는 변화에 맞춰 준비하는 자세가 필요합니다（與其一味恐懼，更需要配合變化做好準備）」。「-(으)ㅁ에 따라（隨著～）」為高級書面文法。",
    grammarTags: ["g601"],
  },

  // ═════════ TOPIK II 寫作 ═════════
  {
    id: "q-t2-w1",
    examId: "exam-t2-1",
    type: "WRITING",
    level: "TOPIK_II",
    difficulty: 3,
    content: {
      question: "請選出最適合填入（　）的句子。",
      passage:
        "【이메일】\n제목: 동아리 모임 안내\n안녕하세요, 회원 여러분.\n이번 주 토요일에 동아리 모임이 있습니다.\n장소가 지난번과 다르니까（　）.\n그럼 토요일에 만나요.",
    },
    options: [
      "장소를 꼭 확인하시기 바랍니다",
      "지난주에 만나서 반가웠습니다",
      "모임이 취소되었습니다",
      "날씨가 좋기를 바랍니다",
    ],
    answer: 0,
    explanation:
      "前句說「場地和上次不同（장소가 지난번과 다르니까）」，後面接「請務必確認場地」最通順。寫作 51 題型考的是依上下文補完句子，注意「-(으)니까」帶出的因果關係與書信的格式語氣「-기 바랍니다」。",
    grammarTags: [],
  },
  {
    id: "q-t2-w2",
    examId: "exam-t2-1",
    type: "WRITING",
    level: "TOPIK_II",
    difficulty: 4,
    content: {
      question: "請選出最適合填入（　）的句子。",
      passage:
        "사람은 누구나 실수를（　）. 중요한 것은 실수를 한 후의 태도이다. 실수를 인정하고 같은 실수를 반복하지 않도록 노력한다면 실수는 오히려 성장의 기회가 될 수 있다.",
    },
    options: ["하기 마련이다", "할 수 없다", "하면 안 된다", "한 적이 없다"],
    answer: 0,
    explanation:
      "本文主旨為「犯錯後的態度才重要」，首句應陳述普遍道理「人難免會犯錯（실수를 하기 마련이다）」。「-기 마련이다」表示理所當然的規律，是 TOPIK II 寫作高頻文法；「오히려（反而）」呼應後文的轉折。",
    grammarTags: ["g502"],
  },

  // ═════════ TOPIK II 閱讀 ═════════
  {
    id: "q-t2-r1",
    examId: "exam-t2-1",
    type: "READING",
    level: "TOPIK_II",
    difficulty: 3,
    content: {
      question: "請選出（　）中最適合的文法。",
      passage: "그 가수는 노래를 잘（　）춤도 잘 춰서 인기가 많다.",
    },
    options: ["부를 뿐만 아니라", "부르기 때문에", "부르는 대신에", "부르자마자"],
    answer: 0,
    explanation:
      "句意為「那位歌手不僅歌唱得好，舞也跳得好，所以很受歡迎」，前後為同方向的追加說明，應使用「-(으)ㄹ 뿐만 아니라（不僅～而且～）」。",
    grammarTags: ["g401"],
  },
  {
    id: "q-t2-r2",
    examId: "exam-t2-1",
    type: "READING",
    level: "TOPIK_II",
    difficulty: 4,
    content: {
      question: "請選出這篇文章的主題。",
      passage:
        "최근 종이책 대신 전자책을 읽는 사람이 증가하고 있다. 전자책은 휴대가 편리하고 가격도 저렴하다. 그러나 여전히 종이책을 선호하는 독자도 많다. 종이를 넘기는 감촉과 책의 향기는 전자책이 줄 수 없는 경험이기 때문이다. 결국 중요한 것은 형식이 아니라 책을 읽는 행위 그 자체일 것이다.",
    },
    options: [
      "電子書終將完全取代紙本書。",
      "紙本書比電子書便宜。",
      "無論形式為何，閱讀本身才是最重要的。",
      "人們不再讀書了。",
    ],
    answer: 2,
    explanation:
      "文章比較電子書與紙本書的優點後，以「결국 중요한 것은 형식이 아니라 책을 읽는 행위 그 자체일 것이다（最終重要的不是形式，而是閱讀行為本身）」作結，此句即為主題句。議論文的主題常在「결국（最終）」之後。",
    grammarTags: [],
  },
  {
    id: "q-t2-r3",
    examId: "exam-t2-1",
    type: "READING",
    level: "TOPIK_II",
    difficulty: 4,
    content: {
      question: "請選出與文章內容相符的選項。",
      passage:
        "한 조사에 따르면 직장인의 70%가 점심시간을 휴식 시간으로 활용하지 못하는 것으로 나타났다. 업무가 많아 식사를 빨리 끝내고 다시 일하는 경우가 대부분이었다. 전문가들은 짧은 휴식이라도 꾸준히 가져야 오후 업무의 효율이 높아진다고 조언한다.",
    },
    options: [
      "七成上班族能充分利用午休時間。",
      "專家建議持續保有短暫休息以提升下午工作效率。",
      "大部分上班族午餐吃得很久。",
      "休息會降低工作效率。",
    ],
    answer: 1,
    explanation:
      "調查顯示七成上班族「無法」把午休當休息，專家建議「짧은 휴식이라도 꾸준히 가져야 오후 업무의 효율이 높아진다（即使是短暫休息也要持續保有，下午工作效率才會提高）」。「꾸준히（持續地）」是 4 級重點副詞。",
    grammarTags: [],
  },
  {
    id: "q-t2-r4",
    examId: "exam-t2-1",
    type: "READING",
    level: "TOPIK_II",
    difficulty: 5,
    content: {
      question: "請選出筆者的態度。",
      passage:
        "도시 개발이라는 이름 아래 오래된 골목과 시장이 사라지고 있다. 물론 개발이 가져오는 경제적 이익은 막대하다. 그러나 한번 사라진 공간은 다시 되돌릴 수 없다. 개발이 불가피하다면, 적어도 그 공간이 지닌 역사와 기억을 보존하려는 노력이 함께 이루어져야 할 것이다.",
    },
    options: [
      "全面反對都市開發。",
      "認為經濟利益高於一切。",
      "主張開發的同時應努力保存空間的歷史與記憶。",
      "認為老舊巷弄沒有保存價值。",
    ],
    answer: 2,
    explanation:
      "筆者承認開發利益巨大（막대하다）、開發或許不可避免（불가피하다），但主張「역사와 기억을 보존하려는 노력이 함께 이루어져야 한다（保存歷史與記憶的努力必須同時進行）」，是有條件的折衷立場，非全面反對。",
    grammarTags: [],
  },
  {
    id: "q-t2-r5",
    examId: "exam-t2-1",
    type: "READING",
    level: "TOPIK_II",
    difficulty: 5,
    content: {
      question: "請選出最適合填入（　）的內容。",
      passage:
        "인간은 사회적 동물이기에 타인의 평가에서 완전히 자유로울 수 없다. 그러나 타인의 시선을 지나치게 의식하면 정작 자신이 원하는 삶을 살기 어렵다. 남의 기준에 맞추어 사느니（　）자신만의 잣대를 세우는 것이 행복에 가까워지는 길이다.",
    },
    options: [
      "차라리 시간이 걸릴지언정",
      "결코 노력하지 않고",
      "반드시 남을 따라서",
      "어차피 포기한 채",
    ],
    answer: 0,
    explanation:
      "文意為「與其配合他人標準而活，寧可即使花時間也要建立自己的標準」。「-(으)ㄹ지언정（寧可～也～）」表示強烈讓步與決心，與「차라리（寧可）」搭配，呼應後句「자신만의 잣대（自己的標準）」。",
    grammarTags: ["g602"],
  },
];

export function examById(id: string): Exam | undefined {
  return EXAMS.find((e) => e.id === id);
}

export function questionsByExam(examId: string): Question[] {
  return QUESTIONS.filter((q) => q.examId === examId);
}

export function questionsByType(type: QuestionType): Question[] {
  return QUESTIONS.filter((q) => q.type === type);
}

export function questionById(id: string): Question | undefined {
  return QUESTIONS.find((q) => q.id === id);
}
