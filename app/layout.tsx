import type { Metadata } from "next";
import { Noto_Sans_TC, Noto_Sans_KR } from "next/font/google";
import "./globals.css";

const notoTC = Noto_Sans_TC({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-noto-tc",
});

const notoKR = Noto_Sans_KR({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-noto-kr",
});

export const metadata: Metadata = {
  title: {
    default: "TOPIK Master — 韓檢全方位學習平台",
    template: "%s | TOPIK Master",
  },
  description:
    "專為台灣韓文學習者設計的 TOPIK 韓檢學習平台：題庫練習、單字記憶、文法教學、聽力訓練，繁體中文介面助你高效備考。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-Hant">
      <body className={`${notoTC.variable} ${notoKR.variable} font-tc antialiased`}>
        {children}
      </body>
    </html>
  );
}
