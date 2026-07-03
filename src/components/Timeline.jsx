import React from 'react';

const events = [
  { year: '2024', title: 'Senior Fullstack Developer', org: 'Freelance', desc: 'Delivering end-to-end web solutions for clients across 5+ countries.' },
  { year: '2023', title: 'Backend Engineer', org: 'Tech Startup', desc: 'Built scalable microservices handling 100k+ daily requests.' },
  { year: '2022', title: 'Frontend Developer', org: 'Digital Agency', desc: 'Led UI development for 10+ client projects using React and Next.js.' },
  { year: '2021', title: 'Started Coding Journey', org: 'Self-taught', desc: 'Began with Python and JavaScript, built first production app within 6 months.' },
];

const Timeline = () => {
  return (
    <section
      id="timeline"
      style={{
        padding: '100px 32px',
        maxWidth: '1280px',
        margin: '0 auto',
      }}
    >
      <div style={{ marginBottom: '64px' }}>
        <p style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '13px',
          color: '#F5A623',
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          marginBottom: '12px',
        }}>
          // Journey
        </p>
        <h2 style={{
          fontFamily: "'Syne', sans-serif",
          fontSize: 'clamp(32px, 5vw, 56px)',
          fontWeight: 800,
          color: '#ffffff',
          lineHeight: 1.1,
        }}>
          My <span style={{ color: '#F5A623' }}>Timeline</span>
        </h2>
      </div>

      <div style={{ position: 'relative', paddingLeft: '32px' }}>
        {/* Vertical line */}
        <div style={{
          position: 'absolute',
          left: 0,
          top: 0,
          bottom: 0,
          width: '1px',
          background: 'rgba(245,166,35,0.2)',
        }} />

        <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
          {events.map(({ year, title, org, desc }) => (
            <div key={year} style={{ position: 'relative' }}>
              {/* Dot */}
              <div style={{
                position: 'absolute',
                left: '-40px',
                top: '4px',
                width: '10px',
                height: '10px',
                borderRadius: '50%',
                background: '#F5A623',
                border: '2px solid #0D0D0D',
                boxShadow: '0 0 0 3px rgba(245,166,35,0.2)',
              }} />

              <div style={{ marginBottom: '4px' }}>
                <span style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '12px',
                  color: '#F5A623',
                  letterSpacing: '0.1em',
                }}>
                  {year}
                </span>
              </div>
              <h3 style={{
                fontFamily: "'Syne', sans-serif",
                fontSize: '18px',
                fontWeight: 700,
                color: '#ffffff',
                marginBottom: '4px',
              }}>
                {title}
              </h3>
              <div style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: '13px',
                color: '#F5A623',
                marginBottom: '8px',
                fontWeight: 500,
              }}>
                {org}
              </div>
              <p style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: '14px',
                color: '#777777',
                lineHeight: 1.7,
              }}>
                {desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Timeline;
