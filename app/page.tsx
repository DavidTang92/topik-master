import Link from "next/link";

const FEATURES = [
  {
    icon: "📝",
    title: "擬真題庫練習",
    desc: "TOPIK I / II 模擬考試、專項練習與錯題重練，附完整繁中解析。",
  },
  {
    icon: "🃏",
    title: "智慧單字記憶",
    desc: "1-6 級分級單字庫，SM-2 間隔重複演算法自動安排最佳復習時機。",
  },
  {
    icon: "📖",
    title: "系統化文法庫",
    desc: "依等級整理文法點：結構公式、韓中對照例句與常見錯誤提醒。",
  },
  {
    icon: "🎧",
    title: "聽力專項訓練",
    desc: "分級聽力素材，支援 0.5x–1.25x 調速、逐句播放與韓中對照文字稿。",
  },
  {
    icon: "📊",
    title: "學習數據分析",
    desc: "正確率趨勢、單字掌握進度與弱項分析，學習成效一目了然。",
  },
  {
    icon: "🔥",
    title: "連續學習打卡",
    desc: "每日學習目標與連續天數紀錄，養成穩定備考習慣。",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-surface">
      {/* 頂欄 */}
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-content items-center justify-between px-4 py-3 lg:px-8">
          <span className="flex items-center gap-2 text-lg font-bold text-ink">
            🇰🇷 TOPIK <span className="text-primary">Master</span>
          </span>
          <nav className="flex items-center gap-3">
            <Link href="/login" className="text-sm font-medium text-slate-600 hover:text-primary">
              登入
            </Link>
            <Link href="/register" className="btn-primary !px-4 !py-2 text-sm">
              免費註冊
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-content px-4 py-16 text-center lg:py-24">
        <p className="mb-4 inline-block rounded-full bg-primary-light px-4 py-1.5 text-sm font-medium text-primary">
          專為台灣韓文學習者設計 · 繁體中文介面
        </p>
        <h1 className="mx-auto max-w-3xl text-3xl font-bold leading-tight text-ink lg:text-5xl">
          韓檢備考，一個平台就夠
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-600 lg:text-lg">
          TOPIK Master 涵蓋題庫練習、單字記憶、文法教學與聽力訓練，
          搭配學習數據分析，幫助你高效率通過 TOPIK I 與 TOPIK II。
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link href="/register" className="btn-primary text-base">
            立即開始學習 →
          </Link>
          <Link href="/practice" className="btn-outline text-base">
            先試做模擬題
          </Link>
        </div>
        <p className="mt-10 font-kr text-2xl text-slate-300">한국어능력시험, 같이 준비해요!</p>
      </section>

      {/* 功能亮點 */}
      <section className="mx-auto max-w-content px-4 pb-20 lg:px-8">
        <h2 className="mb-8 text-center text-2xl font-bold text-ink">六大核心功能</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <div key={f.title} className="card">
              <div className="mb-3 text-3xl">{f.icon}</div>
              <h3 className="mb-1.5 font-bold text-ink">{f.title}</h3>
              <p className="text-sm leading-relaxed text-slate-600">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary py-14 text-center text-white">
        <h2 className="text-2xl font-bold">準備好挑戰目標等級了嗎？</h2>
        <p className="mt-2 text-blue-100">免費註冊，馬上開始你的韓檢學習計畫。</p>
        <Link
          href="/register"
          className="mt-6 inline-block rounded-xl bg-white px-6 py-3 font-medium text-primary transition hover:bg-blue-50"
        >
          免費註冊
        </Link>
      </section>

      <footer className="py-8 text-center text-sm text-slate-400">
        © 2026 TOPIK Master — 韓檢全方位學習平台
      </footer>
    </div>
  );
}
