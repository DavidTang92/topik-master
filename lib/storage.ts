import {
  AnswerRecord,
  Profile,
  StudyEvent,
  VocabProgress,
  WrongEntry,
} from "@/types";

/**
 * localStorage 資料層
 * MVP 階段以瀏覽器本機儲存學習資料；正式版替換為 Supabase（介面保持不變即可平移）。
 */
const KEYS = {
  profile: "topik.profile",
  answers: "topik.answers",
  wrong: "topik.wrong",
  bookmarks: "topik.bookmarks",
  vocabProgress: "topik.vocabProgress",
  events: "topik.events",
} as const;

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(key, JSON.stringify(value));
}

export function todayStr(d = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

// ── 個人檔案 ──
export function getProfile(): Profile | null {
  return read<Profile | null>(KEYS.profile, null);
}
export function saveProfile(p: Profile): void {
  write(KEYS.profile, p);
}
export function clearAllData(): void {
  if (typeof window === "undefined") return;
  Object.values(KEYS).forEach((k) => window.localStorage.removeItem(k));
}

// ── 答題記錄 ──
export function getAnswers(): AnswerRecord[] {
  return read<AnswerRecord[]>(KEYS.answers, []);
}

export function recordAnswer(questionId: string, selected: number, isCorrect: boolean): void {
  const answers = getAnswers();
  answers.push({ questionId, selected, isCorrect, date: new Date().toISOString() });
  write(KEYS.answers, answers);

  const wrong = getWrongBook();
  const entry = wrong.find((w) => w.questionId === questionId);
  if (!isCorrect) {
    if (entry) {
      entry.wrongCount += 1;
      entry.lastWrongAt = new Date().toISOString();
      entry.mastered = false;
    } else {
      wrong.push({
        questionId,
        wrongCount: 1,
        lastWrongAt: new Date().toISOString(),
        mastered: false,
      });
    }
  } else if (entry && !entry.mastered) {
    entry.mastered = true; // 重練答對 → 標記已掌握
  }
  write(KEYS.wrong, wrong);
}

// ── 錯題本 ──
export function getWrongBook(): WrongEntry[] {
  return read<WrongEntry[]>(KEYS.wrong, []);
}

// ── 收藏 ──
export function getBookmarks(): string[] {
  return read<string[]>(KEYS.bookmarks, []);
}
export function toggleBookmark(questionId: string): boolean {
  const list = getBookmarks();
  const i = list.indexOf(questionId);
  if (i >= 0) list.splice(i, 1);
  else list.push(questionId);
  write(KEYS.bookmarks, list);
  return i < 0;
}

// ── 單字進度（SM-2）──
export function getVocabProgressMap(): Record<string, VocabProgress> {
  return read<Record<string, VocabProgress>>(KEYS.vocabProgress, {});
}
export function saveVocabProgress(vocabId: string, progress: VocabProgress): void {
  const map = getVocabProgressMap();
  map[vocabId] = progress;
  write(KEYS.vocabProgress, map);
}

// ── 學習時段 ──
export function getEvents(): StudyEvent[] {
  return read<StudyEvent[]>(KEYS.events, []);
}
export function recordStudy(kind: StudyEvent["kind"], minutes: number): void {
  const events = getEvents();
  events.push({ date: todayStr(), minutes, kind });
  write(KEYS.events, events);
}

// ── 統計 ──
export function streakDays(): number {
  const days = new Set(getEvents().map((e) => e.date));
  getAnswers().forEach((a) => days.add(a.date.slice(0, 10)));
  let streak = 0;
  const cursor = new Date();
  // 今天還沒學習不中斷連續紀錄，從昨天起算也成立
  if (!days.has(todayStr(cursor))) cursor.setDate(cursor.getDate() - 1);
  while (days.has(todayStr(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

export function todayMinutes(): number {
  return getEvents()
    .filter((e) => e.date === todayStr())
    .reduce((sum, e) => sum + e.minutes, 0);
}

export function accuracyOverall(): { total: number; correct: number; rate: number } {
  const answers = getAnswers();
  const correct = answers.filter((a) => a.isCorrect).length;
  return {
    total: answers.length,
    correct,
    rate: answers.length ? Math.round((correct / answers.length) * 100) : 0,
  };
}

/** 最近 N 天每日正確率（給趨勢圖用） */
export function dailyAccuracy(days = 7): { date: string; label: string; rate: number | null; count: number }[] {
  const answers = getAnswers();
  const out: { date: string; label: string; rate: number | null; count: number }[] = [];
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = todayStr(d);
    const dayAnswers = answers.filter((a) => a.date.slice(0, 10) === key);
    const correct = dayAnswers.filter((a) => a.isCorrect).length;
    out.push({
      date: key,
      label: `${d.getMonth() + 1}/${d.getDate()}`,
      rate: dayAnswers.length ? Math.round((correct / dayAnswers.length) * 100) : null,
      count: dayAnswers.length,
    });
  }
  return out;
}
