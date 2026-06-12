export default function About() {
  const stats = [
    { number: '5+', label: '年开发经验' },
    { number: '50+', label: '完成项目' },
    { number: '30+', label: '满意客户' },
    { number: '10+', label: '技术认证' },
  ];

  return (
    <section id="about" className="section" aria-labelledby="about-heading">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left column - Image placeholder */}
          <div className="relative">
            <div className="aspect-[4/5] bg-[#171717] border border-[#262626] flex items-center justify-center">
              <div className="text-center text-[#a3a3a3]">
                <div className="text-6xl mb-4" aria-hidden="true">👨‍💻</div>
                <p className="text-sm">照片占位符</p>
              </div>
            </div>
            {/* Stats overlay */}
            <div className="absolute -bottom-8 -right-4 lg:-right-8 grid grid-cols-2 gap-4" role="list" aria-label="统计数据">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="bg-[#0a0a0a] border border-[#262626] p-6 min-w-[140px]"
                  role="listitem"
                >
                  <div className="text-2xl font-semibold mb-1">{stat.number}</div>
                  <div className="text-small">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right column - Content */}
          <div className="flex flex-col justify-center pt-16 lg:pt-0">
            <p className="text-small mb-4" id="about-heading">关于我</p>
            <h2 className="text-heading mb-6">
              用热情与匠心打造数字产品
            </h2>
            <div className="space-y-4 text-body">
              <p>
                我是一名全栈开发者，现居上海。
                拥有超过 5 年的开发经验，专注于创造美观、实用、以用户为中心的数字体验。
              </p>
              <p>
                我的设计理念融合了战略思维与细节把控。
                我相信优秀的设计不仅仅是视觉上的美感，更是解决实际问题、创造有意义连接的过程。
              </p>
              <p>
                工作之余，我热衷于探索新技术、参与开源项目，
                并通过技术写作分享知识与经验。
              </p>
            </div>

            <div className="mt-8">
              <a href="#contact" className="btn btn-secondary">
                下载简历
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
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
