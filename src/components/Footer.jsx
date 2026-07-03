import React from 'react';

const Footer = () => {
  return (
    <footer
      style={{
        borderTop: '1px solid rgba(245,166,35,0.1)',
        padding: '32px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '16px',
        maxWidth: '1280px',
        margin: '0 auto',
      }}
    >
      <div className="group flex items-center font-mono text-[15px] font-medium text-[#F5A623] cursor-pointer">
        <span className="opacity-0 -translate-x-2 transition-all duration-300 ease-out group-hover:opacity-100 group-hover:translate-x-0 text-white/50 mr-1">
          &lt;
        </span>
        <span className="transition-colors duration-300 group-hover:text-amber-300 group-hover:drop-shadow-[0_0_8px_rgba(251,191,36,0.5)]">
          Mayur.dev
        </span>
        <span className="opacity-0 translate-x-2 transition-all duration-300 ease-out group-hover:opacity-100 group-hover:translate-x-0 text-white/50 ml-1">
          /&gt;
        </span>
      </div>

      <p style={{
        fontFamily: "'DM Sans', sans-serif",
        fontSize: '13px',
        color: '#555555',
        margin: 0,
      }}>
        © {new Date().getFullYear()} Mayur Mahajan. All rights reserved.
      </p>

      <div style={{ display: 'flex', gap: '24px' }}>
        {['GitHub', 'LinkedIn', 'Twitter'].map((social) => (
          <a
            key={social}
            href="#"
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '13px',
              color: '#555555',
              textDecoration: 'none',
              transition: 'color 200ms ease',
            }}
            onMouseEnter={e => e.currentTarget.style.color = '#F5A623'}
            onMouseLeave={e => e.currentTarget.style.color = '#555555'}
          >
            {social}
          </a>
        ))}
      </div>
    </footer>
  );
};

export default Footer;
