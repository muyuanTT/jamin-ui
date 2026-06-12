const skills = [
  { category: '前端开发', items: ['React', 'Next.js', 'TypeScript', 'Vue.js', 'Tailwind CSS'] },
  { category: '后端开发', items: ['Node.js', 'Python', 'PostgreSQL', 'GraphQL', 'REST APIs'] },
  { category: '设计', items: ['Figma', 'UI/UX 设计', '原型设计', '设计系统'] },
  { category: '工具', items: ['Git', 'Docker', 'AWS', 'Vercel', 'CI/CD'] },
];

export default function Skills() {
  return (
    <section className="section border-t border-[#262626]" aria-labelledby="skills-heading">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-16">
          <div>
            <p className="text-small mb-4" id="skills-heading">专业技能</p>
            <h2 className="text-heading">
              技术栈 &<br />工具
            </h2>
          </div>
          <div className="flex items-end">
            <p className="text-body">
              我精通从前端界面到后端系统的全栈开发，
              以下是我最常使用的工具和技术。
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8" role="list" aria-label="技能列表">
          {skills.map((skillGroup) => (
            <div key={skillGroup.category} role="listitem">
              <h3 className="text-sm font-medium mb-4 text-[#a3a3a3]">
                {skillGroup.category}
              </h3>
              <ul className="space-y-3">
                {skillGroup.items.map((skill) => (
                  <li key={skill} className="text-body">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
