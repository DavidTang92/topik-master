"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import QuestionCard from "@/components/QuestionCard";
import { questionsByType } from "@/lib/data/exams";
import { recordAnswer, recordStudy } from "@/lib/storage";
import { QuestionType } from "@/types";

const TYPE_MAP: Record<string, { type: QuestionType; label: string; icon: string }> = {
  listening: { type: "LISTENING", label: "聽力理解", icon: "🎧" },
  reading: { type: "READING", label: "閱讀理解", icon: "📖" },
  writing: { type: "WRITING", label: "寫作", icon: "✍️" },
};

type DifficultyFilter = "all" | "easy" | "mid" | "hard";

export default function TopicClient() {
  const { type: typeParam } = useParams<{ type: string }>();
  const router = useRouter();
  const meta = TYPE_MAP[typeParam];

  const [difficulty, setDifficulty] = useState<DifficultyFilter>("all");
  const [round, setRound] = useState(0);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [score, setScore] = useState({ ok: 0, total: 0 });

  // 每輪隨機抽最多 10 題，且每次（換難度或再練一輪）都重新打亂
  const questions = useMemo(() => {
    if (!meta) return [];
    let qs = questionsByType(meta.type);
    if (difficulty === "easy") qs = qs.filter((q) => q.difficulty <= 2);
    if (difficulty === "mid") qs = qs.filter((q) => q.difficulty === 3);
    if (difficulty === "hard") qs = qs.filter((q) => q.difficulty >= 4);
    const shuffled = [...qs];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled.slice(0, 10);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [meta, difficulty, round]);

  if (!meta) {
    return (
      <div className="py-20 text-center">
        <p className="text-slate-500">無效的練習類型。</p>
        <button onClick={() => router.push("/practice")} className="btn-primary mt-4">
          回題庫練習
        </button>
      </div>
    );
  }

  const q = questions[current];
  const done = current >= questions.length;

  const choose = (choice: number) => {
    if (revealed || !q) return;
    setSelected(choice);
    const ok = choice === q.answer;
    recordAnswer(q.id, choice, ok);
    setScore((s) => ({ ok: s.ok + (ok ? 1 : 0), total: s.total + 1 }));
    setRevealed(true);
  };

  const next = () => {
    setSelected(null);
    setRevealed(false);
    setCurrent((c) => c + 1);
    if (current + 1 >= questions.length) recordStudy("practice", Math.max(1, questions.length));
  };

  const resetWith = (d: DifficultyFilter) => {
    setDifficulty(d);
    setRound((r) => r + 1);
    setCurrent(0);
    setSelected(null);
    setRevealed(false);
    setScore({ ok: 0, total: 0 });
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-ink">
          {meta.icon} {meta.label}專項練習
        </h1>
        <Link href="/practice" className="text-sm text-slate-400 hover:text-primary">
          ← 返回
        </Link>
      </div>

      {/* 難度篩選 */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-sm text-slate-500">難度：</span>
        {(
          [
            ["all", "全部"],
            ["easy", "初級 ★~★★"],
            ["mid", "中級 ★★★"],
            ["hard", "高級 ★★★★+"],
          ] as [DifficultyFilter, string][]
        ).map(([d, label]) => (
          <button
            key={d}
            onClick={() => resetWith(d)}
            className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${
              difficulty === d
                ? "bg-primary text-white"
                : "bg-white text-slate-500 ring-1 ring-slate-200 hover:ring-primary"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {questions.length === 0 ? (
        <div className="card py-12 text-center text-slate-400">此難度目前沒有題目。</div>
      ) : done ? (
        <div className="card bg-gradient-to-br from-emerald-50 to-white py-10 text-center">
          <p className="text-4xl">🎉</p>
          <h2 className="mt-3 text-xl font-bold text-ink">本輪練習完成！</h2>
          <p className="mt-1 text-slate-500">
            答對 {score.ok} / {score.total} 題（
            {score.total ? Math.round((score.ok / score.total) * 100) : 0}%）
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <button onClick={() => resetWith(difficulty)} className="btn-outline">
              再練一輪
            </button>
            <Link href="/practice/review" className="btn-primary">
              查看錯題本 →
            </Link>
          </div>
        </div>
      ) : (
        <>
          <p className="text-sm text-slate-500">
            第 {current + 1} / {questions.length} 題 · 答錯立即顯示解析與相關文法
          </p>
          <QuestionCard
            question={q}
            selected={selected}
            onSelect={choose}
            revealed={revealed}
          />
          {revealed && (
            <button onClick={next} className="btn-primary w-full">
              {current + 1 < questions.length ? "下一題 →" : "完成練習 ✓"}
            </button>
          )}
        </>
      )}
    </div>
  );
}
