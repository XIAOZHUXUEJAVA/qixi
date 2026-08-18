import type { Metadata } from "next";
import "@fontsource/lxgw-wenkai/300.css";
import "@fontsource/lxgw-wenkai/500.css";
import "@fontsource/lxgw-wenkai/700.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "七夕 · 星河长情｜东方文化数字展览",
  description: "穿越千年的浪漫，聆听中国人的爱情故事。探索七夕文化、诗词、传说与传统习俗。",
  keywords: ["七夕", "中国传统文化", "牛郎织女", "东方美学", "数字展览"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body className="font-lxgw antialiased">{children}</body>
    </html>
  );
}
