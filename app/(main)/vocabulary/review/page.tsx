"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { VOCABULARY } from "@/lib/data/vocabulary";
import { getVocabProgressMap, saveVocabProgress, recordStudy } from "@/lib/storage";
import { isDue, sm2Review } from "@/lib/srs";
import { speakKorean } from "@/lib/speech";
import { VocabWord } from "@/types";

export default function VocabReviewPage() {
  const [queue, setQueue] = useState<VocabWord[] | null>(null);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [reviewed, setReviewed] = useState(0);

  useEffect(() => {
    const map = getVocabProgressMap();
    // 只復習「學過且到期」的單字；未學過的單字請從分級單字頁開始
    const due = VOCABULARY.filter((w) => map[w.id] && isDue(map[w.id]));
    setQueue(due);
  }, []);

  if (queue === null) {
    return <p className="py-20 text-center text-slate-400">載入中…</p>;
  }

  const done = index >= queue.length;

  const rate = (quality: number) => {
    const w = queue[index];
    const prev = getVocabProgressMap()[w.id];
    saveVocabProgress(w.id, sm2Review(prev, quality));
    setFlipped(false);
    setReviewed((r) => r + 1);
    setIndex((i) => i + 1);
    if (index + 1 >= queue.length && queue.length > 0) {
      recordStudy("vocabulary", Math.max(1, Math.round(queue.length / 4)));
    }
  };

  if (queue.length === 0 || done) {
    return (
      <div className="space-y-5">
        <h1 className="text-2xl font-bold text-ink">單字復習</h1>
        <div className="card py-14 text-center">
          <p className="text-4xl">{reviewed > 0 ? "🎉" : "✨"}</p>
          <h2 className="mt-3 text-xl font-bold text-ink">
            {reviewed > 0 ? `今日復習完成（${reviewed} 個單字）！` : "目前沒有待復習的單字"}
          </h2>
          <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-slate-500">
            間隔重複記憶法（SM-2）會在你快要遺忘的時刻安排復習。先到分級單字庫用卡片模式學習新單字，之後系統就會自動把它們排進復習佇列。
          </p>
          <Link href="/vocabulary" className="btn-primary mt-6 inline-flex">
            去學新單字 →
          </Link>
        </div>
      </div>
    );
  }

  const w = queue[index];
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-ink">⏰ 單字復習</h1>
        <Link href="/vocabulary" className="text-sm text-slate-400 hover:text-primary">
          ← 返回
        </Link>
      </div>
      <p className="text-center text-sm text-slate-400">
        {index + 1} / {queue.length} · 想出意思後翻面對答案
      </p>

      <div
        className={`flip-card mx-auto h-64 max-w-md cursor-pointer ${flipped ? "flipped" : ""}`}
        onClick={() => setFlipped((f) => !f)}
      >
        <div className="flip-inner relative h-full w-full">
          <div className="flip-face absolute inset-0 flex flex-col items-center justify-center rounded-2xl bg-primary text-white shadow-lg">
            <span className="chip bg-white/20 text-white">TOPIK {w.level} 級</span>
            <p className="mt-3 font-kr text-4xl font-bold">{w.korean}</p>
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
          <div className="flip-face flip-back absolute inset-0 flex flex-col items-center justify-center rounded-2xl bg-white p-6 text-center shadow-lg ring-2 ring-primary">
            <p className="text-3xl font-bold text-ink">{w.chinese}</p>
            <p className="mt-1 text-sm text-slate-400">[{w.romanization}] · {w.partOfSpeech}</p>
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
