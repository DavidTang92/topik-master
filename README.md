# TOPIK Master — 韓檢全方位學習平台

專為台灣韓文學習者設計的 TOPIK 學習網站（繁體中文介面），依據《TOPIK-Master-系統規格書 v1.0》開發。

🌐 **線上版本：https://davidtang92.github.io/topik-master/**

## 快速開始

```bash
npm install
npm run dev        # 開發模式 → http://localhost:3000
npm run build      # 正式建置（靜態輸出至 out/）
```

## 部署（GitHub Pages）

採 gh-pages 分支部署：`npm run build` 後將 `out/`（含 `.nojekyll`）推送到 `gh-pages` 分支，
GitHub Pages 即自動更新 https://davidtang92.github.io/topik-master/ 。

## 已實作功能

| 模組 | 內容 |
|------|------|
| 首頁 | 平台介紹、功能亮點、CTA 註冊 |
| 用戶系統 | 註冊（暱稱 / Email / 目標等級 / 每日目標）、登入、個人設定 |
| 模擬考試 | TOPIK I / II 模擬卷、倒數計時、自動交卷、成績單、等級判定（1-6 級）、各科答對率、逐題解析 |
| 專項練習 | 聽力 / 閱讀 / 寫作分類、難度篩選、答錯即時解析與相關文法連結 |
| 錯題本 | 自動收集錯題、依錯誤頻率排序、題型篩選、重練後自動標記掌握 |
| 單字系統 | 1-6 級分級單字庫、翻轉卡片、SM-2 間隔重複復習、選擇題測驗、發音播放 |
| 文法庫 | 分級文法點（結構公式 / 說明 / 韓中例句 / 常見錯誤）、韓中關鍵字搜尋、與題庫連動 |
| 聽力訓練 | 分級素材、0.5x–1.25x 調速、逐句播放、韓中對照文字稿、聽寫模式自動比對 |
| 學習儀表板 | 連續學習天數、今日目標達成率、正確率趨勢圖、單字掌握圓餅圖（Recharts） |
| RWD | 桌面側邊導航 / 手機底部導航，行動優先設計 |

## 技術棧

- **Next.js 14**（App Router）+ TypeScript
- **Tailwind CSS**（規格書色彩 / 字型規範：Noto Sans TC + Noto Sans KR）
- **Zustand** 狀態管理
- **Recharts** 圖表
- 音檔：瀏覽器 Web Speech API 韓文 TTS（體驗版）

## 體驗版說明（與正式版差異）

規格書的後端為 Supabase（PostgreSQL + Auth + Storage）。本版本為可立即執行的 MVP：

- **資料層**：學習進度、錯題本、SRS 進度儲存於瀏覽器 `localStorage`（[lib/storage.ts](lib/storage.ts)）。介面已按資料表設計（User / UserAnswer / VocabProgress / Bookmark / StudySession）封裝，之後將實作替換為 Supabase Client 即可平移，頁面不需改動。
- **認證**：本機帳號；Google / Line OAuth 待接 Supabase Auth。
- **音檔**：以韓文 TTS 取代 Supabase Storage 音檔，已支援規格的調速與逐句功能。
- **內容**：內建範例內容 — 題目 24 題（兩份模擬卷）、單字 48 個（每級 8 個）、文法 12 點、聽力 4 篇。擴充內容只需編輯 `lib/data/` 下的資料檔。

## 專案結構

```
topik-master/
  ├─ app/
  │   ├─ (auth)/            # 登入 / 註冊
  │   ├─ (main)/            # 儀表板、練習、單字、文法、聽力、設定
  │   └─ page.tsx           # 行銷首頁
  ├─ components/            # AppShell、QuestionCard、AudioButton
  ├─ lib/
  │   ├─ data/              # 題庫 / 單字 / 文法 / 聽力 內容資料
  │   ├─ srs.ts             # SM-2 間隔重複演算法
  │   ├─ storage.ts         # localStorage 資料層（未來換 Supabase）
  │   └─ speech.ts          # 韓文 TTS
  ├─ store/                 # Zustand store
  └─ types/                 # TypeScript 型別
```
