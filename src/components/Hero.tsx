export default function Hero() {
  return (
    <section className="min-h-screen flex items-center pt-20" aria-labelledby="hero-heading">
      <div className="container">
        <div className="max-w-4xl">
          <p className="text-small mb-6 animate-fade-in" aria-hidden="true">
            你好，我是
          </p>

          <h1 id="hero-heading" className="text-display mb-8 animate-fade-in" style={{ animationDelay: '0.1s' }}>
            Jamin<span className="text-[#a3a3a3]">.</span>
          </h1>

          <h2 className="text-heading mb-8 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            UI/UX 设计师
          </h2>

          <p className="text-subheading max-w-xl mb-12 animate-fade-in" style={{ animationDelay: '0.3s' }}>
            我专注于创造兼具美感与功能的数字化体验，
            致力于打造真正有价值的产品。
          </p>

          <div className="flex flex-wrap gap-4 mt-20 animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <a href="#work" className="btn btn-primary">
              查看作品
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a href="#contact" className="btn btn-secondary">
              联系我
            </a>
          </div>
        </div>

        {/* Scroll indicator - Hidden from screen readers */}
        <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 hidden md:block" aria-hidden="true">
          <div className="w-6 h-10 border border-[#262626] rounded-full flex justify-center pt-2">
            <div className="w-1 h-2 bg-[#a3a3a3] rounded-full animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  );
}
