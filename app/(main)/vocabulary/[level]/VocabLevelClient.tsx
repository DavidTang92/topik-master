"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { vocabByLevel } from "@/lib/data/vocabulary";
import { getVocabProgressMap, saveVocabProgress, recordStudy } from "@/lib/storage";
import { masteryOf, sm2Review } from "@/lib/srs";
import { speakKorean } from "@/lib/speech";
import { VocabWord } from "@/types";

type Mode = "list" | "cards" | "quiz";

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function VocabLevelClient() {
  const { level: levelParam } = useParams<{ level: string }>();
  const router = useRouter();
  const level = Number(levelParam);
  const words = useMemo(() => vocabByLevel(level), [level]);

  const [mode, setMode] = useState<Mode>("list");

  if (!words.length) {
    return (
      <div className="py-20 text-center">
        <p className="text-slate-500">此等級目前沒有單字。</p>
        <button onClick={() => router.push("/vocabulary")} className="btn-primary mt-4">
          回單字學習
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-ink">TOPIK {level} 級單字</h1>
        <Link href="/vocabulary" className="text-sm text-slate-400 hover:text-primary">
          ← 返回
        </Link>
      </div>

      <div className="flex gap-2">
        {(
          [
            ["list", "📋 單字列表"],
            ["cards", "🃏 卡片學習"],
            ["quiz", "✅ 單字測驗"],
          ] as [Mode, string][]
        ).map(([m, label]) => (
          <button
            key={m}
            onClick={() => setMode(m)}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
              mode === m
                ? "bg-primary text-white"
                : "bg-white text-slate-500 ring-1 ring-slate-200 hover:ring-primary"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {mode === "list" && <WordList words={words} />}
      {mode === "cards" && <FlashCards words={words} />}
      {mode === "quiz" && <Quiz words={words} />}
    </div>
  );
}

// ─── 單字列表 ───
function WordList({ words }: { words: VocabWord[] }) {
  const progressMap = typeof window !== "undefined" ? getVocabProgressMap() : {};
  return (
    <div className="space-y-3">
      {words.map((w) => {
        const mastery = masteryOf(progressMap[w.id]);
        return (
          <div key={w.id} className="card">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => speakKorean(w.korean)}
                    className="font-kr text-xl font-bold text-ink hover:text-primary"
                    title="點擊發音"
                  >
                    {w.korean} 🔉
                  </button>
                  <span className="text-sm text-slate-400">[{w.romanization}]</span>
                  <span className="chip bg-slate-100 text-slate-500">{w.partOfSpeech}</span>
                  {mastery === "mastered" && (
                    <span className="chip bg-accent-light text-accent">✓ 已掌握</span>
                  )}
                  {mastery === "learning" && (
                    <span className="chip bg-warning-light text-warning">學習中</span>
                  )}
                </div>
                <p className="mt-1 font-medium text-slate-700">{w.chinese}</p>
                <p className="mt-2 font-kr text-sm text-slate-500">
                  {w.example.ko}
                  <span className="ml-2 font-tc text-slate-400">{w.example.zh}</span>
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ─── 翻轉卡片（含 SM-2 評分） ───
function FlashCards({ words }: { words: VocabWord[] }) {
  const [order] = useState(() => shuffle(words));
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const done = index >= order.length;

  const rate = (quality: number) => {
    const w = order[index];
    const prev = getVocabProgressMap()[w.id];
    saveVocabProgress(w.id, sm2Review(prev, quality));
    setFlipped(false);
    setIndex((i) => i + 1);
    if (index + 1 >= order.length) recordStudy("vocabulary", Math.max(1, Math.round(order.length / 4)));
  };

  if (done) {
    return (
      <div className="card py-12 text-center">
        <p className="text-4xl">🎉</p>
        <h2 className="mt-3 text-xl font-bold text-ink">本輪卡片學習完成！</h2>
        <p className="mt-1 text-sm text-slate-500">
          系統已依你的回饋（SM-2）排定每個單字的下次復習時間。
        </p>
        <Link href="/vocabulary/review" className="btn-primary mt-5 inline-flex">
          前往復習佇列 →
        </Link>
      </div>
    );
  }

  const w = order[index];
  return (
    <div className="space-y-4">
      <p className="text-center text-sm text-slate-400">
        {index + 1} / {order.length} · 點擊卡片翻面
      </p>
      <div
        className={`flip-card mx-auto h-64 max-w-md cursor-pointer ${flipped ? "flipped" : ""}`}
        onClick={() => setFlipped((f) => !f)}
      >
        <div className="flip-inner relative h-full w-full">
          {/* 正面：韓文 */}
          <div className="flip-face absolute inset-0 flex flex-col items-center justify-center rounded-2xl bg-primary text-white shadow-lg">
            <p className="font-kr text-4xl font-bold">{w.korean}</p>
            <p className="mt-2 text-blue-200">[{w.romanization}]</p>
            <button
              onClick={(e) => {
                e.stopPropagation();
                speakKorean(w.korean);
              }}
              className="mt-4 rounded-full bg-white/20 px-4 py-1.5 text-sm hover:bg-white/30"
            >
              🔊 發音
            </button>
          </div>
          {/* 背面：中文 */}
          <div className="flip-face flip-back absolute inset-0 flex flex-col items-center justify-center rounded-2xl bg-white p-6 text-center shadow-lg ring-2 ring-primary">
            <span className="chip bg-slate-100 text-slate-500">{w.partOfSpeech}</span>
            <p className="mt-2 text-3xl font-bold text-ink">{w.chinese}</p>
            <p className="mt-4 font-kr text-sm text-slate-500">{w.example.ko}</p>
            <p className="mt-1 text-sm text-slate-400">{w.example.zh}</p>
          </div>
        </div>
      </div>

      {flipped && (
        <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
          <button
            onClick={() => rate(1)}
            className="rounded-xl bg-error-light py-3 font-medium text-error transition hover:bg-red-100"
          >
            😵 不記得
          </button>
          <button
            onClick={() => rate(3)}
            className="rounded-xl bg-warning-light py-3 font-medium text-warning transition hover:bg-amber-100"
          >
            🤔 有點模糊
          </button>
          <button
            onClick={() => rate(5)}
            className="rounded-xl bg-accent-light py-3 font-medium text-accent transition hover:bg-emerald-100"
          >
            😎 記住了
          </button>
        </div>
      )}
    </div>
  );
}

// ─── 單字測驗（選擇題） ───
function Quiz({ words }: { words: VocabWord[] }) {
  const [order] = useState(() => shuffle(words));
  const [index, setIndex] = useState(0);
  const [choices, setChoices] = useState<VocabWord[]>(() => buildChoices(order, 0, words));
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const done = index >= order.length;

  function buildChoices(ord: VocabWord[], i: number, pool: VocabWord[]): VocabWord[] {
    if (i >= ord.length) return [];
    const target = ord[i];
    const distractors = shuffle(pool.filter((w) => w.id !== target.id)).slice(0, 3);
    return shuffle([target, ...distractors]);
  }

  const pick = (w: VocabWord) => {
    if (picked) return;
    setPicked(w.id);
    if (w.id === order[index].id) setScore((s) => s + 1);
  };

  const next = () => {
    const ni = index + 1;
    setIndex(ni);
    setPicked(null);
    setChoices(buildChoices(order, ni, words));
    if (ni >= order.length) recordStudy("vocabulary", Math.max(1, Math.round(order.length / 5)));
  };

  if (done) {
    return (
      <div className="card py-12 text-center">
        <p className="text-4xl">🏆</p>
        <h2 className="mt-3 text-xl font-bold text-ink">測驗完成！</h2>
        <p className="mt-1 text-slate-500">
          答對 {score} / {order.length} 題（{Math.round((score / order.length) * 100)}%）
        </p>
      </div>
    );
  }

  const target = order[index];
  return (
    <div className="mx-auto max-w-md space-y-4">
      <p className="text-center text-sm text-slate-400">
        {index + 1} / {order.length} · 選出正確的中文意思
      </p>
      <div className="card py-8 text-center">
        <p className="font-kr text-3xl font-bold text-ink">{target.korean}</p>
        <button
          onClick={() => speakKorean(target.korean)}
          className="mt-2 text-sm text-primary hover:underline"
        >
          🔊 聽發音
        </button>
      </div>
      <div className="space-y-2">
        {choices.map((c) => {
          let style = "border-slate-200 hover:border-primary";
          if (picked) {
            if (c.id === target.id) style = "border-accent bg-accent-light";
            else if (c.id === picked) style = "border-error bg-error-light";
            else style = "border-slate-200 opacity-60";
          }
          return (
            <button
              key={c.id}
              onClick={() => pick(c)}
              disabled={Boolean(picked)}
              className={`w-full rounded-xl border-2 px-4 py-3 text-left font-medium transition ${style}`}
            >
              {c.chinese}
            </button>
          );
        })}
      </div>
      {picked && (
        <button onClick={next} className="btn-primary w-full">
          {index + 1 < order.length ? "下一題 →" : "看結果 ✓"}
        </button>
      )}
    </div>
  );
}
