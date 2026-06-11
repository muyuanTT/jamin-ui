import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jamin | Full Stack Developer & UI/UX Designer",
  description: "Personal portfolio - Crafting thoughtful digital experiences that blend aesthetics with functionality.",
  keywords: ["Full Stack Developer", "UI/UX Designer", "React", "Next.js", "Web Development"],
  authors: [{ name: "Jamin" }],
  openGraph: {
    title: "Jamin | Full Stack Developer & UI/UX Designer",
    description: "Personal portfolio - Crafting thoughtful digital experiences.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#0a0a0a] text-[#fafafa]">
        {children}
      </body>
    </html>
  );
}
