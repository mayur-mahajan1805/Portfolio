import React from 'react';

const projects = [
  {
    title: 'Project Alpha',
    description: 'A full-stack web application built with React, Node.js and PostgreSQL. Features real-time updates and a responsive design.',
    tags: ['React', 'Node.js', 'PostgreSQL', 'Docker'],
    link: '#',
  },
  {
    title: 'Project Beta',
    description: 'An e-commerce platform with secure payments, product management and an admin dashboard built on Next.js.',
    tags: ['Next.js', 'Stripe', 'MongoDB', 'Tailwind'],
    link: '#',
  },
  {
    title: 'Project Gamma',
    description: 'A real-time dashboard that aggregates analytics data and visualises it through interactive charts and graphs.',
    tags: ['TypeScript', 'GraphQL', 'Redis', 'AWS'],
    link: '#',
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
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
          // Selected Work
        </p>
        <h2 style={{
          fontFamily: "'Syne', sans-serif",
          fontSize: 'clamp(32px, 5vw, 56px)',
          fontWeight: 800,
          color: '#ffffff',
          lineHeight: 1.1,
        }}>
          Featured <span style={{ color: '#F5A623' }}>Projects</span>
        </h2>
      </div>

      {/* Projects Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '24px',
      }}>
        {projects.map(({ title, description, tags, link }) => (
          <div
            key={title}
            style={{
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(245,166,35,0.15)',
              borderRadius: '12px',
              padding: '32px',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
              transition: 'border-color 200ms ease, transform 200ms ease',
              cursor: 'pointer',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = 'rgba(245,166,35,0.5)';
              e.currentTarget.style.transform = 'translateY(-4px)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = 'rgba(245,166,35,0.15)';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            <h3 style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: '20px',
              fontWeight: 700,
              color: '#ffffff',
            }}>
              {title}
            </h3>
            <p style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '14px',
              color: '#888888',
              lineHeight: 1.7,
              flex: 1,
            }}>
              {description}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {tags.map((tag) => (
                <span
                  key={tag}
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '11px',
                    color: '#F5A623',
                    background: 'rgba(245,166,35,0.1)',
                    border: '1px solid rgba(245,166,35,0.25)',
                    borderRadius: '4px',
                    padding: '4px 10px',
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
            <a
              href={link}
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: '13px',
                fontWeight: 600,
                color: '#F5A623',
                textDecoration: 'none',
                letterSpacing: '0.05em',
              }}
            >
              View Project →
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
