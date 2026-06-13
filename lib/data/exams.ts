import { Exam, ExamLevel, Question, QuestionType } from "@/types";
import { GRAMMAR } from "./grammar";
import { TOPIK1_A } from "./questions/topik1a";
import { TOPIK1_B } from "./questions/topik1b";
import { TOPIK2_A } from "./questions/topik2a";
import { TOPIK2_B } from "./questions/topik2b";

// 所有題目集合（TOPIK I 100 題 + TOPIK II 100 題）
const ALL_QUESTIONS: Question[] = [
  ...TOPIK1_A,
  ...TOPIK1_B,
  ...TOPIK2_A,
  ...TOPIK2_B,
];

// 過濾掉不存在的文法標籤（資料防呆，避免連到不存在的文法頁）
const grammarIds = new Set(GRAMMAR.map((g) => g.id));
for (const q of ALL_QUESTIONS) {
  q.grammarTags = q.grammarTags.filter((t) => grammarIds.has(t));
}

export const QUESTIONS: Question[] = ALL_QUESTIONS;

const T1_COUNT = QUESTIONS.filter((q) => q.level === "TOPIK_I").length;
const T2_COUNT = QUESTIONS.filter((q) => q.level === "TOPIK_II").length;

// 模擬考「卷」改為題庫模板：每次進入時從題庫隨機抽題，所以每次都不一樣
export const EXAMS: Exam[] = [
  {
    id: "exam-t1",
    title: "TOPIK I 模擬考",
    level: "TOPIK_I",
    year: 2026,
    session: 1,
    description: `初級（1-2 級）題庫共 ${T1_COUNT} 題，每次隨機抽 20 題組成一份考卷，含聽力與閱讀。`,
    minutes: 25,
    poolSize: T1_COUNT,
    sampleSize: 20,
  },
  {
    id: "exam-t2",
    title: "TOPIK II 模擬考",
    level: "TOPIK_II",
    year: 2026,
    session: 1,
    description: `中高級（3-6 級）題庫共 ${T2_COUNT} 題，每次隨機抽 25 題組成一份考卷，含聽力、寫作與閱讀。`,
    minutes: 35,
    poolSize: T2_COUNT,
    sampleSize: 25,
  },
];

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function examById(id: string): Exam | undefined {
  return EXAMS.find((e) => e.id === id);
}

export function questionsByLevel(level: ExamLevel): Question[] {
  return QUESTIONS.filter((q) => q.level === level);
}

/** 從某級題庫隨機抽出一份考卷（每次呼叫順序與內容皆不同） */
export function sampleExamQuestions(level: ExamLevel, count: number): Question[] {
  const pool = questionsByLevel(level);
  return shuffle(pool).slice(0, Math.min(count, pool.length));
}

export function questionsByType(type: QuestionType): Question[] {
  return QUESTIONS.filter((q) => q.type === type);
}

export function questionById(id: string): Question | undefined {
  return QUESTIONS.find((q) => q.id === id);
}
