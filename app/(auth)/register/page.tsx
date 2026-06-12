"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useUserStore } from "@/store/useUserStore";

export default function RegisterPage() {
  const router = useRouter();
  const setProfile = useUserStore((s) => s.setProfile);
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [targetLevel, setTargetLevel] = useState(3);
  const [dailyGoal, setDailyGoal] = useState(30);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!displayName.trim()) return;
    setProfile({ displayName: displayName.trim(), email: email.trim(), targetLevel, dailyGoal });
    router.push("/dashboard");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-surface px-4">
      <div className="card w-full max-w-md">
        <Link href="/" className="mb-6 block text-center text-xl font-bold text-ink">
          🇰🇷 TOPIK <span className="text-primary">Master</span>
        </Link>
        <h1 className="mb-1 text-2xl font-bold text-ink">建立帳號</h1>
        <p className="mb-6 text-sm text-slate-500">
          設定你的學習目標，開始備考之旅。
        </p>

        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-600">暱稱</label>
            <input
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              required
              placeholder="例如：小芸"
              className="w-full rounded-xl border border-slate-300 px-4 py-2.5 outline-none transition focus:border-primary"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-600">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="you@example.com"
              className="w-full rounded-xl border border-slate-300 px-4 py-2.5 outline-none transition focus:border-primary"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-600">目標 TOPIK 等級</label>
            <div className="grid grid-cols-6 gap-2">
              {[1, 2, 3, 4, 5, 6].map((lv) => (
                <button
                  key={lv}
                  type="button"
                  onClick={() => setTargetLevel(lv)}
                  className={`rounded-lg py-2 text-sm font-semibold transition ${
                    targetLevel === lv
                      ? "bg-primary text-white"
                      : "bg-slate-100 text-slate-500 hover:bg-slate-200"
                  }`}
                >
                  {lv}級
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-600">
              每日學習目標（分鐘）
            </label>
            <div className="grid grid-cols-4 gap-2">
              {[15, 30, 60, 90].map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setDailyGoal(m)}
                  className={`rounded-lg py-2 text-sm font-semibold transition ${
                    dailyGoal === m
                      ? "bg-primary text-white"
                      : "bg-slate-100 text-slate-500 hover:bg-slate-200"
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>
          <button type="submit" className="btn-primary w-full">
            開始學習 →
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-slate-500">
          已經有帳號？{" "}
          <Link href="/login" className="font-medium text-primary hover:underline">
            前往登入
          </Link>
        </p>
        <p className="mt-4 rounded-lg bg-slate-50 p-3 text-xs leading-relaxed text-slate-400">
          體驗版說明：目前帳號與學習資料儲存在你的瀏覽器中（localStorage）。正式版將串接
          Supabase Auth，支援 Email / Google / Line 登入與雲端同步。
        </p>
      </div>
    </div>
  );
}
