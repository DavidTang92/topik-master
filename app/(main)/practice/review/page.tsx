"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import QuestionCard from "@/components/QuestionCard";
import { questionById } from "@/lib/data/exams";
import { getWrongBook, recordAnswer, recordStudy } from "@/lib/storage";
import { Question, QuestionType, WrongEntry } from "@/types";

const TYPE_LABEL: Record<QuestionType, string> = {
  LISTENING: "聽力",
  READING: "閱讀",
  WRITING: "寫作",
};

type Filter = "ALL" | QuestionType;

export default function WrongReviewPage() {
  const [entries, setEntries] = useState<WrongEntry[]>([]);
  const [filter, setFilter] = useState<Filter>("ALL");
  const [practicing, setPracticing] = useState<Question | null>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);

  const reload = () => setEntries(getWrongBook());
  useEffect(reload, []);

  const list = useMemo(() => {
    return entries
      .map((e) => ({ entry: e, question: questionById(e.questionId) }))
      .filter((x): x is { entry: WrongEntry; question: Question } => Boolean(x.question))
      .filter((x) => filter === "ALL" || x.question.type === filter)
      .sort((a, b) => b.entry.wrongCount - a.entry.wrongCount); // 依錯誤頻率排序
  }, [entries, filter]);

  const pending = list.filter((x) => !x.entry.mastered);
  const mastered = list.filter((x) => x.entry.mastered);

  const choose = (choice: number) => {
    if (!practicing || revealed) return;
    setSelected(choice);
    recordAnswer(practicing.id, choice, choice === practicing.answer);
    recordStudy("practice", 1);
    setRevealed(true);
  };

  // ─── 重練單題畫面 ───
  if (practicing) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-ink">♻️ 錯題重練</h1>
          <button
            onClick={() => {
              setPracticing(null);
              setSelected(null);
              setRevealed(false);
              reload();
            }}
            className="text-sm text-slate-400 hover:text-primary"
          >
            ← 回錯題列表
          </button>
        </div>
        <QuestionCard
          question={practicing}
          selected={selected}
          onSelect={choose}
          revealed={revealed}
        />
        {revealed && (
          <div className="card flex items-center justify-between">
            <p className="text-sm text-slate-600">
              {selected === practicing.answer
                ? "✅ 答對了！此題已標記為「已掌握」。"
                : "❌ 再接再厲，此題會留在錯題本中。"}
            </p>
            <button
              onClick={() => {
                setPracticing(null);
                setSelected(null);
                setRevealed(false);
                reload();
              }}
              className="btn-primary"
            >
              繼續 →
            </button>
          </div>
        )}
      </div>
    );
  }

  // ─── 錯題列表 ───
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-ink">📕 錯題本</h1>
        <p className="mt-1 text-sm text-slate-500">
          依錯誤次數排序；重練答對後自動標記為已掌握。
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {(["ALL", "LISTENING", "READING", "WRITING"] as Filter[]).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${
              filter === f
                ? "bg-primary text-white"
                : "bg-white text-slate-500 ring-1 ring-slate-200 hover:ring-primary"
            }`}
          >
            {f === "ALL" ? "全部" : TYPE_LABEL[f]}
          </button>
        ))}
      </div>

      {list.length === 0 ? (
        <div className="card py-14 text-center">
          <p className="text-4xl">🎉</p>
          <p className="mt-3 text-slate-500">錯題本是空的，先去練習吧！</p>
          <Link href="/practice" className="btn-primary mt-5 inline-flex">
            前往題庫練習
          </Link>
        </div>
      ) : (
        <>
          {pending.length > 0 && (
            <section className="space-y-3">
              <h2 className="font-bold text-ink">待重練（{pending.length}）</h2>
              {pending.map(({ entry, question }) => (
                <div key={entry.questionId} className="card flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <div className="mb-1 flex flex-wrap gap-2">
                      <span className="chip bg-primary-light text-primary">
                        {TYPE_LABEL[question.type]}
                      </span>
                      <span className="chip bg-error-light text-error">
                        答錯 {entry.wrongCount} 次
                      </span>
                    </div>
                    <p className="truncate text-sm text-slate-600">{question.content.question}</p>
                  </div>
                  <button onClick={() => setPracticing(question)} className="btn-primary shrink-0 !px-4 !py-2 text-sm">
                    重練
                  </button>
                </div>
              ))}
            </section>
          )}
          {mastered.length > 0 && (
            <section className="space-y-3">
              <h2 className="font-bold text-slate-400">已掌握（{mastered.length}）</h2>
              {mastered.map(({ entry, question }) => (
                <div
                  key={entry.questionId}
                  className="card flex items-center justify-between gap-4 opacity-70"
                >
                  <div className="min-w-0">
                    <div className="mb-1 flex flex-wrap gap-2">
                      <span className="chip bg-accent-light text-accent">✓ 已掌握</span>
                      <span className="chip bg-slate-100 text-slate-500">
                        {TYPE_LABEL[question.type]}
                      </span>
                    </div>
                    <p className="truncate text-sm text-slate-500">{question.content.question}</p>
                  </div>
                  <button onClick={() => setPracticing(question)} className="btn-outline shrink-0 !px-4 !py-2 text-sm">
                    再練
                  </button>
                </div>
              ))}
            </section>
          )}
        </>
      )}
    </div>
  );
}
