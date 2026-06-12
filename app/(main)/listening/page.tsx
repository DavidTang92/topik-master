"use client";

import { useState } from "react";
import { LISTENING_EXERCISES } from "@/lib/data/listening";
import { speakKorean, stopSpeaking } from "@/lib/speech";
import { recordStudy } from "@/lib/storage";
import { ListeningExercise } from "@/types";

const RATES = [0.5, 0.75, 1, 1.25];

export default function ListeningPage() {
  const [active, setActive] = useState<ListeningExercise | null>(null);

  if (active) {
    return <Player exercise={active} onBack={() => { stopSpeaking(); setActive(null); }} />;
  }

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-ink">聽力訓練</h1>
        <p className="mt-1 text-sm text-slate-500">
          分級聽力素材：調速播放、逐句模式、韓中對照文字稿與聽寫練習。
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {LISTENING_EXERCISES.map((ex) => (
          <button
            key={ex.id}
            onClick={() => setActive(ex)}
            className="card text-left transition hover:border-primary"
          >
            <div className="flex items-center gap-2">
              <span
                className={`chip ${
                  ex.level === "TOPIK_I"
                    ? "bg-accent-light text-accent"
                    : "bg-primary-light text-primary"
                }`}
              >
                {ex.level === "TOPIK_I" ? "TOPIK I" : "TOPIK II"}
              </span>
              <span className="chip bg-slate-100 text-slate-500">{ex.sentences.length} 句</span>
            </div>
            <h2 className="mt-2 font-bold text-ink">🎧 {ex.title}</h2>
            <p className="mt-1 text-sm text-slate-500">{ex.description}</p>
          </button>
        ))}
      </div>
      <p className="rounded-xl bg-slate-50 p-4 text-xs leading-relaxed text-slate-400">
        體驗版以瀏覽器內建韓文語音（TTS）播放；正式版將串接 Supabase Storage
        音檔與專業錄音素材。建議使用 Chrome / Safari 以獲得最佳韓文語音品質。
      </p>
    </div>
  );
}

