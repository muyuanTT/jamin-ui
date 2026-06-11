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
    title: 'E-Commerce Platform',
    category: 'Web Development',
    description: 'A modern e-commerce solution with seamless checkout experience and real-time inventory management.',
    year: '2024',
    image: '🛒',
    tags: ['Next.js', 'Stripe', 'PostgreSQL'],
  },
  {
    id: 2,
    title: 'Task Management System',
    category: 'SaaS Product',
    description: 'Collaborative project management tool with real-time updates and team collaboration features.',
    year: '2024',
    image: '📋',
    tags: ['React', 'Node.js', 'Socket.io'],
  },
  {
    id: 3,
    title: 'AI Chat Assistant',
    category: 'AI/ML',
    description: 'Intelligent conversational AI with natural language processing and context awareness.',
    year: '2023',
    image: '🤖',
    tags: ['React', 'OpenAI', 'Python'],
  },
  {
    id: 4,
    title: 'Personal Blog',
    category: 'Web Development',
    description: 'Minimal blog platform with MDX support, syntax highlighting, and RSS feed.',
    year: '2023',
    image: '📝',
    tags: ['Next.js', 'MDX', 'Tailwind'],
  },
];

const categories = ['All', 'Web Development', 'SaaS Product', 'AI/ML'];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="work" className="section border-t border-[#222]">
      <div className="container">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-12">
          <div>
            <p className="text-small mb-4">Selected Work</p>
            <h2 className="text-heading">
              Featured<br />Projects
            </h2>
          </div>

          {/* Filter */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 text-sm transition-colors ${
                  activeCategory === category
                    ? 'bg-white text-black'
                    : 'bg-transparent text-[#737373] hover:text-white border border-[#333]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group cursor-pointer"
            >
              <div className="aspect-[4/3] bg-[#111] border border-[#222] flex items-center justify-center mb-6 group-hover:border-[#444] transition-colors">
                <span className="text-6xl group-hover:scale-110 transition-transform">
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

              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-small px-3 py-1 border border-[#333]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        {/* View All */}
        <div className="mt-16 text-center">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
          >
            View All Projects on GitHub
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
