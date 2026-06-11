'use client';

import { useState } from 'react';

interface Skill {
  name: string;
  level: number;
  icon: string;
}

interface SkillCategory {
  name: string;
  skills: Skill[];
}

const skillCategories: SkillCategory[] = [
  {
    name: '前端开发',
    skills: [
      { name: 'React / Next.js', level: 95, icon: '⚛️' },
      { name: 'TypeScript', level: 90, icon: '📘' },
      { name: 'Vue.js', level: 85, icon: '💚' },
      { name: 'Tailwind CSS', level: 95, icon: '🎨' },
      { name: 'HTML5 / CSS3', level: 98, icon: '🌐' },
    ],
  },
  {
    name: '后端开发',
    skills: [
      { name: 'Node.js', level: 90, icon: '🟢' },
      { name: 'Python', level: 80, icon: '🐍' },
      { name: 'PostgreSQL', level: 85, icon: '🐘' },
      { name: 'GraphQL', level: 75, icon: '◈' },
      { name: 'REST APIs', level: 95, icon: '🔗' },
    ],
  },
  {
    name: '工具 & 其他',
    skills: [
      { name: 'Git / GitHub', level: 95, icon: '📦' },
      { name: 'Docker', level: 80, icon: '🐳' },
      { name: 'AWS / Vercel', level: 85, icon: '☁️' },
      { name: 'Figma', level: 75, icon: '🎯' },
      { name: 'CI/CD', level: 80, icon: '🔄' },
    ],
  },
];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState(0);

  return (
    <section id="skills" className="py-20">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          <span className="gradient-text">技能专长</span>
        </h2>
        <p className="text-gray-400 text-center mb-16 max-w-2xl mx-auto">
          我掌握的技术栈和工具
        </p>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {skillCategories.map((category, index) => (
            <button
              key={category.name}
              onClick={() => setActiveCategory(index)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                activeCategory === index
                  ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white'
                  : 'glass text-gray-300 hover:text-white'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories[activeCategory].skills.map((skill, index) => (
            <div
              key={skill.name}
              className="glass rounded-xl p-6 card-hover"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-center gap-4 mb-4">
                <span className="text-3xl">{skill.icon}</span>
                <div className="flex-1">
                  <h3 className="font-semibold text-lg">{skill.name}</h3>
                  <span className="text-sm text-gray-400">{skill.level}%</span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full transition-all duration-1000 ease-out"
                  style={{ width: `${skill.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Additional Skills Tags */}
        <div className="mt-16 text-center">
          <h3 className="text-xl font-semibold mb-6">其他技能</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {['Redux', 'Jest', 'Webpack', 'Vite', 'Prisma', 'Redis', 'Linux', 'Agile', 'Scrum', 'UI/UX Design', 'Responsive Design', 'Performance Optimization'].map(
              (skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 glass rounded-full text-sm text-gray-300 hover:text-white transition-colors"
                >
                  {skill}
                </span>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
