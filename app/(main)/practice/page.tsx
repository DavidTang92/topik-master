"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { EXAMS, QUESTIONS } from "@/lib/data/exams";
import { getWrongBook } from "@/lib/storage";

const TOPICS = [
  { type: "LISTENING", label: "聽力理解", icon: "🎧", desc: "對話、廣播、演講題型" },
  { type: "READING", label: "閱讀理解", icon: "📖", desc: "填空、排序、主旨題型" },
  { type: "WRITING", label: "寫作", icon: "✍️", desc: "句子補完題型（51-52 題）" },
] as const;

export default function PracticePage() {
  const [wrongCount, setWrongCount] = useState(0);
  useEffect(() => {
    setWrongCount(getWrongBook().filter((w) => !w.mastered).length);
  }, []);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-ink">題庫練習</h1>
        <p className="mt-1 text-sm text-slate-500">選擇練習模式開始備考。</p>
      </div>

      {/* 模擬考試 */}
      <section>
        <h2 className="mb-3 text-lg font-bold text-ink">🕐 模擬考試模式</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {EXAMS.map((exam) => {
            return (
              <div key={exam.id} className="card flex flex-col">
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <span
                    className={`chip ${
                      exam.level === "TOPIK_I"
                        ? "bg-accent-light text-accent"
                        : "bg-primary-light text-primary"
                    }`}
                  >
                    {exam.level === "TOPIK_I" ? "TOPIK I 初級" : "TOPIK II 中高級"}
                  </span>
                  <span className="chip bg-slate-100 text-slate-500">題庫 {exam.poolSize} 題</span>
                  <span className="chip bg-accent-light text-accent">每次抽 {exam.sampleSize} 題</span>
                  <span className="chip bg-warning-light text-warning">⏱ {exam.minutes} 分鐘</span>
                </div>
                <h3 className="font-bold text-ink">{exam.title}</h3>
                <p className="mb-4 mt-1 flex-1 text-sm text-slate-500">{exam.description}</p>
                <Link href={`/practice/exam/${exam.id}`} className="btn-primary w-full">
                  開始模擬考 →
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* 專項練習 */}
      <section>
        <h2 className="mb-3 text-lg font-bold text-ink">🎯 專項練習模式</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {TOPICS.map((t) => {
            const count = QUESTIONS.filter((q) => q.type === t.type).length;
            return (
              <Link
                key={t.type}
                href={`/practice/topic/${t.type.toLowerCase()}`}
                className="card transition hover:border-primary"
              >
                <div className="mb-2 text-3xl">{t.icon}</div>
                <h3 className="font-bold text-ink">{t.label}</h3>
                <p className="mt-1 text-xs text-slate-500">{t.desc}</p>
                <p className="mt-3 text-xs font-medium text-primary">{count} 題 · 答錯立即看解析</p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 錯題重練 */}
      <section>
        <h2 className="mb-3 text-lg font-bold text-ink">♻️ 錯題重練模式</h2>
        <Link
          href="/practice/review"
          className="card flex items-center justify-between transition hover:border-primary"
        >
          <div className="flex items-center gap-4">
            <span className="text-3xl">📕</span>
            <div>
              <h3 className="font-bold text-ink">我的錯題本</h3>
              <p className="text-sm text-slate-500">
                {wrongCount > 0
                  ? `目前有 ${wrongCount} 題待重練，重練答對後自動標記掌握。`
                  : "目前沒有待重練的錯題，繼續保持！"}
              </p>
            </div>
          </div>
          <span className="text-primary">→</span>
        </Link>
      </section>
    </div>
  );
}
