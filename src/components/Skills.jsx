import React from 'react';

const skills = [
  { category: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'] },
  { category: 'Backend', items: ['Node.js', 'Express', 'Python', 'REST APIs', 'GraphQL'] },
  { category: 'Database', items: ['PostgreSQL', 'MongoDB', 'Redis', 'Supabase', 'Prisma'] },
  { category: 'DevOps', items: ['Docker', 'GitHub Actions', 'Vercel', 'AWS', 'Linux'] },
];

const Skills = () => {
  return (
    <section
      id="stacks"
      style={{
        padding: '100px 32px',
        maxWidth: '1280px',
        margin: '0 auto',
      }}
    >
      {/* Section Header */}
      <div style={{ marginBottom: '64px' }}>
        <p style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '13px',
          color: '#F5A623',
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          marginBottom: '12px',
        }}>
          // Tech Arsenal
        </p>
        <h2 style={{
          fontFamily: "'Syne', sans-serif",
          fontSize: 'clamp(32px, 5vw, 56px)',
          fontWeight: 800,
          color: '#ffffff',
          lineHeight: 1.1,
        }}>
          My <span style={{ color: '#F5A623' }}>Stacks</span>
        </h2>
      </div>

      {/* Skills Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
        gap: '24px',
      }}>
        {skills.map(({ category, items }) => (
          <div
            key={category}
            style={{
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(245,166,35,0.15)',
              borderRadius: '12px',
              padding: '28px',
            }}
          >
            <h3 style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '11px',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.15em',
              color: '#F5A623',
              marginBottom: '20px',
            }}>
              {category}
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              {items.map((skill) => (
                <span
                  key={skill}
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '13px',
                    color: '#cccccc',
                    background: 'rgba(245,166,35,0.08)',
                    border: '1px solid rgba(245,166,35,0.2)',
                    borderRadius: '6px',
                    padding: '6px 14px',
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
