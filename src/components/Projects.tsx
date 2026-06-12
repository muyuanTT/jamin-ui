'use client';

import { useState } from 'react';

interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  year: string;
  image: string;
  tags: string[];
}

const projects: Project[] = [
  {
    id: 1,
    title: '电商平台',
    category: 'Web 开发',
    description: '现代化电商解决方案，支持无缝结账和实时库存管理。',
    year: '2024',
    image: '🛒',
    tags: ['Next.js', 'Stripe', 'PostgreSQL'],
  },
  {
    id: 2,
    title: '任务管理系统',
    category: 'SaaS 产品',
    description: '团队协作工具，支持实时更新和团队成员协作。',
    year: '2024',
    image: '📋',
    tags: ['React', 'Node.js', 'Socket.io'],
  },
  {
    id: 3,
    title: 'AI 聊天助手',
    category: 'AI/ML',
    description: '智能对话 AI，具备自然语言处理和上下文理解能力。',
    year: '2023',
    image: '🤖',
    tags: ['React', 'OpenAI', 'Python'],
  },
  {
    id: 4,
    title: '个人博客',
    category: 'Web 开发',
    description: '极简博客平台，支持 MDX、语法高亮和 RSS 订阅。',
    year: '2023',
    image: '📝',
    tags: ['Next.js', 'MDX', 'Tailwind'],
  },
];

const categories = ['全部', 'Web 开发', 'SaaS 产品', 'AI/ML'];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('全部');

  const filteredProjects =
    activeCategory === '全部'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="work" className="section border-t border-[#262626]" aria-labelledby="work-heading">
      <div className="container">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-12">
          <div>
            <p className="text-small mb-4" id="work-heading">精选作品</p>
            <h2 className="text-heading">
              项目<br />展示
            </h2>
          </div>

          {/* Filter - Accessible tabs */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="项目分类">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                role="tab"
                aria-selected={activeCategory === category}
                className={`px-4 py-2 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2 ${
                  activeCategory === category
                    ? 'bg-white text-black'
                    : 'bg-transparent text-[#a3a3a3] hover:text-white border border-[#262626]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6" role="tabpanel">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group cursor-pointer"
            >
              <div className="aspect-[4/3] bg-[#171717] border border-[#262626] flex items-center justify-center mb-6 group-hover:border-[#404040] transition-colors">
                <span className="text-6xl group-hover:scale-110 transition-transform" aria-hidden="true">
                  {project.image}
                </span>
              </div>

              <div className="flex items-start justify-between gap-4 mb-3">
                <h3 className="text-xl font-medium group-hover:underline">
                  {project.title}
                </h3>
                <span className="text-small">{project.year}</span>
              </div>

              <p className="text-body mb-4">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2" aria-label="技术栈">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-small px-3 py-1 border border-[#262626]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