function Player({ exercise, onBack }: { exercise: ListeningExercise; onBack: () => void }) {
  const [rate, setRate] = useState(1);
  const [showScript, setShowScript] = useState(false);
  const [mode, setMode] = useState<"listen" | "dictation">("listen");
  const [currentSentence, setCurrentSentence] = useState(0);

  // 聽寫模式狀態
  const [dictIndex, setDictIndex] = useState(0);
  const [input, setInput] = useState("");
  const [checked, setChecked] = useState<null | boolean>(null);
  const [dictDone, setDictDone] = useState(false);

  const playAll = () => {
    // 逐句串接播放（TTS 無法真正連續，以整段文字播放近似）
    speakKorean(exercise.sentences.map((s) => s.ko).join(" "), rate);
  };

  const normalize = (s: string) => s.replace(/[\s.,!?~·]/g, "");

  const checkDictation = () => {
    const target = exercise.sentences[dictIndex].ko;
    setChecked(normalize(input) === normalize(target));
  };

  const nextDictation = () => {
    setInput("");
    setChecked(null);
    if (dictIndex + 1 >= exercise.sentences.length) {
      setDictDone(true);
      recordStudy("listening", Math.max(1, exercise.sentences.length));
    } else {
      setDictIndex((i) => i + 1);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-ink">🎧 {exercise.title}</h1>
        <button onClick={onBack} className="text-sm text-slate-400 hover:text-primary">
          ← 返回列表
        </button>
      </div>

      {/* 模式切換 */}
      <div className="flex gap-2">
        <button
          onClick={() => setMode("listen")}
          className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
            mode === "listen" ? "bg-primary text-white" : "bg-white text-slate-500 ring-1 ring-slate-200"
          }`}
        >
          📻 聆聽模式
        </button>
        <button
          onClick={() => {
            setMode("dictation");
            setDictIndex(0);
            setInput("");
            setChecked(null);
            setDictDone(false);
          }}
          className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
            mode === "dictation" ? "bg-primary text-white" : "bg-white text-slate-500 ring-1 ring-slate-200"
          }`}
        >
          ✏️ 聽寫模式
        </button>
      </div>

      {/* 播放控制列 */}
      <div className="card flex flex-wrap items-center gap-3">
        <span className="text-sm text-slate-500">語速：</span>
        {RATES.map((r) => (
          <button
            key={r}
            onClick={() => setRate(r)}
            className={`rounded-md px-2.5 py-1 text-sm font-medium transition ${
              rate === r ? "bg-primary-light text-primary" : "text-slate-500 hover:bg-slate-100"
            }`}
          >
            {r}x
          </button>
        ))}
        <span className="mx-1 h-5 w-px bg-slate-200" />
        {mode === "listen" && (
          <>
            <button onClick={playAll} className="btn-primary !px-4 !py-1.5 text-sm">
              ▶ 播放全文
            </button>
            <button onClick={stopSpeaking} className="btn-outline !px-3 !py-1.5 text-sm">
              ⏹ 停止
            </button>
          </>
        )}
      </div>

      {mode === "listen" ? (
        <>
          {/* 逐句模式 */}
          <div className="card space-y-2">
            <div className="mb-1 flex items-center justify-between">
              <h2 className="text-sm font-semibold text-slate-400">逐句播放</h2>
              <button
                onClick={() => setShowScript((s) => !s)}
                className="text-sm font-medium text-primary hover:underline"
              >
                {showScript ? "隱藏文字稿" : "顯示文字稿（韓中對照）"}
              </button>
            </div>
            {exercise.sentences.map((s, i) => (
              <div
                key={i}
                className={`flex items-start gap-3 rounded-xl p-3 transition ${
                  currentSentence === i ? "bg-primary-light/50" : "hover:bg-slate-50"
                }`}
              >
                <button
                  onClick={() => {
                    setCurrentSentence(i);
                    speakKorean(s.ko, rate);
                  }}
                  className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-xs text-white hover:bg-primary-dark"
                  aria-label={`播放第 ${i + 1} 句`}
                >
                  ▶
                </button>
                <div className="min-w-0">
                  {showScript ? (
                    <>
                      <p className="font-kr text-[17px] leading-relaxed text-ink">{s.ko}</p>
                      <p className="mt-0.5 text-sm text-slate-500">{s.zh}</p>
                    </>
                  ) : (
                    <p className="text-sm text-slate-400">第 {i + 1} 句（點 ▶ 播放）</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </>
      ) : dictDone ? (
        <div className="card py-12 text-center">
          <p className="text-4xl">🎉</p>
          <h2 className="mt-3 text-xl font-bold text-ink">聽寫練習完成！</h2>
          <button
            onClick={() => {
              setDictIndex(0);
              setDictDone(false);
            }}
            className="btn-primary mt-5"
          >
            再練一次
          </button>
        </div>
      ) : (
        /* 聽寫模式 */
        <div className="card space-y-4">
          <p className="text-sm text-slate-500">
            第 {dictIndex + 1} / {exercise.sentences.length} 句 ·
            聽音檔後輸入韓文，系統自動比對（忽略空格與標點）。
          </p>
          <button
            onClick={() => speakKorean(exercise.sentences[dictIndex].ko, rate)}
            className="btn-primary"
          >
            🔊 播放本句
          </button>
          <textarea
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              setChecked(null);
            }}
            placeholder="請輸入聽到的韓文…"
            rows={3}
            className="w-full rounded-xl border border-slate-300 p-4 font-kr text-[17px] outline-none transition focus:border-primary"
          />
          {checked === null ? (
            <button onClick={checkDictation} disabled={!input.trim()} className="btn-primary w-full">
              對答案 ✓
            </button>
          ) : (
            <div
              className={`rounded-xl p-4 ${checked ? "bg-accent-light" : "bg-error-light"}`}
            >
              <p className={`font-semibold ${checked ? "text-accent" : "text-error"}`}>
                {checked ? "✅ 完全正確！" : "❌ 再對照一下："}
              </p>
              <p className="mt-2 font-kr text-[17px] text-ink">
                {exercise.sentences[dictIndex].ko}
              </p>
              <p className="mt-1 text-sm text-slate-500">{exercise.sentences[dictIndex].zh}</p>
              <button onClick={nextDictation} className="btn-primary mt-4 w-full">
                {dictIndex + 1 < exercise.sentences.length ? "下一句 →" : "完成 ✓"}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
