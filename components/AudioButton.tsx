"use client";

import { useState } from "react";
import { speakKorean, stopSpeaking } from "@/lib/speech";

interface Props {
  text: string;
  label?: string;
  showRates?: boolean;
  className?: string;
}

const RATES = [0.5, 0.75, 1, 1.25];

export default function AudioButton({ text, label = "播放音檔", showRates = false, className = "" }: Props) {
  const [rate, setRate] = useState(1);

  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      <button
        type="button"
        onClick={() => speakKorean(text, rate)}
        className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-sm font-medium text-white transition hover:bg-primary-dark"
      >
        🔊 {label}
      </button>
      <button
        type="button"
        onClick={stopSpeaking}
        className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-sm text-slate-500 transition hover:border-slate-400"
        aria-label="停止播放"
      >
        ⏹
      </button>
      {showRates && (
        <div className="flex items-center gap-1">
          {RATES.map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRate(r)}
              className={`rounded-md px-2 py-1 text-xs font-medium transition ${
                rate === r
                  ? "bg-primary-light text-primary"
                  : "text-slate-500 hover:bg-slate-100"
              }`}
            >
              {r}x
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
