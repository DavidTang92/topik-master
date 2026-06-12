"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { GRAMMAR, searchGrammar } from "@/lib/data/grammar";

export default function GrammarPage() {
  const [query, setQuery] = useState("");
  const [level, setLevel] = useState(0); // 0 = 全部

  const list = useMemo(() => {
    let result = query ? searchGrammar(query) : GRAMMAR;
    if (level > 0) result = result.filter((g) => g.level === level);
    return result;
  }, [query, level]);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-ink">文法庫</h1>
        <p className="mt-1 text-sm text-slate-500">
          依 TOPIK 等級整理的文法點，可用韓文或中文關鍵字搜尋。
        </p>
      </div>

      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="🔍 搜尋文法（例如：기 때문에、原因、推測）"
        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-primary"
      />

      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setLevel(0)}
          className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${
            level === 0 ? "bg-primary text-white" : "bg-white text-slate-500 ring-1 ring-slate-200"
          }`}
        >
          全部
        </button>
        {[1, 2, 3, 4, 5, 6].map((lv) => (
          <button
            key={lv}
            onClick={() => setLevel(lv)}
            className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${
              level === lv ? "bg-primary text-white" : "bg-white text-slate-500 ring-1 ring-slate-200"
            }`}
          >
            {lv} 級
          </button>
        ))}
      </div>

      {list.length === 0 ? (
        <div className="card py-12 text-center text-slate-400">
          找不到符合「{query}」的文法點。
        </div>
      ) : (
        <div className="grid gap-3 md:grid-cols-2">
          {list.map((g) => (
            <Link key={g.id} href={`/grammar/${g.id}`} className="card transition hover:border-primary">
              <div className="flex items-center gap-2">
                <span className="chip bg-primary-light text-primary">{g.level} 級</span>
              </div>
              <h2 className="mt-2 font-kr text-lg font-bold text-ink">{g.title}</h2>
              <p className="mt-1 line-clamp-2 text-sm text-slate-500">{g.explanation}</p>
              <p className="mt-2 font-kr text-sm text-slate-400">{g.examples[0]?.ko}</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
