import { VocabProgress } from "@/types";

/**
 * SM-2 間隔重複演算法
 * quality: 0-5（0 完全不記得、3 勉強想起、5 完美回想）
 */
export function sm2Review(prev: VocabProgress | undefined, quality: number): VocabProgress {
  const p: VocabProgress = prev ?? {
    easeFactor: 2.5,
    intervalDays: 0,
    repetitions: 0,
    nextReview: new Date().toISOString(),
  };

  let { easeFactor, intervalDays, repetitions } = p;

  if (quality >= 3) {
    if (repetitions === 0) intervalDays = 1;
    else if (repetitions === 1) intervalDays = 6;
    else intervalDays = Math.round(intervalDays * easeFactor);
    repetitions += 1;
  } else {
    repetitions = 0;
    intervalDays = 1;
  }

  easeFactor = easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));
  if (easeFactor < 1.3) easeFactor = 1.3;

  const next = new Date();
  next.setDate(next.getDate() + intervalDays);
  next.setHours(4, 0, 0, 0); // 凌晨四點換日，避免時區邊界問題

  return { easeFactor, intervalDays, repetitions, nextReview: next.toISOString() };
}

export function isDue(progress: VocabProgress | undefined): boolean {
  if (!progress) return true; // 未學過視為待復習
  return new Date(progress.nextReview).getTime() <= Date.now();
}

/** 掌握度分類：new 未學 / learning 學習中 / mastered 已掌握（重複 3 次以上且間隔 ≥ 6 天） */
export function masteryOf(progress: VocabProgress | undefined): "new" | "learning" | "mastered" {
  if (!progress) return "new";
  if (progress.repetitions >= 3 && progress.intervalDays >= 6) return "mastered";
  return "learning";
}
