"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useUserStore } from "@/store/useUserStore";

export default function LoginPage() {
  const router = useRouter();
  const { profile, hydrated, hydrate } = useUserStore();
  const [email, setEmail] = useState("");

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(profile ? "/dashboard" : "/register");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-surface px-4">
      <div className="card w-full max-w-md">
        <Link href="/" className="mb-6 block text-center text-xl font-bold text-ink">
          🇰🇷 TOPIK <span className="text-primary">Master</span>
        </Link>
        <h1 className="mb-1 text-2xl font-bold text-ink">歡迎回來</h1>
        <p className="mb-6 text-sm text-slate-500">
          {hydrated && profile
            ? `偵測到本機帳號：${profile.displayName}，按下登入即可繼續。`
            : "登入以同步你的學習進度。"}
        </p>

        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-600">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={profile?.email || "you@example.com"}
              className="w-full rounded-xl border border-slate-300 px-4 py-2.5 outline-none transition focus:border-primary"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-600">密碼</label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full rounded-xl border border-slate-300 px-4 py-2.5 outline-none transition focus:border-primary"
            />
          </div>
          <button type="submit" className="btn-primary w-full">
            登入
          </button>
        </form>

        <div className="my-5 flex items-center gap-3 text-xs text-slate-400">
          <span className="h-px flex-1 bg-slate-200" /> 或使用以下方式 <span className="h-px flex-1 bg-slate-200" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <button type="button" disabled className="btn-outline text-sm" title="正式版開放">
            Google 登入
          </button>
          <button type="button" disabled className="btn-outline text-sm" title="正式版開放">
            Line 登入
          </button>
        </div>

        <p className="mt-5 text-center text-sm text-slate-500">
          還沒有帳號？{" "}
          <Link href="/register" className="font-medium text-primary hover:underline">
            免費註冊
          </Link>
        </p>
        <p className="mt-4 rounded-lg bg-slate-50 p-3 text-xs leading-relaxed text-slate-400">
          體驗版說明：資料儲存於瀏覽器本機；Google / Line 第三方登入將於串接 Supabase Auth 後開放。
        </p>
      </div>
    </div>
  );
}
