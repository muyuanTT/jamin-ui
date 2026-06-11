export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold gradient-text">Jamin</span>
            <span className="text-gray-400">|</span>
            <span className="text-gray-400">个人作品集</span>
          </div>

          <p className="text-gray-400 text-sm text-center">
            © {currentYear} Jamin. 用 ❤️ 和 Next.js 构建
          </p>

          <div className="flex items-center gap-4">
            <a
              href="#hero"
              className="text-gray-400 hover:text-white transition-colors text-sm"
            >
              回到顶部 ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
