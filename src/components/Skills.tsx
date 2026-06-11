const skills = [
  { category: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'Vue.js', 'Tailwind CSS'] },
  { category: 'Backend', items: ['Node.js', 'Python', 'PostgreSQL', 'GraphQL', 'REST APIs'] },
  { category: 'Design', items: ['Figma', 'UI/UX Design', 'Prototyping', 'Design Systems'] },
  { category: 'Tools', items: ['Git', 'Docker', 'AWS', 'Vercel', 'CI/CD'] },
];

export default function Skills() {
  return (
    <section className="section border-t border-[#222]">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-16">
          <div>
            <p className="text-small mb-4">Expertise</p>
            <h2 className="text-heading">
              Skills &<br />Technologies
            </h2>
          </div>
          <div className="flex items-end">
            <p className="text-body">
              I work across the entire stack, from designing user interfaces to
              building scalable backend systems. Here are the tools and technologies
              I use most frequently.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {skills.map((skillGroup) => (
            <div key={skillGroup.category}>
              <h3 className="text-sm font-medium mb-4 text-[#737373]">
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
