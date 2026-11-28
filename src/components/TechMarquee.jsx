import React from 'react';
import { techStack } from '../data/portfolioData';

export default function TechMarquee() {
  // Duplicate for seamless infinite loop
  const duplicatedTech = [...techStack, ...techStack];

  return (
    <div
      style={{
        backgroundColor: '#0c0d10',
        padding: '36px 0',
        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div style={{ textAlign: 'center', marginBottom: '22px' }}>
        <span style={{ fontSize: '13px', textTransform: 'uppercase', letterSpacing: '2.5px', color: '#94a3b8', fontWeight: '500' }}>
          Technologies &amp; Tools I Work With
        </span>
      </div>

      <div className="marquee-container">
        <div className="marquee-content">
          {duplicatedTech.map((tech, index) => (
            <div
              key={index}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '12px',
                padding: '10px 22px',
                borderRadius: '50px',
                backgroundColor: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                color: '#ffffff',
                fontSize: '15px',
                fontWeight: '500',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(56, 189, 248, 0.12)';
                e.currentTarget.style.borderColor = '#38bdf8';
                e.currentTarget.style.transform = 'translateY(-3px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.03)';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              <img
                src={tech.icon}
                alt={tech.name}
                style={{ width: '22px', height: '22px', objectFit: 'contain' }}
              />
              <span>{tech.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
