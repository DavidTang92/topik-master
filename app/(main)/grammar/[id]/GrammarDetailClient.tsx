"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import AudioButton from "@/components/AudioButton";
import { grammarById, GRAMMAR } from "@/lib/data/grammar";
import { QUESTIONS } from "@/lib/data/exams";

export default function GrammarDetailClient() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const grammar = grammarById(id);

  if (!grammar) {
    return (
      <div className="py-20 text-center">
        <p className="text-slate-500">找不到這個文法點。</p>
        <button onClick={() => router.push("/grammar")} className="btn-primary mt-4">
          回文法庫
        </button>
      </div>
    );
  }

  const relatedQuestions = QUESTIONS.filter((q) => q.grammarTags.includes(grammar.id));
  const idx = GRAMMAR.findIndex((g) => g.id === grammar.id);
  const prev = GRAMMAR[idx - 1];
  const next = GRAMMAR[idx + 1];

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <Link href="/grammar" className="text-sm text-slate-400 hover:text-primary">
          ← 回文法庫
        </Link>
        <span className="chip bg-primary-light text-primary">TOPIK {grammar.level} 級</span>
      </div>

      <h1 className="font-kr text-3xl font-bold text-ink">{grammar.title}</h1>

      <div className="card">
        <h2 className="mb-2 text-sm font-semibold text-slate-400">結構公式</h2>
        <p className="rounded-xl bg-slate-50 p-4 text-center font-kr text-lg font-medium text-primary">
          {grammar.structure}
        </p>
      </div>

      <div className="card">
        <h2 className="mb-2 text-sm font-semibold text-slate-400">說明</h2>
        <p className="leading-relaxed text-slate-700">{grammar.explanation}</p>
      </div>

      <div className="card">
        <h2 className="mb-3 text-sm font-semibold text-slate-400">例句（韓中對照）</h2>
        <div className="space-y-4">
          {grammar.examples.map((ex, i) => (
            <div key={i} className="rounded-xl bg-slate-50 p-4">
              <p className="font-kr text-[17px] font-medium text-ink">{ex.ko}</p>
              <p className="mt-1 text-sm text-slate-500">{ex.zh}</p>
              <AudioButton text={ex.ko} label="播放例句" className="mt-2" />
            </div>
          ))}
        </div>
      </div>

      <div className="card border-warning/40 bg-warning-light/40">
        <h2 className="mb-2 text-sm font-semibold text-warning">⚠️ 常見錯誤</h2>
        <p className="text-sm leading-relaxed text-slate-700">{grammar.mistakes}</p>
      </div>

      {relatedQuestions.length > 0 && (
        <div className="card">
          <h2 className="mb-3 text-sm font-semibold text-slate-400">
            相關練習題（{relatedQuestions.length}）
          </h2>
          <div className="space-y-2">
            {relatedQuestions.map((q) => (
              <Link
                key={q.id}
                href={`/practice/topic/${q.type.toLowerCase()}`}
                className="block rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-600 transition hover:border-primary"
              >
                {q.content.question}
                <span className="ml-2 text-xs text-primary">→ 前往練習</span>
              </Link>
            ))}
          </div>
        </div>
      )}

      <div className="flex justify-between gap-3">
        {prev ? (
          <Link href={`/grammar/${prev.id}`} className="btn-outline flex-1 font-kr">
            ← {prev.title}
          </Link>
        ) : (
          <span className="flex-1" />
        )}
        {next ? (
          <Link href={`/grammar/${next.id}`} className="btn-outline flex-1 font-kr">
            {next.title} →
          </Link>
        ) : (
          <span className="flex-1" />
        )}
      </div>
    </div>
  );
}
