import React, { useState, useEffect } from 'react';
import { Menu, X, Download, Github, Code2, Mail, ExternalLink } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Competencies', href: '#competencies' },
    { name: 'LeetCode', href: '#leetcode' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        backgroundColor: scrolled ? 'rgba(7, 7, 7, 0.92)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255, 255, 255, 0.08)' : '1px solid transparent',
        transition: 'all 0.3s ease',
        padding: scrolled ? '14px 0' : '22px 0',
      }}
    >
      <div className="app-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Brand Logo */}
        <a href="#home" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <img src="assets/images/logo.svg" alt="Pavan Swaroop" style={{ height: '42px', width: 'auto' }} />
        </a>

        {/* Desktop Nav */}
        <nav style={{ display: 'none', alignItems: 'center', gap: '30px' }} className="desktop-nav">
          <ul style={{ display: 'flex', gap: '28px', listStyle: 'none', margin: 0, padding: 0 }}>
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  style={{
                    color: '#cbd5e1',
                    fontSize: '15px',
                    fontWeight: '500',
                    fontFamily: 'var(--text-font)',
                    letterSpacing: '0.5px',
                  }}
                  onMouseEnter={(e) => (e.target.style.color = '#38bdf8')}
                  onMouseLeave={(e) => (e.target.style.color = '#cbd5e1')}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

          <a
            href={personalInfo.resumePdf}
            download="Pavan_Swaroop_Resume.pdf"
            className="btn-primary"
            style={{ padding: '8px 20px', fontSize: '13px' }}
          >
            Resume <Download size={15} />
          </a>
        </nav>

        {/* Mobile Toggle Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'rgba(255,255,255,0.08)',
            border: '1px solid rgba(255,255,255,0.15)',
            color: '#fff',
            borderRadius: '6px',
            padding: '8px',
            cursor: 'pointer',
          }}
          className="mobile-toggle"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Offcanvas Drawer */}
      {mobileMenuOpen && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.96)',
            zIndex: 9999,
            display: 'flex',
            flexDirection: 'column',
            padding: '30px 24px',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
            <img src="assets/images/logo.svg" alt="Pavan" style={{ height: '38px' }} />
            <button
              onClick={() => setMobileMenuOpen(false)}
              style={{
                background: 'transparent',
                border: 'none',
                color: '#fff',
                cursor: 'pointer',
              }}
            >
              <X size={28} />
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                style={{
                  fontSize: '22px',
                  fontFamily: 'var(--title-font)',
                  color: '#ffffff',
                  textTransform: 'uppercase',
                  borderBottom: '1px solid rgba(255,255,255,0.06)',
                  paddingBottom: '12px',
                }}
              >
                {link.name}
              </a>
            ))}

            <a
              href={personalInfo.resumePdf}
              download="Pavan_Swaroop_Resume.pdf"
              className="btn-primary"
              style={{ marginTop: '20px', justifyContent: 'center' }}
            >
              Download Resume <Download size={18} />
            </a>
          </div>

          <div style={{ marginTop: 'auto', paddingTop: '30px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
            <p style={{ color: '#94a3b8', fontSize: '14px', marginBottom: '12px' }}>{personalInfo.email}</p>
            <div style={{ display: 'flex', gap: '14px' }}>
              <a href={personalInfo.github} target="_blank" rel="noopener" style={{ color: '#38bdf8' }}><Github size={20} /></a>
              <a href={personalInfo.leetcode} target="_blank" rel="noopener" style={{ color: '#f59e0b' }}><Code2 size={20} /></a>
              <a href={`mailto:${personalInfo.email}`} style={{ color: '#fff' }}><Mail size={20} /></a>
            </div>
          </div>
        </div>
      )}

      {/* Media query helper styles */}
      <style>{`
        @media (min-width: 992px) {
          .desktop-nav { display: flex !important; }
          .mobile-toggle { display: none !important; }
        }
      `}</style>
    </header>
  );
}
