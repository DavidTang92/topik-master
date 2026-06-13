"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import QuestionCard from "@/components/QuestionCard";
import { examById, sampleExamQuestions } from "@/lib/data/exams";
import { recordAnswer, recordStudy } from "@/lib/storage";
import { Question, QuestionType } from "@/types";

const TYPE_LABEL: Record<QuestionType, string> = {
  LISTENING: "聽力",
  READING: "閱讀",
  WRITING: "寫作",
};

/** 依正確率判定 TOPIK 等級（體驗版以百分比近似官方級分標準） */
function gradeOf(level: "TOPIK_I" | "TOPIK_II", pct: number): string {
  if (level === "TOPIK_I") {
    if (pct >= 70) return "2 級";
    if (pct >= 50) return "1 級";
    return "未達 1 級";
  }
  if (pct >= 87) return "6 級";
  if (pct >= 77) return "5 級";
  if (pct >= 62) return "4 級";
  if (pct >= 50) return "3 級";
  return "未達 3 級";
}

export default function ExamClient() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const exam = examById(id);
  // 進入時隨機抽一份考卷；每次重新進入（或按「再考一次」）都會重抽，所以每次都不一樣
  const [questions, setQuestions] = useState<Question[]>(() =>
    exam ? sampleExamQuestions(exam.level, exam.sampleSize) : []
  );

  const [started, setStarted] = useState(false);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [finished, setFinished] = useState(false);
  const submittedRef = useRef(false);

  const submit = useCallback(() => {
    if (submittedRef.current) return;
    submittedRef.current = true;
    for (const q of questions) {
      const sel = answers[q.id];
      recordAnswer(q.id, sel ?? -1, sel === q.answer);
    }
    if (exam) recordStudy("practice", Math.round((exam.minutes * 60 - secondsLeft) / 60) || 1);
    setFinished(true);
    window.scrollTo({ top: 0 });
  }, [answers, questions, exam, secondsLeft]);

  // 再考一次：重抽一份新考卷並重置作答狀態
  const retake = () => {
    if (!exam) return;
    setQuestions(sampleExamQuestions(exam.level, exam.sampleSize));
    setAnswers({});
    setCurrent(0);
    setSecondsLeft(0);
    setFinished(false);
    setStarted(false);
    submittedRef.current = false;
    window.scrollTo({ top: 0 });
  };

  // 計時器
  useEffect(() => {
    if (!started || finished) return;
    const t = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          clearInterval(t);
          submit();
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [started, finished, submit]);

  if (!exam) {
    return (
      <div className="py-20 text-center">
        <p className="text-slate-500">找不到這份考卷。</p>
        <button onClick={() => router.push("/practice")} className="btn-primary mt-4">
          回題庫練習
        </button>
      </div>
    );
  }

  // ─── 開始前說明頁 ───
  if (!started) {
    return (
      <div className="mx-auto max-w-xl space-y-5">
        <h1 className="text-2xl font-bold text-ink">{exam.title}</h1>
        <div className="card space-y-3 text-sm text-slate-600">
          <p>{exam.description}</p>
          <ul className="list-inside list-disc space-y-1">
            <li>考試時間 <b>{exam.minutes} 分鐘</b>，時間到自動交卷。</li>
            <li>本卷 <b>{questions.length} 題</b>，從 <b>{exam.poolSize} 題</b>題庫中隨機抽出，<b>每次進來都不一樣</b>。</li>
            <li>聽力題請點「播放音檔」聆聽（可重複播放）。</li>
            <li>交卷後顯示成績單、逐題解析與等級判定。</li>
          </ul>
        </div>
        <button
          onClick={() => {
            setSecondsLeft(exam.minutes * 60);
            setStarted(true);
          }}
          className="btn-primary w-full text-base"
        >
          開始考試 ⏱
        </button>
        <Link href="/practice" className="block text-center text-sm text-slate-400 hover:text-primary">
          ← 返回練習入口
        </Link>
      </div>
    );
  }

  // ─── 成績單 ───
  if (finished) {
    const correct = questions.filter((q) => answers[q.id] === q.answer).length;
    const pct = Math.round((correct / questions.length) * 100);
    const byType = (["LISTENING", "READING", "WRITING"] as QuestionType[])
      .map((t) => {
        const qs = questions.filter((q) => q.type === t);
        const ok = qs.filter((q) => answers[q.id] === q.answer).length;
        return { type: t, total: qs.length, ok };
      })
      .filter((r) => r.total > 0);

    return (
      <div className="space-y-6">
        <div className="card bg-gradient-to-br from-blue-50 to-white text-center">
          <p className="text-sm text-slate-500">{exam.title} · 成績單</p>
          <p className="mt-2 text-5xl font-bold text-primary">{pct}<span className="text-2xl">分</span></p>
          <p className="mt-1 text-slate-500">
            答對 {correct} / {questions.length} 題
          </p>
          <p className="mt-3 inline-block rounded-full bg-accent-light px-4 py-1.5 font-bold text-accent">
            判定等級：{gradeOf(exam.level, pct)}
          </p>
        </div>

        <div className="card">
          <h2 className="mb-3 font-bold text-ink">各科答對率</h2>
          <div className="space-y-3">
            {byType.map((r) => {
              const p = Math.round((r.ok / r.total) * 100);
              return (
                <div key={r.type}>
                  <div className="mb-1 flex justify-between text-sm">
                    <span className="text-slate-600">{TYPE_LABEL[r.type]}</span>
                    <span className="font-medium text-ink">{r.ok}/{r.total}（{p}%）</span>
                  </div>
                  <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full ${p >= 60 ? "bg-accent" : "bg-error"}`}
                      style={{ width: `${p}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <h2 className="text-lg font-bold text-ink">逐題解析</h2>
        <div className="space-y-4">
          {questions.map((q, i) => (
            <QuestionCard
              key={q.id}
              question={q}
              index={i}
              selected={answers[q.id] ?? null}
              onSelect={() => {}}
              revealed
            />
          ))}
        </div>

        <div className="flex flex-wrap gap-3">
          <button onClick={retake} className="btn-primary flex-1 !bg-accent hover:!bg-emerald-600">
            🔄 再考一次（換新題）
          </button>
          <Link href="/practice/review" className="btn-outline flex-1">前往錯題本</Link>
          <Link href="/practice" className="btn-outline flex-1">回練習入口</Link>
        </div>
      </div>
    );
  }

  // ─── 考試中 ───
  const q = questions[current];
  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const ss = String(secondsLeft % 60).padStart(2, "0");
  const urgent = secondsLeft < 120;
  const answeredCount = Object.keys(answers).length;

  return (
    <div className="space-y-4">
      {/* 計時列 */}
      <div className="sticky top-0 z-20 -mx-4 flex items-center justify-between bg-surface/95 px-4 py-3 backdrop-blur lg:top-0">
        <span className="text-sm text-slate-500">
          {exam.title} · 已作答 {answeredCount}/{questions.length}
        </span>
        <span
          className={`rounded-lg px-3 py-1 font-mono text-lg font-bold ${
            urgent ? "animate-pulse bg-error-light text-error" : "bg-white text-ink ring-1 ring-slate-200"
          }`}
        >
          ⏱ {mm}:{ss}
        </span>
      </div>

      {/* 題號導航 */}
      <div className="flex flex-wrap gap-1.5">
        {questions.map((qq, i) => (
          <button
            key={qq.id}
            onClick={() => setCurrent(i)}
            className={`h-8 w-8 rounded-lg text-xs font-semibold transition ${
              i === current
                ? "bg-primary text-white"
                : answers[qq.id] !== undefined
                ? "bg-primary-light text-primary"
                : "bg-white text-slate-400 ring-1 ring-slate-200"
            }`}
          >
            {i + 1}
          </button>
        ))}
      </div>

      <QuestionCard
        question={q}
        index={current}
        selected={answers[q.id] ?? null}
        onSelect={(choice) => setAnswers((a) => ({ ...a, [q.id]: choice }))}
        revealed={false}
        hideMeta
      />

      <div className="flex items-center justify-between gap-3">
        <button
          onClick={() => setCurrent((c) => Math.max(0, c - 1))}
          disabled={current === 0}
          className="btn-outline"
        >
          ← 上一題
        </button>
        {current < questions.length - 1 ? (
          <button onClick={() => setCurrent((c) => c + 1)} className="btn-primary">
            下一題 →
          </button>
        ) : (
          <button
            onClick={() => {
              if (
                answeredCount < questions.length &&
                !window.confirm(`還有 ${questions.length - answeredCount} 題未作答，確定交卷嗎？`)
              )
                return;
              submit();
            }}
            className="btn-primary !bg-accent hover:!bg-emerald-600"
          >
            交卷 ✓
          </button>
        )}
      </div>
    </div>
  );
}
