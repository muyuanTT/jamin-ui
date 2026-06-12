export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 border-t border-[#262626]" role="contentinfo">
      <div className="container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-small">
            © {currentYear} Jamin. 保留所有权利。
          </p>

          <nav aria-label="页脚导航">
            <ul className="flex items-center gap-6">
              <li>
                <a href="#work" className="text-small hover:text-white transition-colors focus-visible:text-white">
                  作品
                </a>
              </li>
              <li>
                <a href="#about" className="text-small hover:text-white transition-colors focus-visible:text-white">
                  关于
                </a>
              </li>
              <li>
                <a href="#contact" className="text-small hover:text-white transition-colors focus-visible:text-white">
                  联系
                </a>
              </li>
            </ul>
          </nav>

          <a
            href="#"
            className="text-small hover:text-white transition-colors flex items-center gap-2 focus-visible:text-white"
            aria-label="回到页面顶部"
          >
            回到顶部
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
