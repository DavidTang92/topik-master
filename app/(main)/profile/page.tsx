"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useUserStore } from "@/store/useUserStore";
import { accuracyOverall, streakDays } from "@/lib/storage";

export default function ProfilePage() {
  const router = useRouter();
  const { profile, hydrated, hydrate, setProfile, logout } = useUserStore();
  const [displayName, setDisplayName] = useState("");
  const [targetLevel, setTargetLevel] = useState(3);
  const [dailyGoal, setDailyGoal] = useState(30);
  const [saved, setSaved] = useState(false);
  const [stats, setStats] = useState({ streak: 0, total: 0, rate: 0 });

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  useEffect(() => {
    if (profile) {
      setDisplayName(profile.displayName);
      setTargetLevel(profile.targetLevel);
      setDailyGoal(profile.dailyGoal);
    }
    const acc = accuracyOverall();
    setStats({ streak: streakDays(), total: acc.total, rate: acc.rate });
  }, [profile]);

  if (!hydrated) return <p className="py-20 text-center text-slate-400">載入中…</p>;

  if (!profile) {
    return (
      <div className="card mx-auto max-w-md py-12 text-center">
        <p className="text-4xl">👤</p>
        <h1 className="mt-3 text-xl font-bold text-ink">尚未建立帳號</h1>
        <p className="mt-1 text-sm text-slate-500">註冊後即可設定學習目標並追蹤進度。</p>
        <Link href="/register" className="btn-primary mt-5 inline-flex">
          免費註冊 →
        </Link>
      </div>
    );
  }

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    setProfile({ ...profile, displayName: displayName.trim() || profile.displayName, targetLevel, dailyGoal });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="mx-auto max-w-xl space-y-6">
      <h1 className="text-2xl font-bold text-ink">個人設定</h1>

      {/* 學習統計 */}
      <div className="grid grid-cols-3 gap-3">
        <div className="card text-center">
          <p className="text-2xl font-bold text-ink">{stats.streak}</p>
          <p className="text-xs text-slate-500">連續天數 🔥</p>
        </div>
        <div className="card text-center">
          <p className="text-2xl font-bold text-ink">{stats.total}</p>
          <p className="text-xs text-slate-500">總答題數</p>
        </div>
        <div className="card text-center">
          <p className="text-2xl font-bold text-ink">{stats.rate}%</p>
          <p className="text-xs text-slate-500">整體正確率</p>
        </div>
      </div>

      <form onSubmit={save} className="card space-y-4">
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-600">暱稱</label>
          <input
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-4 py-2.5 outline-none transition focus:border-primary"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-600">Email</label>
          <input
            value={profile.email}
            disabled
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-slate-400"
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
          {saved ? "✓ 已儲存" : "儲存設定"}
        </button>
      </form>

      <div className="card border-error/30">
        <h2 className="font-bold text-error">危險區域</h2>
        <p className="mt-1 text-sm text-slate-500">
          登出將清除此瀏覽器中的所有學習資料（體驗版資料僅存於本機）。
        </p>
        <button
          onClick={() => {
            if (window.confirm("確定要登出並清除本機所有學習資料嗎？此動作無法復原。")) {
              logout();
              router.push("/");
            }
          }}
          className="mt-3 rounded-xl border border-error px-5 py-2.5 text-sm font-medium text-error transition hover:bg-error-light"
        >
          登出並清除資料
        </button>
      </div>
    </div>
  );
}
