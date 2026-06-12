import { VocabWord } from "@/types";

export const VOCABULARY: VocabWord[] = [
  // ───── 1 級 ─────
  { id: "v101", korean: "학교", chinese: "學校", romanization: "hakgyo", partOfSpeech: "名詞", level: 1, example: { ko: "저는 학교에 가요.", zh: "我去學校。" } },
  { id: "v102", korean: "친구", chinese: "朋友", romanization: "chingu", partOfSpeech: "名詞", level: 1, example: { ko: "친구를 만나요.", zh: "和朋友見面。" } },
  { id: "v103", korean: "먹다", chinese: "吃", romanization: "meokda", partOfSpeech: "動詞", level: 1, example: { ko: "아침을 먹어요.", zh: "吃早餐。" } },
  { id: "v104", korean: "가다", chinese: "去", romanization: "gada", partOfSpeech: "動詞", level: 1, example: { ko: "회사에 가요.", zh: "去公司。" } },
  { id: "v105", korean: "좋다", chinese: "好", romanization: "jota", partOfSpeech: "形容詞", level: 1, example: { ko: "날씨가 좋아요.", zh: "天氣很好。" } },
  { id: "v106", korean: "물", chinese: "水", romanization: "mul", partOfSpeech: "名詞", level: 1, example: { ko: "물을 마셔요.", zh: "喝水。" } },
  { id: "v107", korean: "사람", chinese: "人", romanization: "saram", partOfSpeech: "名詞", level: 1, example: { ko: "저 사람은 누구예요?", zh: "那個人是誰？" } },
  { id: "v108", korean: "오늘", chinese: "今天", romanization: "oneul", partOfSpeech: "名詞", level: 1, example: { ko: "오늘은 금요일이에요.", zh: "今天是星期五。" } },

  // ───── 2 級 ─────
  { id: "v201", korean: "약속", chinese: "約定、約會", romanization: "yaksok", partOfSpeech: "名詞", level: 2, example: { ko: "친구하고 약속이 있어요.", zh: "我和朋友有約。" } },
  { id: "v202", korean: "준비하다", chinese: "準備", romanization: "junbihada", partOfSpeech: "動詞", level: 2, example: { ko: "시험을 준비하고 있어요.", zh: "正在準備考試。" } },
  { id: "v203", korean: "늦다", chinese: "遲、晚", romanization: "neutda", partOfSpeech: "形容詞", level: 2, example: { ko: "수업에 늦었어요.", zh: "上課遲到了。" } },
  { id: "v204", korean: "여행", chinese: "旅行", romanization: "yeohaeng", partOfSpeech: "名詞", level: 2, example: { ko: "부산으로 여행을 가요.", zh: "去釜山旅行。" } },
  { id: "v205", korean: "벌써", chinese: "已經", romanization: "beolsseo", partOfSpeech: "副詞", level: 2, example: { ko: "벌써 12시예요.", zh: "已經十二點了。" } },
  { id: "v206", korean: "빌리다", chinese: "借", romanization: "billida", partOfSpeech: "動詞", level: 2, example: { ko: "도서관에서 책을 빌렸어요.", zh: "在圖書館借了書。" } },
  { id: "v207", korean: "건강", chinese: "健康", romanization: "geongang", partOfSpeech: "名詞", level: 2, example: { ko: "건강이 제일 중요해요.", zh: "健康最重要。" } },
  { id: "v208", korean: "특히", chinese: "特別、尤其", romanization: "teukhi", partOfSpeech: "副詞", level: 2, example: { ko: "과일을 좋아해요. 특히 사과를 좋아해요.", zh: "我喜歡水果，尤其喜歡蘋果。" } },

  // ───── 3 級 ─────
  { id: "v301", korean: "경험", chinese: "經驗", romanization: "gyeongheom", partOfSpeech: "名詞", level: 3, example: { ko: "아르바이트 경험이 있어요?", zh: "你有打工的經驗嗎？" } },
  { id: "v302", korean: "결정하다", chinese: "決定", romanization: "gyeoljeonghada", partOfSpeech: "動詞", level: 3, example: { ko: "유학을 가기로 결정했어요.", zh: "決定去留學了。" } },
  { id: "v303", korean: "갑자기", chinese: "突然", romanization: "gapjagi", partOfSpeech: "副詞", level: 3, example: { ko: "갑자기 비가 내렸어요.", zh: "突然下雨了。" } },
  { id: "v304", korean: "환경", chinese: "環境", romanization: "hwangyeong", partOfSpeech: "名詞", level: 3, example: { ko: "환경을 보호해야 해요.", zh: "必須保護環境。" } },
  { id: "v305", korean: "익숙하다", chinese: "熟悉、習慣", romanization: "iksukhada", partOfSpeech: "形容詞", level: 3, example: { ko: "한국 생활에 익숙해졌어요.", zh: "已經習慣韓國的生活了。" } },
  { id: "v306", korean: "줄이다", chinese: "減少", romanization: "jurida", partOfSpeech: "動詞", level: 3, example: { ko: "쓰레기를 줄여야 합니다.", zh: "必須減少垃圾。" } },
  { id: "v307", korean: "관심", chinese: "關心、興趣", romanization: "gwansim", partOfSpeech: "名詞", level: 3, example: { ko: "한국 문화에 관심이 많아요.", zh: "對韓國文化很有興趣。" } },
  { id: "v308", korean: "무료", chinese: "免費", romanization: "muryo", partOfSpeech: "名詞", level: 3, example: { ko: "입장료는 무료입니다.", zh: "入場費是免費的。" } },

  // ───── 4 級 ─────
  { id: "v401", korean: "성취감", chinese: "成就感", romanization: "seongchwigam", partOfSpeech: "名詞", level: 4, example: { ko: "목표를 이루면 성취감을 느껴요.", zh: "達成目標就會感到成就感。" } },
  { id: "v402", korean: "분석하다", chinese: "分析", romanization: "bunseokhada", partOfSpeech: "動詞", level: 4, example: { ko: "자료를 분석한 결과를 발표했다.", zh: "發表了分析資料的結果。" } },
  { id: "v403", korean: "오히려", chinese: "反而", romanization: "ohiryeo", partOfSpeech: "副詞", level: 4, example: { ko: "약을 먹었는데 오히려 더 아파요.", zh: "吃了藥反而更痛。" } },
  { id: "v404", korean: "효과적", chinese: "有效的", romanization: "hyogwajeok", partOfSpeech: "名詞", level: 4, example: { ko: "반복 학습이 효과적인 방법이다.", zh: "反覆學習是有效的方法。" } },
  { id: "v405", korean: "증가하다", chinese: "增加", romanization: "jeunggahada", partOfSpeech: "動詞", level: 4, example: { ko: "1인 가구가 증가하고 있다.", zh: "單人家庭正在增加。" } },
  { id: "v406", korean: "부담", chinese: "負擔", romanization: "budam", partOfSpeech: "名詞", level: 4, example: { ko: "등록금이 큰 부담이 된다.", zh: "學費成為很大的負擔。" } },
  { id: "v407", korean: "꾸준히", chinese: "持續地、不懈地", romanization: "kkujunhi", partOfSpeech: "副詞", level: 4, example: { ko: "꾸준히 운동하면 건강해진다.", zh: "持續運動就會變健康。" } },
  { id: "v408", korean: "개선하다", chinese: "改善", romanization: "gaeseonhada", partOfSpeech: "動詞", level: 4, example: { ko: "근무 환경을 개선해야 한다.", zh: "必須改善工作環境。" } },

  // ───── 5 級 ─────
  { id: "v501", korean: "타협", chinese: "妥協", romanization: "tahyeop", partOfSpeech: "名詞", level: 5, example: { ko: "양측은 타협점을 찾지 못했다.", zh: "雙方未能找到妥協點。" } },
  { id: "v502", korean: "유발하다", chinese: "引發", romanization: "yubalhada", partOfSpeech: "動詞", level: 5, example: { ko: "스트레스는 질병을 유발할 수 있다.", zh: "壓力可能引發疾病。" } },
  { id: "v503", korean: "막대하다", chinese: "巨大的", romanization: "makdaehada", partOfSpeech: "形容詞", level: 5, example: { ko: "태풍으로 막대한 피해를 입었다.", zh: "因颱風遭受巨大損失。" } },
  { id: "v504", korean: "여론", chinese: "輿論", romanization: "yeoron", partOfSpeech: "名詞", level: 5, example: { ko: "여론 조사 결과가 발표되었다.", zh: "輿論調查結果公布了。" } },
  { id: "v505", korean: "기여하다", chinese: "貢獻", romanization: "giyeohada", partOfSpeech: "動詞", level: 5, example: { ko: "경제 발전에 크게 기여했다.", zh: "對經濟發展做出很大貢獻。" } },
  { id: "v506", korean: "비롯하다", chinese: "包括、以…為首", romanization: "birothada", partOfSpeech: "動詞", level: 5, example: { ko: "서울을 비롯한 대도시의 집값이 올랐다.", zh: "以首爾為首的大城市房價上漲了。" } },
  { id: "v507", korean: "절차", chinese: "程序、手續", romanization: "jeolcha", partOfSpeech: "名詞", level: 5, example: { ko: "비자 신청 절차가 복잡하다.", zh: "簽證申請程序很複雜。" } },
  { id: "v508", korean: "다소", chinese: "多少、稍微", romanization: "daso", partOfSpeech: "副詞", level: 5, example: { ko: "물가가 다소 안정되었다.", zh: "物價稍微穩定了。" } },

  // ───── 6 級 ─────
  { id: "v601", korean: "패러다임", chinese: "典範、範式", romanization: "paereodaim", partOfSpeech: "名詞", level: 6, example: { ko: "디지털 시대의 새로운 패러다임이 등장했다.", zh: "數位時代的新典範出現了。" } },
  { id: "v602", korean: "전락하다", chinese: "淪落", romanization: "jeollakhada", partOfSpeech: "動詞", level: 6, example: { ko: "한때 번영했던 도시가 폐허로 전락했다.", zh: "曾經繁榮的城市淪為廢墟。" } },
  { id: "v603", korean: "고질적", chinese: "痼疾的、根深蒂固的", romanization: "gojiljeok", partOfSpeech: "名詞", level: 6, example: { ko: "교통 체증은 이 도시의 고질적인 문제다.", zh: "交通堵塞是這座城市的痼疾。" } },
  { id: "v604", korean: "함양하다", chinese: "涵養、培養", romanization: "hamyanghada", partOfSpeech: "動詞", level: 6, example: { ko: "독서는 사고력을 함양하는 데 도움이 된다.", zh: "閱讀有助於培養思考能力。" } },
  { id: "v605", korean: "불가피하다", chinese: "不可避免的", romanization: "bulgapihada", partOfSpeech: "形容詞", level: 6, example: { ko: "구조 조정이 불가피한 상황이다.", zh: "結構調整已是不可避免的情況。" } },
  { id: "v606", korean: "양극화", chinese: "兩極化", romanization: "yanggeukhwa", partOfSpeech: "名詞", level: 6, example: { ko: "소득 양극화가 심화되고 있다.", zh: "所得兩極化正在加劇。" } },
  { id: "v607", korean: "잣대", chinese: "標準、尺度", romanization: "jatdae", partOfSpeech: "名詞", level: 6, example: { ko: "하나의 잣대로 모든 것을 평가할 수 없다.", zh: "不能用單一標準評價所有事物。" } },
  { id: "v608", korean: "도모하다", chinese: "謀求", romanization: "domohada", partOfSpeech: "動詞", level: 6, example: { ko: "회원 간의 친목을 도모하는 행사가 열렸다.", zh: "舉辦了增進會員情誼的活動。" } },
];

export function vocabByLevel(level: number): VocabWord[] {
  return VOCABULARY.filter((v) => v.level === level);
}

export function vocabById(id: string): VocabWord | undefined {
  return VOCABULARY.find((v) => v.id === id);
}
