export default function About() {
  const stats = [
    { number: '5+', label: 'Years Experience' },
    { number: '50+', label: 'Projects Completed' },
    { number: '30+', label: 'Happy Clients' },
    { number: '10+', label: 'Awards Won' },
  ];

  return (
    <section id="about" className="section">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left column - Image placeholder */}
          <div className="relative">
            <div className="aspect-[4/5] bg-[#111] border border-[#222] flex items-center justify-center">
              <div className="text-center text-[#737373]">
                <div className="text-6xl mb-4">👨‍💻</div>
                <p className="text-sm">Photo placeholder</p>
              </div>
            </div>
            {/* Stats overlay */}
            <div className="absolute -bottom-8 -right-4 lg:-right-8 grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="bg-[#0a0a0a] border border-[#222] p-6 min-w-[140px]"
                >
                  <div className="text-2xl font-semibold mb-1">{stat.number}</div>
                  <div className="text-small">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right column - Content */}
          <div className="flex flex-col justify-center pt-16 lg:pt-0">
            <p className="text-small mb-4">About me</p>
            <h2 className="text-heading mb-6">
              Crafting digital products with passion & precision
            </h2>
            <div className="space-y-4 text-body">
              <p>
                I&apos;m a full-stack developer and designer based in Shanghai, China.
                With over 5 years of experience, I specialize in creating beautiful,
                functional, and user-centered digital experiences.
              </p>
              <p>
                My approach combines strategic thinking with attention to detail.
                I believe that great design is not just about aesthetics, but about
                solving real problems and creating meaningful connections.
              </p>
              <p>
                When I&apos;m not coding, you&apos;ll find me exploring new technologies,
                contributing to open source, or sharing knowledge through technical writing.
              </p>
            </div>

            <div className="mt-8">
              <a href="#contact" className="btn btn-secondary">
                Download Resume
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
