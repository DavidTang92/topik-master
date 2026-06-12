"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { useUserStore } from "@/store/useUserStore";

const NAV = [
  { href: "/dashboard", label: "儀表板", icon: "📊" },
  { href: "/practice", label: "題庫練習", icon: "📝" },
  { href: "/vocabulary", label: "單字", icon: "🃏" },
  { href: "/grammar", label: "文法", icon: "📖" },
  { href: "/listening", label: "聽力", icon: "🎧" },
  { href: "/profile", label: "我的", icon: "👤" },
];

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { profile, hydrated, hydrate } = useUserStore();

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href + "/");

  return (
    <div className="min-h-screen bg-surface">
      {/* 桌面側邊導航 */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-56 flex-col border-r border-slate-200 bg-white lg:flex">
        <Link href="/" className="flex items-center gap-2 px-6 py-5">
          <span className="text-2xl">🇰🇷</span>
          <span className="text-lg font-bold text-ink">
            TOPIK <span className="text-primary">Master</span>
          </span>
        </Link>
        <nav className="flex-1 space-y-1 px-3">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                isActive(item.href)
                  ? "bg-primary-light text-primary"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              <span>{item.icon}</span>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="border-t border-slate-200 px-6 py-4 text-sm text-slate-500">
          {hydrated && profile ? (
            <span>👋 {profile.displayName}</span>
          ) : (
            <Link href="/login" className="text-primary hover:underline">
              登入 / 註冊
            </Link>
          )}
        </div>
      </aside>

      {/* 手機頂欄 */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3 lg:hidden">
        <Link href="/" className="flex items-center gap-2 font-bold text-ink">
          <span>🇰🇷</span> TOPIK <span className="text-primary">Master</span>
        </Link>
        {hydrated && profile ? (
          <Link href="/profile" className="text-sm text-slate-500">
            👋 {profile.displayName}
          </Link>
        ) : (
          <Link href="/login" className="text-sm font-medium text-primary">
            登入
          </Link>
        )}
      </header>

      {/* 內容區 */}
      <main className="mx-auto w-full max-w-content px-4 pb-24 pt-6 lg:pl-60 lg:pr-8 lg:pb-10">
        {children}
      </main>

      {/* 手機底部導航 */}
      <nav className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-6 border-t border-slate-200 bg-white py-1.5 lg:hidden">
        {NAV.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`flex flex-col items-center gap-0.5 py-1 text-[11px] ${
              isActive(item.href) ? "font-semibold text-primary" : "text-slate-500"
            }`}
          >
            <span className="text-lg leading-none">{item.icon}</span>
            {item.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
