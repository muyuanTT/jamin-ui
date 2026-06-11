'use client';

import { useState } from 'react';

interface Project {
  title: string;
  description: string;
  image: string;
  tags: string[];
  liveUrl: string;
  githubUrl: string;
  featured: boolean;
}

const projects: Project[] = [
  {
    title: '电商平台',
    description: '一个功能完整的现代化电商平台，包含商品管理、购物车、支付集成和用户管理等功能。采用 Next.js 和 Stripe 构建。',
    image: '🛒',
    tags: ['Next.js', 'TypeScript', 'Stripe', 'PostgreSQL'],
    liveUrl: '#',
    githubUrl: '#',
    featured: true,
  },
  {
    title: '任务管理系统',
    description: '团队协作工具，支持项目管理、任务分配、进度跟踪和实时通知。使用 React 和 Node.js 开发。',
    image: '📋',
    tags: ['React', 'Node.js', 'Socket.io', 'MongoDB'],
    liveUrl: '#',
    githubUrl: '#',
    featured: true,
  },
  {
    title: 'AI 聊天助手',
    description: '基于 GPT 的智能聊天应用，支持多轮对话、上下文理解和自定义角色设定。',
    image: '🤖',
    tags: ['React', 'OpenAI', 'Python', 'FastAPI'],
    liveUrl: '#',
    githubUrl: '#',
    featured: true,
  },
  {
    title: '个人博客',
    description: '使用 MDX 技术构建的个人博客，支持代码高亮、评论系统和 RSS 订阅。',
    image: '📝',
    tags: ['Next.js', 'MDX', 'Tailwind CSS'],
    liveUrl: '#',
    githubUrl: '#',
    featured: false,
  },
  {
    title: '音乐播放器',
    description: '在线音乐播放器，支持播放列表、歌词显示和音频可视化效果。',
    image: '🎵',
    tags: ['Vue.js', 'Web Audio API', 'Canvas'],
    liveUrl: '#',
    githubUrl: '#',
    featured: false,
  },
  {
    title: '天气预报应用',
    description: '简洁美观的天气应用，支持多城市查询、7天预报和天气预警。',
    image: '🌤️',
    tags: ['React', 'Weather API', 'Charts'],
    liveUrl: '#',
    githubUrl: '#',
    featured: false,
  },
];

export default function Projects() {
  const [filter, setFilter] = useState<'all' | 'featured'>('all');

  const filteredProjects =
    filter === 'all' ? projects : projects.filter((p) => p.featured);

  return (
    <section id="projects" className="py-20">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          <span className="gradient-text">项目作品</span>
        </h2>
        <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto">
          我参与开发的一些精选项目
        </p>

        {/* Filter Buttons */}
        <div className="flex justify-center gap-4 mb-12">
          <button
            onClick={() => setFilter('all')}
            className={`px-6 py-2 rounded-full transition-all duration-300 ${
              filter === 'all'
                ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white'
                : 'glass text-gray-300 hover:text-white'
            }`}
          >
            全部项目
          </button>
          <button
            onClick={() => setFilter('featured')}
            className={`px-6 py-2 rounded-full transition-all duration-300 ${
              filter === 'featured'
                ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white'
                : 'glass text-gray-300 hover:text-white'
            }`}
          >
            精选项目
          </button>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <div
              key={project.title}
              className="glass rounded-2xl overflow-hidden card-hover group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Project Image/Icon */}
              <div className="h-48 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center text-6xl group-hover:scale-110 transition-transform duration-300">
                {project.image}
              </div>

              {/* Project Info */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-semibold">{project.title}</h3>
                  {project.featured && (
                    <span className="px-2 py-1 text-xs bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full">
                      精选
                    </span>
                  )}
                </div>

                <p className="text-gray-400 text-sm mb-4 line-clamp-3">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 text-xs bg-white/5 rounded-full text-gray-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-4">
                  <a
                    href={project.liveUrl}
                    className="flex-1 py-2 text-center text-sm bg-gradient-to-r from-indigo-500 to-purple-500 rounded-lg hover:opacity-90 transition-opacity"
                  >
                    在线预览
                  </a>
                  <a
                    href={project.githubUrl}
                    className="flex-1 py-2 text-center text-sm glass rounded-lg hover:bg-white/10 transition-colors"
                  >
                    源代码
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View More Button */}
        <div className="text-center mt-12">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 glass rounded-full hover:bg-white/10 transition-colors"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
            查看更多项目
          </a>
        </div>
      </div>
    </section>
  );
}
