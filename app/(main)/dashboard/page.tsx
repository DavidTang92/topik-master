"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
  PieChart, Pie, Cell, Legend,
} from "recharts";
import { useUserStore } from "@/store/useUserStore";
import {
  accuracyOverall, dailyAccuracy, getVocabProgressMap, getWrongBook,
  streakDays, todayMinutes,
} from "@/lib/storage";
import { VOCABULARY } from "@/lib/data/vocabulary";
import { masteryOf, isDue } from "@/lib/srs";

const PIE_COLORS = ["#10B981", "#3B82F6", "#E2E8F0"];

export default function DashboardPage() {
  const profile = useUserStore((s) => s.profile);
  const [stats, setStats] = useState<{
    streak: number;
    minutes: number;
    accuracy: { total: number; correct: number; rate: number };
    trend: { label: string; rate: number | null; count: number }[];
    vocabPie: { name: string; value: number }[];
    dueCount: number;
    wrongCount: number;
  } | null>(null);

  useEffect(() => {
    const progressMap = getVocabProgressMap();
    let mastered = 0, learning = 0, fresh = 0, due = 0;
    for (const w of VOCABULARY) {
      const p = progressMap[w.id];
      const m = masteryOf(p);
      if (m === "mastered") mastered++;
      else if (m === "learning") learning++;
      else fresh++;
      if (p && isDue(p)) due++;
    }
    setStats({
      streak: streakDays(),
      minutes: todayMinutes(),
      accuracy: accuracyOverall(),
      trend: dailyAccuracy(7),
      vocabPie: [
        { name: "已掌握", value: mastered },
        { name: "學習中", value: learning },
        { name: "未學習", value: fresh },
      ],
      dueCount: due,
      wrongCount: getWrongBook().filter((w) => !w.mastered).length,
    });
  }, []);

  if (!stats) return <p className="py-20 text-center text-slate-400">載入中…</p>;

  const goal = profile?.dailyGoal ?? 30;
  const goalPct = Math.min(100, Math.round((stats.minutes / goal) * 100));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-ink">
          {profile ? `${profile.displayName}，今天也加油！` : "學習儀表板"}
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          {profile
            ? `目標：TOPIK ${profile.targetLevel} 級 · 每日 ${profile.dailyGoal} 分鐘`
            : "註冊帳號即可設定學習目標並保存進度。"}
        </p>
      </div>

      {/* 統計卡片 */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="card">
          <p className="text-sm text-slate-500">🔥 連續學習</p>
          <p className="mt-1 text-3xl font-bold text-ink">
            {stats.streak} <span className="text-base font-normal text-slate-400">天</span>
          </p>
        </div>
        <div className="card">
          <p className="text-sm text-slate-500">⏱ 今日學習</p>
          <p className="mt-1 text-3xl font-bold text-ink">
            {stats.minutes} <span className="text-base font-normal text-slate-400">分鐘</span>
          </p>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
            <div className="h-full rounded-full bg-accent transition-all" style={{ width: `${goalPct}%` }} />
          </div>
          <p className="mt-1 text-xs text-slate-400">目標達成 {goalPct}%</p>
        </div>
        <div className="card">
          <p className="text-sm text-slate-500">✅ 總答題數</p>
          <p className="mt-1 text-3xl font-bold text-ink">{stats.accuracy.total}</p>
        </div>
        <div className="card">
          <p className="text-sm text-slate-500">🎯 整體正確率</p>
          <p className="mt-1 text-3xl font-bold text-ink">
            {stats.accuracy.rate}
            <span className="text-base font-normal text-slate-400">%</span>
          </p>
        </div>
      </div>

      {/* 快速入口 */}
      <div className="grid gap-3 sm:grid-cols-3">
        <Link href="/vocabulary/review" className="card flex items-center gap-3 transition hover:border-primary">
          <span className="text-2xl">🃏</span>
          <div>
            <p className="font-semibold text-ink">單字復習</p>
            <p className="text-xs text-slate-500">
              {stats.dueCount > 0 ? `${stats.dueCount} 個單字待復習` : "今日復習已完成"}
            </p>
          </div>
        </Link>
        <Link href="/practice/review" className="card flex items-center gap-3 transition hover:border-primary">
          <span className="text-2xl">♻️</span>
          <div>
            <p className="font-semibold text-ink">錯題重練</p>
            <p className="text-xs text-slate-500">
              {stats.wrongCount > 0 ? `${stats.wrongCount} 題待重練` : "目前沒有待重練錯題"}
            </p>
          </div>
        </Link>
        <Link href="/practice" className="card flex items-center gap-3 transition hover:border-primary">
          <span className="text-2xl">📝</span>
          <div>
            <p className="font-semibold text-ink">開始練習</p>
            <p className="text-xs text-slate-500">模擬考試 / 專項練習</p>
          </div>
        </Link>
      </div>

      {/* 圖表 */}
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="card">
          <h2 className="mb-4 font-bold text-ink">近 7 日正確率趨勢</h2>
          {stats.accuracy.total === 0 ? (
            <p className="py-12 text-center text-sm text-slate-400">
              還沒有答題紀錄，先去做幾題吧！
            </p>
          ) : (
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={stats.trend} margin={{ top: 5, right: 10, bottom: 0, left: -20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="label" fontSize={12} stroke="#94A3B8" />
                <YAxis domain={[0, 100]} fontSize={12} stroke="#94A3B8" />
                <Tooltip
                  formatter={(v) => (v == null ? "—" : `${v}%`)}
                  labelFormatter={(l) => `日期 ${l}`}
                />
                <Line
                  type="monotone" dataKey="rate" name="正確率"
                  stroke="#3B82F6" strokeWidth={2.5}
                  dot={{ r: 4 }} connectNulls
                />
              </LineChart>
            </ResponsiveContainer>
          )}
        </div>
        <div className="card">
          <h2 className="mb-4 font-bold text-ink">單字掌握進度</h2>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={stats.vocabPie} dataKey="value" nameKey="name"
                innerRadius={55} outerRadius={85} paddingAngle={2}
              >
                {stats.vocabPie.map((_, i) => (
                  <Cell key={i} fill={PIE_COLORS[i]} />
                ))}
              </Pie>
              <Tooltip formatter={(v) => `${v} 個`} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
