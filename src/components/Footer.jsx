import React from 'react';
import { ArrowUp, Github, Code2, Mail, Heart } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      style={{
        backgroundColor: '#050507',
        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
        padding: '80px 0 40px',
      }}
    >
      <div className="app-container">
        {/* Top CTA Banner */}
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <p style={{ color: '#94a3b8', fontSize: '15px', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '12px' }}>
            Wanna Work Together?
          </p>
          <h2 style={{ fontSize: 'clamp(36px, 6vw, 72px)', lineHeight: 1.1, marginBottom: '20px' }}>
            <a
              href={`mailto:${personalInfo.email}`}
              style={{ color: '#ffffff' }}
              onMouseEnter={(e) => (e.target.style.color = '#38bdf8')}
              onMouseLeave={(e) => (e.target.style.color = '#ffffff')}
            >
              {personalInfo.email}
            </a>
          </h2>
        </div>

        {/* Bottom Bar */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '20px',
            paddingTop: '30px',
            borderTop: '1px solid rgba(255, 255, 255, 0.06)',
          }}
        >
          <div style={{ color: '#94a3b8', fontSize: '14px' }}>
            &copy; {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
          </div>

          <div style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener"
              style={{ color: '#94a3b8' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#38bdf8')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#94a3b8')}
            >
              <Github size={18} />
            </a>

            <a
              href={personalInfo.leetcode}
              target="_blank"
              rel="noopener"
              style={{ color: '#94a3b8' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#f59e0b')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#94a3b8')}
            >
              <Code2 size={18} />
            </a>

            <a
              href={`mailto:${personalInfo.email}`}
              style={{ color: '#94a3b8' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#10b981')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#94a3b8')}
            >
              <Mail size={18} />
            </a>

            <button
              onClick={scrollToTop}
              title="Scroll to Top"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                color: '#ffffff',
                cursor: 'pointer',
                marginLeft: '10px',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#38bdf8';
                e.currentTarget.style.color = '#000';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.05)';
                e.currentTarget.style.color = '#fff';
              }}
            >
              <ArrowUp size={16} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
