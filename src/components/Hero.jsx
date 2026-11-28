import React from 'react';
import { Download, ArrowRight, Github, Code2, Linkedin, Mail, Phone, ExternalLink } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Hero() {
  return (
    <section
      id="home"
      style={{
        paddingTop: '130px',
        paddingBottom: '80px',
        backgroundColor: '#f4f3ed',
        color: '#070707',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div className="app-container">
        {/* Massive Headline */}
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <div
            style={{
              display: 'inline-block',
              fontSize: '14px',
              fontFamily: 'var(--text-font)',
              fontWeight: '600',
              textTransform: 'uppercase',
              letterSpacing: '3px',
              color: '#0284c7',
              backgroundColor: 'rgba(2, 132, 199, 0.1)',
              padding: '6px 16px',
              borderRadius: '20px',
              marginBottom: '14px',
            }}
          >
            {personalInfo.title}
          </div>
          <h1
            style={{
              fontSize: 'clamp(55px, 12vw, 190px)',
              fontWeight: '600',
              lineHeight: '0.9',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              color: '#070707',
              margin: 0,
            }}
          >
            PAVAN SWAROOP
          </h1>
        </div>

        {/* 3-Column Hero Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '30px',
            alignItems: 'center',
          }}
          className="hero-grid"
        >
          {/* Left Column: Key Stats / Reviews */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.85)',
                backdropFilter: 'blur(10px)',
                padding: '24px',
                borderRadius: '16px',
                border: '1px solid rgba(0, 0, 0, 0.08)',
                boxShadow: '0 10px 30px rgba(0, 0, 0, 0.05)',
              }}
            >
              <div style={{ fontSize: '38px', fontFamily: 'var(--title-font)', fontWeight: 'bold', color: '#070707', lineHeight: 1 }}>
                150+ <span style={{ fontSize: '18px', color: '#0284c7', textTransform: 'uppercase', letterSpacing: '1px' }}>LeetCode DSA</span>
              </div>
              <p style={{ color: '#475569', fontSize: '14px', marginTop: '8px', lineHeight: 1.5, margin: 0 }}>
                Strong foundation in algorithm design and Big-O complexity using Java.
              </p>
            </div>

            <div
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.85)',
                backdropFilter: 'blur(10px)',
                padding: '24px',
                borderRadius: '16px',
                border: '1px solid rgba(0, 0, 0, 0.08)',
                boxShadow: '0 10px 30px rgba(0, 0, 0, 0.05)',
              }}
            >
              <div style={{ fontSize: '38px', fontFamily: 'var(--title-font)', fontWeight: 'bold', color: '#070707', lineHeight: 1 }}>
                500+ <span style={{ fontSize: '18px', color: '#059669', textTransform: 'uppercase', letterSpacing: '1px' }}>Faculty Impact</span>
              </div>
              <p style={{ color: '#475569', fontSize: '14px', marginTop: '8px', lineHeight: 1.5, margin: 0 }}>
                Engineered full-stack university Leave Management System with optimized MySQL queries.
              </p>
            </div>
          </div>

          {/* Center Column: Portrait Photo */}
          <div style={{ textAlign: 'center', position: 'relative' }}>
            <div
              style={{
                position: 'relative',
                display: 'inline-block',
                borderRadius: '24px',
                overflow: 'hidden',
                boxShadow: '0 25px 60px rgba(0, 0, 0, 0.25)',
                border: '4px solid #ffffff',
                backgroundColor: '#000',
              }}
            >
              <img
                src={personalInfo.photo}
                alt={personalInfo.name}
                style={{
                  width: '100%',
                  maxWidth: '380px',
                  height: '460px',
                  objectFit: 'cover',
                  display: 'block',
                  transition: 'transform 0.4s ease',
                }}
                onMouseEnter={(e) => (e.target.style.transform = 'scale(1.03)')}
                onMouseLeave={(e) => (e.target.style.transform = 'scale(1)')}
              />
            </div>
          </div>

          {/* Right Column: Bio & CTAs */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <p style={{ fontSize: '16px', color: '#334155', lineHeight: 1.7, margin: 0 }}>
              Hi, I’m <strong>{personalInfo.name}</strong>, an Information Technology undergraduate dedicated to building resilient database-driven web platforms, microservices, and solving algorithmic problems.
            </p>

            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <a
                href={personalInfo.resumePdf}
                download="Pavan_Swaroop_Resume.pdf"
                className="btn-primary"
                style={{ backgroundColor: '#070707', color: '#ffffff' }}
              >
                RESUME <Download size={16} />
              </a>

              <a
                href="#projects"
                className="btn-secondary"
                style={{
                  backgroundColor: 'transparent',
                  borderColor: 'rgba(0, 0, 0, 0.2)',
                  color: '#070707',
                }}
              >
                PROJECTS <ArrowRight size={16} />
              </a>
            </div>

            {/* Social Links Bar */}
            <div style={{ display: 'flex', gap: '10px', marginTop: '8px' }}>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener"
                title="GitHub Profile"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '42px',
                  height: '42px',
                  borderRadius: '50%',
                  backgroundColor: '#ffffff',
                  color: '#070707',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                  transition: 'all 0.3s ease',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#0284c7'; e.currentTarget.style.color = '#fff'; }}
                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#ffffff'; e.currentTarget.style.color = '#070707'; }}
              >
                <Github size={18} />
              </a>

              <a
                href={personalInfo.leetcode}
                target="_blank"
                rel="noopener"
                title="LeetCode Profile"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '42px',
                  height: '42px',
                  borderRadius: '50%',
                  backgroundColor: '#ffffff',
                  color: '#070707',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                  transition: 'all 0.3s ease',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#f59e0b'; e.currentTarget.style.color = '#fff'; }}
                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#ffffff'; e.currentTarget.style.color = '#070707'; }}
              >
                <Code2 size={18} />
              </a>

              <a
                href={`mailto:${personalInfo.email}`}
                title="Email Pavan"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '42px',
                  height: '42px',
                  borderRadius: '50%',
                  backgroundColor: '#ffffff',
                  color: '#070707',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                  transition: 'all 0.3s ease',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#10b981'; e.currentTarget.style.color = '#fff'; }}
                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#ffffff'; e.currentTarget.style.color = '#070707'; }}
              >
                <Mail size={18} />
              </a>

              <a
                href={`tel:${personalInfo.phone}`}
                title="Call Pavan"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '42px',
                  height: '42px',
                  borderRadius: '50%',
                  backgroundColor: '#ffffff',
                  color: '#070707',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                  transition: 'all 0.3s ease',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#6366f1'; e.currentTarget.style.color = '#fff'; }}
                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#ffffff'; e.currentTarget.style.color = '#070707'; }}
              >
                <Phone size={18} />
              </a>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 992px) {
          .hero-grid {
            grid-template-columns: 1fr 1.2fr 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
