export default function Hero() {
  return (
    <section className="min-h-screen flex items-center pt-20">
      <div className="container">
        <div className="max-w-4xl">
          <p className="text-small mb-6 animate-fade-in">
            Hello, I&apos;m
          </p>

          <h1 className="text-display mb-8 animate-fade-in" style={{ animationDelay: '0.1s' }}>
            Jamin<span className="text-[#737373]">.</span>
          </h1>

          <h2 className="text-heading mb-8 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            Full Stack Developer &<br />
            UI/UX Designer
          </h2>

          <p className="text-subheading max-w-xl mb-12 animate-fade-in" style={{ animationDelay: '0.3s' }}>
            I craft thoughtful digital experiences that blend aesthetics with functionality.
            Currently focused on building products that make a difference.
          </p>

          <div className="flex flex-wrap gap-4 animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <a href="#work" className="btn btn-primary">
              View my work
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a href="#contact" className="btn btn-secondary">
              Get in touch
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 hidden md:block">
          <div className="w-6 h-10 border border-[#333] rounded-full flex justify-center pt-2">
            <div className="w-1 h-2 bg-[#737373] rounded-full animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  );
}
