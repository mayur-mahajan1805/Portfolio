import React, { useState } from 'react';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = `Portfolio Contact from ${form.name}`;
    const body = `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`;
    window.location.href = `mailto:your-email@example.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const inputStyle = {
    width: '100%',
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '8px',
    padding: '14px 16px',
    fontFamily: "'DM Sans', sans-serif",
    fontSize: '14px',
    color: '#ffffff',
    outline: 'none',
    boxSizing: 'border-box',
    transition: 'border-color 200ms ease',
  };

  return (
    <section
      id="contact"
      style={{
        padding: '100px 32px',
        maxWidth: '800px',
        margin: '0 auto',
      }}
    >
      <div style={{ marginBottom: '64px', textAlign: 'center' }}>
        <p style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '13px',
          color: '#F5A623',
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          marginBottom: '12px',
        }}>
          // Get In Touch
        </p>
        <h2 style={{
          fontFamily: "'Syne', sans-serif",
          fontSize: 'clamp(32px, 5vw, 56px)',
          fontWeight: 800,
          color: '#ffffff',
          lineHeight: 1.1,
          marginBottom: '16px',
        }}>
          Let's <span style={{ color: '#F5A623' }}>Connect</span>
        </h2>
        <p style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: '16px',
          color: '#777777',
          lineHeight: 1.7,
        }}>
          Have a project in mind? I'd love to hear about it. Send me a message and I'll get back to you within 24 hours.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}
      >
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            style={inputStyle}
            onFocus={e => e.target.style.borderColor = '#F5A623'}
            onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={form.email}
            onChange={handleChange}
            style={inputStyle}
            onFocus={e => e.target.style.borderColor = '#F5A623'}
            onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
          />
        </div>
        <textarea
          name="message"
          placeholder="Tell me about your project..."
          rows={6}
          value={form.message}
          onChange={handleChange}
          style={{ ...inputStyle, resize: 'vertical' }}
          onFocus={e => e.target.style.borderColor = '#F5A623'}
          onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
        />
        <button
          type="submit"
          style={{
            alignSelf: 'flex-start',
            fontFamily: "'DM Sans', sans-serif",
            fontSize: '13px',
            fontWeight: 700,
            color: '#0D0D0D',
            background: '#F5A623',
            padding: '14px 36px',
            borderRadius: '6px',
            border: 'none',
            cursor: 'pointer',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            transition: 'background 200ms ease',
          }}
          onMouseEnter={e => e.currentTarget.style.background = '#ffffff'}
          onMouseLeave={e => e.currentTarget.style.background = '#F5A623'}
        >
          Send Message
        </button>
      </form>
    </section>
  );
};

export default Contact;
