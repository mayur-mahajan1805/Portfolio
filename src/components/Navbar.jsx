import React, { useState, useEffect } from 'react';
import { Link } from 'react-scroll';

const navLinks = [
  { label: 'ABOUT',    to: 'about'    },
  { label: 'PROJECTS', to: 'projects' },
  { label: 'PROCESS',  to: 'process'  },
  { label: 'STACKS',   to: 'stacks'   },
  { label: 'CONTACT',  to: 'contact'  },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState('about');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        width: '100%',
        transition: 'background 200ms ease, border-color 200ms ease, backdrop-filter 200ms ease',
        background: scrolled ? 'rgba(13,13,13,0.95)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled
          ? '1px solid rgba(245,166,35,0.2)'
          : '1px solid transparent',
      }}
    >
      <div
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '0 32px',
          height: '68px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {/* ── LEFT: Logo ── */}
        <a
          href="#"
          className="group flex items-center font-mono text-[18px] font-medium text-[#F5A623] no-underline tracking-[0.02em] shrink-0 cursor-pointer"
        >
          <span className="opacity-0 -translate-x-2 transition-all duration-300 ease-out group-hover:opacity-100 group-hover:translate-x-0 text-white/50 mr-1">
            &lt;
          </span>
          <span className="transition-colors duration-300 group-hover:text-amber-300 group-hover:drop-shadow-[0_0_8px_rgba(251,191,36,0.5)]">
            Mayur.dev
          </span>
          <span className="opacity-0 translate-x-2 transition-all duration-300 ease-out group-hover:opacity-100 group-hover:translate-x-0 text-white/50 ml-1">
            /&gt;
          </span>
        </a>

        {/* ── CENTER-RIGHT: Nav Links ── */}
        <nav
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '32px',
            marginLeft: 'auto',
            marginRight: '40px',
          }}
        >
          {navLinks.map(({ label, to }) => {
            const isActive = activeLink === to;
            return (
              <Link
                key={to}
                to={to}
                spy={true}
                smooth={true}
                duration={500}
                offset={-68}
                onSetActive={() => setActiveLink(to)}
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: '13px',
                  fontWeight: 500,
                  textTransform: 'uppercase',
                  letterSpacing: '0.15em',
                  color: isActive ? '#F5A623' : '#ffffff',
                  cursor: 'pointer',
                  textDecoration: 'none',
                  paddingBottom: '4px',
                  borderBottom: isActive
                    ? '2px solid #F5A623'
                    : '2px solid transparent',
                  transition: 'color 200ms ease, border-color 200ms ease',
                }}
                onMouseEnter={e => {
                  if (!isActive) e.currentTarget.style.color = '#F5A623';
                }}
                onMouseLeave={e => {
                  if (!isActive) e.currentTarget.style.color = '#ffffff';
                }}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        {/* ── FAR RIGHT: Connect Button ── */}
        <Link
          to="contact"
          smooth={true}
          duration={500}
          offset={-68}
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: '13px',
            fontWeight: 700,
            color: '#0D0D0D',
            background: '#F5A623',
            padding: '10px 28px',
            borderRadius: '6px',
            cursor: 'pointer',
            textDecoration: 'none',
            border: 'none',
            outline: 'none',
            display: 'inline-block',
            transition: 'background 200ms ease, color 200ms ease',
            flexShrink: 0,
          }}
          onMouseEnter={e => {
            e.currentTarget.style.background = '#ffffff';
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = '#F5A623';
          }}
        >
          Connect
        </Link>
      </div>
    </header>
  );
};

export default Navbar;
