export default function About() {
  const stats = [
    { number: '5+', label: '年开发经验' },
    { number: '50+', label: '完成项目' },
    { number: '30+', label: '满意客户' },
    { number: '10+', label: '技术认证' },
  ];

  return (
    <section id="about" className="py-20">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          <span className="gradient-text">关于我</span>
        </h2>
        <p className="text-gray-400 text-center mb-16 max-w-2xl mx-auto">
          了解我的背景、经历和设计理念
        </p>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image/Visual Side */}
          <div className="relative">
            <div className="glass rounded-2xl p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-full blur-2xl" />
              <div className="relative z-10 space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center text-3xl">
                    🎯
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">使命</h3>
                    <p className="text-gray-400">用技术解决实际问题</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-r from-purple-500 to-cyan-500 flex items-center justify-center text-3xl">
                    💡
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">理念</h3>
                    <p className="text-gray-400">简洁、优雅、用户至上</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-r from-cyan-500 to-indigo-500 flex items-center justify-center text-3xl">
                    🚀
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">目标</h3>
                    <p className="text-gray-400">创造卓越的数字体验</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Text Side */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold">
              热爱技术，追求卓越
            </h3>
            <p className="text-gray-300 leading-relaxed">
              我是一名充满激情的前端开发者，拥有超过5年的Web开发经验。
              专注于创建高性能、用户友好的现代Web应用程序。
            </p>
            <p className="text-gray-300 leading-relaxed">
              我相信好的代码不仅仅是能运行的代码，更是优雅、可维护、
              可扩展的代码。在每个项目中，我都致力于将设计美学与技术实现完美结合。
            </p>
            <p className="text-gray-300 leading-relaxed">
              当不在编码时，我喜欢学习新技术、参与开源项目，
              并与志同道合的开发者交流经验。
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="glass rounded-lg p-4 text-center card-hover"
                >
                  <div className="text-2xl font-bold gradient-text">
                    {stat.number}
                  </div>
                  <div className="text-sm text-gray-400">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
