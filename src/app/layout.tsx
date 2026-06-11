import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jamin | 全栈开发者 & UI/UX 设计师",
  description: "个人作品集网站 - 专注于创造优雅、高性能的数字化体验",
  keywords: ["全栈开发", "前端开发", "React", "Next.js", "UI/UX设计"],
  authors: [{ name: "Jamin" }],
  openGraph: {
    title: "Jamin | 全栈开发者 & UI/UX 设计师",
    description: "个人作品集网站 - 专注于创造优雅、高性能的数字化体验",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
