import React from 'react';

const Freelance = () => {
  return (
    <section
      id="process"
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
          // How I Work
        </p>
        <h2 style={{
          fontFamily: "'Syne', sans-serif",
          fontSize: 'clamp(32px, 5vw, 56px)',
          fontWeight: 800,
          color: '#ffffff',
          lineHeight: 1.1,
        }}>
          My <span style={{ color: '#F5A623' }}>Process</span>
        </h2>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '24px',
      }}>
        {[
          { step: '01', title: 'Discovery', desc: 'Understanding your goals, audience and technical requirements.' },
          { step: '02', title: 'Design', desc: 'Wireframes, prototypes and a clear visual direction.' },
          { step: '03', title: 'Build', desc: 'Clean, scalable code with regular progress updates.' },
          { step: '04', title: 'Deliver', desc: 'Tested, deployed and handed over with full documentation.' },
        ].map(({ step, title, desc }) => (
          <div
            key={step}
            style={{
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(245,166,35,0.12)',
              borderRadius: '12px',
              padding: '32px 28px',
            }}
          >
            <div style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '36px',
              fontWeight: 500,
              color: 'rgba(245,166,35,0.2)',
              marginBottom: '16px',
            }}>
              {step}
            </div>
            <h3 style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: '20px',
              fontWeight: 700,
              color: '#ffffff',
              marginBottom: '12px',
            }}>
              {title}
            </h3>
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
    </section>
  );
};

export default Freelance;
