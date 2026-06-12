import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jamin | UI/UX 设计师",
  description: "个人作品集 - 专注于创造兼具美感与功能的数字化体验",
  keywords: ["全栈开发", "UI/UX 设计", "React", "Next.js", "Web 开发"],
  authors: [{ name: "Jamin" }],
  openGraph: {
    title: "Jamin | UI/UX 设计师",
    description: "个人作品集 - 专注于创造兼具美感与功能的数字化体验",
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
      <body className="min-h-full flex flex-col bg-[#0a0a0a] text-[#fafafa]">
        {children}
      </body>
    </html>
  );
}
