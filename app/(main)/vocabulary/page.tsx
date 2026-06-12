"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { VOCABULARY, vocabByLevel } from "@/lib/data/vocabulary";
import { getVocabProgressMap } from "@/lib/storage";
import { isDue, masteryOf } from "@/lib/srs";

const LEVEL_INFO = [
  { level: 1, label: "1 級", desc: "TOPIK I 入門", color: "bg-emerald-50 text-emerald-600" },
  { level: 2, label: "2 級", desc: "TOPIK I 基礎", color: "bg-teal-50 text-teal-600" },
  { level: 3, label: "3 級", desc: "TOPIK II 中級", color: "bg-blue-50 text-blue-600" },
  { level: 4, label: "4 級", desc: "TOPIK II 中高級", color: "bg-indigo-50 text-indigo-600" },
  { level: 5, label: "5 級", desc: "TOPIK II 高級", color: "bg-violet-50 text-violet-600" },
  { level: 6, label: "6 級", desc: "TOPIK II 最高級", color: "bg-purple-50 text-purple-600" },
];

export default function VocabularyPage() {
  const [dueCount, setDueCount] = useState(0);
  const [masteredByLevel, setMasteredByLevel] = useState<Record<number, number>>({});

  useEffect(() => {
    const map = getVocabProgressMap();
    let due = 0;
    const mastered: Record<number, number> = {};
    for (const w of VOCABULARY) {
      const p = map[w.id];
      if (p && isDue(p)) due++;
      if (masteryOf(p) === "mastered") mastered[w.level] = (mastered[w.level] ?? 0) + 1;
    }
    setDueCount(due);
    setMasteredByLevel(mastered);
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-ink">單字學習</h1>
        <p className="mt-1 text-sm text-slate-500">
          依 TOPIK 等級分級的單字庫，搭配 SM-2 間隔重複記憶法。
        </p>
      </div>

      {/* 今日復習 */}
      <Link
        href="/vocabulary/review"
        className="card flex items-center justify-between bg-gradient-to-r from-blue-50 to-white transition hover:border-primary"
      >
        <div className="flex items-center gap-4">
          <span className="text-3xl">⏰</span>
          <div>
            <h2 className="font-bold text-ink">今日復習</h2>
            <p className="text-sm text-slate-500">
              {dueCount > 0
                ? `有 ${dueCount} 個單字到了最佳復習時機！`
                : "目前沒有待復習單字，去學習新單字吧。"}
            </p>
          </div>
        </div>
        {dueCount > 0 && (
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-warning text-sm font-bold text-white">
            {dueCount}
          </span>
        )}
      </Link>

      {/* 分級入口 */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
        {LEVEL_INFO.map((info) => {
          const words = vocabByLevel(info.level);
          const mastered = masteredByLevel[info.level] ?? 0;
          const pct = words.length ? Math.round((mastered / words.length) * 100) : 0;
          return (
            <Link
              key={info.level}
              href={`/vocabulary/${info.level}`}
              className="card transition hover:border-primary"
            >
              <span className={`chip ${info.color}`}>{info.label}</span>
              <p className="mt-2 text-sm text-slate-500">{info.desc}</p>
              <p className="mt-3 text-2xl font-bold text-ink">
                {words.length} <span className="text-sm font-normal text-slate-400">個單字</span>
              </p>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full rounded-full bg-accent" style={{ width: `${pct}%` }} />
              </div>
              <p className="mt-1 text-xs text-slate-400">已掌握 {mastered} 個（{pct}%）</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
