import React, { useState, useEffect } from 'react';
import Lottie from 'lottie-react';
import developerAnimation from '../../public/developer.json';
import { motion } from 'framer-motion';



/* ═══════════════════════════════════════
   HERO COMPONENT
═══════════════════════════════════════ */
const Hero = () => {
  return (
    <section
      id="hero"
      style={{
        minHeight: '100vh',
        background: '#0D0D0D',
        display: 'flex',
        alignItems: 'center',
        padding: '100px 48px 60px',
        boxSizing: 'border-box',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          gap: '40px',
        }}
      >

        {/* ════ LEFT COL — 55% ════ */}
        <div style={{ flex: '0 0 55%', maxWidth: '55%' }}>

          {/* Eyebrow */}
          <p style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '13px',
            color: '#F5A623',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            margin: '0 0 24px 0',
          }}>
            // Fullstack Developer &amp; Freelancer
          </p>

          {/* Staggered heading — 58px, all white */}
          <div style={{ marginBottom: '28px' }}>
            {[
              { text: 'Building.',    ml: '0px'  },
              { text: 'Digital.',     ml: '30px' },
              { text: 'Experiences.', ml: '60px' },
            ].map(({ text, ml }) => (
              <div
                key={text}
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontSize: '58px',
                  fontWeight: 800,
                  color: '#F0F0F0',
                  lineHeight: 1.08,
                  marginLeft: ml,
                }}
              >
                {text}
              </div>
            ))}
          </div>

          {/* Tagline — 2 lines, 8px gap */}
          <div style={{ marginBottom: '36px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <p style={{
              fontFamily: "'DM Sans', sans-serif",
              fontStyle: 'italic',
              fontWeight: 600,
              fontSize: '17px',
              color: '#ffffff',
              margin: 0,
              lineHeight: 1.5,
            }}>
              Engineer by mindset. Creator by instinct. Freelancer by choice.
            </p>
            <p style={{
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 400,
              fontSize: '15px',
              color: 'rgba(255,255,255,0.65)',
              margin: 0,
              lineHeight: 1.6,
            }}>
              I build systems that think, products that last, and experiences people don't forget.
            </p>
          </div>

          {/* CTAs */}
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <a
              href="#projects"
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: '13px',
                fontWeight: 700,
                color: '#0D0D0D',
                background: '#F5A623',
                padding: '13px 32px',
                borderRadius: '6px',
                textDecoration: 'none',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                transition: 'background 200ms ease',
                display: 'inline-block',
              }}
              onMouseEnter={e => e.currentTarget.style.background = '#ffffff'}
              onMouseLeave={e  => e.currentTarget.style.background = '#F5A623'}
            >
              See My Work
            </a>
            <a
              href="/image/Mayur_Mahajan_General_Resume.pdf"
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: '13px',
                fontWeight: 700,
                color: '#ffffff',
                background: 'transparent',
                border: '1px solid rgba(255,255,255,0.2)',
                padding: '13px 32px',
                borderRadius: '6px',
                textDecoration: 'none',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                transition: 'border-color 200ms ease',
                display: 'inline-block',
              }}
              onMouseEnter={e => e.currentTarget.style.borderColor = '#F5A623'}
              onMouseLeave={e  => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'}
            >
              Download CV
            </a>
          </div>

          {/* Stats */}
          <div style={{ display: 'flex', gap: '36px', marginTop: '44px', flexWrap: 'wrap' }}>
            {[['5+', 'Projects'], ['3Y', 'Experience'], ['10+', 'Technologies']].map(([num, label]) => (
              <div key={label} style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                <span style={{
                  fontFamily: "'Syne', sans-serif",
                  fontSize: '26px',
                  fontWeight: 800,
                  color: '#F5A623',
                }}>
                  {num}
                </span>
                <span style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: '12px',
                  color: '#555555',
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                }}>
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* ════ RIGHT COL — 45% ════ */}
        <div
          className="relative flex flex-col items-center justify-center"
          style={{
            flex: '0 0 45%',
            maxWidth: '45%',
            width: '100%'
          }}
        >
          {/* Lottie animation wrapper with Orbiting badges */}
          <div style={{ position: 'relative' }}>
            {/* Glow Layer 1 */}
            <motion.div
              style={{
                position: 'absolute',
                width: '500px',
                height: '500px',
                background: 'radial-gradient(ellipse, rgba(245,166,35,0.18) 0%, rgba(245,166,35,0.06) 40%, transparent 70%)',
                borderRadius: '50%',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                filter: 'blur(40px)',
                zIndex: -1,
                pointerEvents: 'none'
              }}
              animate={{ opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Glow Layer 2 */}
            <div
              style={{
                position: 'absolute',
                width: '300px',
                height: '300px',
                background: 'radial-gradient(ellipse, rgba(0,206,209,0.08) 0%, transparent 70%)',
                borderRadius: '50%',
                bottom: '10%',
                right: '10%',
                filter: 'blur(30px)',
                zIndex: -1,
                pointerEvents: 'none'
              }}
            />

            {/* Glow Layer 3 */}
            <div
              style={{
                position: 'absolute',
                width: '400px',
                height: '100px',
                background: 'radial-gradient(ellipse, rgba(245,166,35,0.12) 0%, transparent 70%)',
                borderRadius: '50%',
                bottom: '5%',
                left: '50%',
                transform: 'translateX(-50%)',
                filter: 'blur(20px)',
                zIndex: -1,
                pointerEvents: 'none'
              }}
            />



            <div style={{
              WebkitMaskImage: 'radial-gradient(ellipse 85% 85% at 50% 55%, black 60%, transparent 100%)',
              maskImage: 'radial-gradient(ellipse 85% 85% at 50% 55%, black 60%, transparent 100%)'
            }}>
              <Lottie
                animationData={developerAnimation}
                loop={true}
                autoplay={true}
                style={{
                  width: '520px',
                  height: '520px',
                  position: 'relative',
                  zIndex: 1
                }}
              />
            </div>

            {[
              { name: "React", top: "10%", left: "15%", floatDelay: 0, entryDelay: 0.1 },
              { name: "Node.js", top: "5%", right: "20%", floatDelay: 0.5, entryDelay: 0.2 },
              { name: "MongoDB", top: "35%", right: "0%", floatDelay: 1, entryDelay: 0.3 },
              { name: "Python", bottom: "25%", right: "5%", floatDelay: 1.5, entryDelay: 0.4 },
              { name: "JavaScript", bottom: "20%", left: "10%", floatDelay: 2, entryDelay: 0.5 },
              { name: "Express.js", top: "40%", left: "0%", floatDelay: 2.5, entryDelay: 0.6 },
            ].map((badge) => (
              <motion.div
                key={badge.name}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: badge.entryDelay }}
                style={{
                  position: 'absolute',
                  top: badge.top,
                  bottom: badge.bottom,
                  left: badge.left,
                  right: badge.right,
                  zIndex: 10,
                }}
              >
                <motion.div
                  animate={{
                    y: [-6, 6, -6],
                    opacity: [0.7, 1, 0.7]
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: badge.floatDelay
                  }}
                  style={{
                    background: 'rgba(13,13,13,0.9)',
                    border: '1px solid rgba(245,166,35,0.6)',
                    borderRadius: '20px',
                    padding: '6px 14px',
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '11px',
                    color: '#F5A623',
                    letterSpacing: '0.1em',
                    boxShadow: '0 0 12px rgba(245,166,35,0.2)',
                    whiteSpace: 'nowrap'
                  }}
                >
                  {badge.name}
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
        {/* ════ END RIGHT COL ════ */}

      </div>

      {/* Animations keyframes */}
      <style>{`
        @keyframes termBlink {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0; }
        }
      `}</style>
    </section>
  );
};

export default Hero;
