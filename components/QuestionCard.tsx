"use client";

import { useState } from "react";
import Link from "next/link";
import { Question } from "@/types";
import { grammarById } from "@/lib/data/grammar";
import { getBookmarks, toggleBookmark } from "@/lib/storage";
import AudioButton from "./AudioButton";

const TYPE_LABEL: Record<Question["type"], string> = {
  LISTENING: "聽力",
  READING: "閱讀",
  WRITING: "寫作",
};

interface Props {
  question: Question;
  index?: number;
  /** 已選擇的選項（受控） */
  selected: number | null;
  onSelect: (choice: number) => void;
  /** 是否顯示對錯與解析 */
  revealed: boolean;
  /** 模擬考模式下隱藏即時解析 */
  hideMeta?: boolean;
}

export default function QuestionCard({
  question,
  index,
  selected,
  onSelect,
  revealed,
  hideMeta = false,
}: Props) {
  const [bookmarked, setBookmarked] = useState(() =>
    typeof window !== "undefined" ? getBookmarks().includes(question.id) : false
  );

  const relatedGrammar = question.grammarTags
    .map((id) => grammarById(id))
    .filter((g): g is NonNullable<typeof g> => Boolean(g));

  return (
    <div className="card">
      <div className="mb-3 flex items-start justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {index !== undefined && (
            <span className="text-sm font-semibold text-slate-400">Q{index + 1}</span>
          )}
          <span className="chip bg-primary-light text-primary">{TYPE_LABEL[question.type]}</span>
          {!hideMeta && (
            <span className="chip bg-slate-100 text-slate-500">
              難度 {"★".repeat(question.difficulty)}
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={() => setBookmarked(toggleBookmark(question.id))}
          className="text-xl"
          aria-label="收藏題目"
          title={bookmarked ? "取消收藏" : "收藏題目"}
        >
          {bookmarked ? "⭐" : "☆"}
        </button>
      </div>

      <p className="mb-3 font-medium text-ink">{question.content.question}</p>

      {question.content.audioScript && (
        <div className="mb-4 rounded-xl bg-slate-50 p-3">
          <AudioButton text={question.content.audioScript} showRates />
          {revealed && (
            <p className="mt-3 border-t border-slate-200 pt-3 font-kr text-[17px] leading-relaxed text-slate-700">
              {question.content.audioScript}
            </p>
          )}
        </div>
      )}

      {question.content.passage && (
        <div className="mb-4 whitespace-pre-line rounded-xl bg-slate-50 p-4 font-kr text-[17px] leading-relaxed text-slate-700">
          {question.content.passage}
        </div>
      )}

      <div className="space-y-2">
        {question.options.map((opt, i) => {
          let style = "border-slate-200 hover:border-primary";
          if (selected === i && !revealed) style = "border-primary bg-primary-light";
          if (revealed) {
            if (i === question.answer) style = "border-accent bg-accent-light";
            else if (selected === i) style = "border-error bg-error-light";
            else style = "border-slate-200 opacity-60";
          }
          return (
            <button
              key={i}
              type="button"
              disabled={revealed}
              onClick={() => onSelect(i)}
              className={`flex w-full items-center gap-3 rounded-xl border-2 px-4 py-3 text-left transition ${style}`}
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-xs font-bold text-slate-500 ring-1 ring-slate-300">
                {i + 1}
              </span>
              <span className="font-kr text-[16px]">{opt}</span>
              {revealed && i === question.answer && <span className="ml-auto">✅</span>}
              {revealed && selected === i && i !== question.answer && (
                <span className="ml-auto">❌</span>
              )}
            </button>
          );
        })}
      </div>

      {revealed && (
        <div className="mt-4 rounded-xl bg-blue-50 p-4">
          <p className="mb-1 text-sm font-semibold text-primary">📘 題目解析</p>
          <p className="text-sm leading-relaxed text-slate-700">{question.explanation}</p>
          {relatedGrammar.length > 0 && (
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="text-xs text-slate-500">相關文法：</span>
              {relatedGrammar.map((g) => (
                <Link
                  key={g.id}
                  href={`/grammar/${g.id}`}
                  className="chip bg-white font-kr text-primary ring-1 ring-primary/30 hover:bg-primary-light"
                >
                  {g.title}
                </Link>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
