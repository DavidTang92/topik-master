export type QuestionType = "LISTENING" | "READING" | "WRITING";
export type ExamLevel = "TOPIK_I" | "TOPIK_II";

export interface Question {
  id: string;
  examId: string;
  type: QuestionType;
  level: ExamLevel;
  difficulty: number; // 1-5
  content: {
    question: string; // 題目敘述（中文指示）
    passage?: string; // 閱讀文章（韓文）
    audioScript?: string; // 聽力稿（韓文，以 TTS 播放）
  };
  options: string[];
  answer: number; // 正確選項 index
  explanation: string;
  grammarTags: string[]; // 關聯文法點 id
}

export interface Exam {
  id: string;
  title: string;
  level: ExamLevel;
  year: number;
  session: number;
  description: string;
  minutes: number; // 體驗版考試時間（分鐘）
  poolSize: number; // 題庫總題數
  sampleSize: number; // 每次模擬考隨機抽出的題數
}

export type PartOfSpeech =
  | "名詞"
  | "動詞"
  | "形容詞"
  | "副詞"
  | "助詞"
  | "連接詞"
  | "數詞"
  | "代名詞";

export interface VocabWord {
  id: string;
  korean: string;
  chinese: string;
  romanization: string;
  partOfSpeech: PartOfSpeech;
  level: number; // 1-6
  example: { ko: string; zh: string };
}

export interface GrammarPoint {
  id: string;
  title: string; // 例如 -(으)ㄹ 수 있다
  level: number; // 1-6
  structure: string; // 結構公式
  explanation: string;
  examples: { ko: string; zh: string }[];
  mistakes: string; // 常見錯誤
}

export interface ListeningExercise {
  id: string;
  title: string;
  level: ExamLevel;
  description: string;
  sentences: { ko: string; zh: string }[];
}

/** SM-2 單字進度 */
export interface VocabProgress {
  easeFactor: number;
  intervalDays: number;
  repetitions: number;
  nextReview: string; // ISO date
}

export interface AnswerRecord {
  questionId: string;
  selected: number;
  isCorrect: boolean;
  date: string; // ISO
}

export interface WrongEntry {
  questionId: string;
  wrongCount: number;
  lastWrongAt: string;
  mastered: boolean;
}

export interface StudyEvent {
  date: string; // YYYY-MM-DD
  minutes: number;
  kind: "practice" | "vocabulary" | "listening" | "grammar";
}

export interface Profile {
  displayName: string;
  email: string;
  targetLevel: number; // 1-6
  dailyGoal: number; // 分鐘
}
