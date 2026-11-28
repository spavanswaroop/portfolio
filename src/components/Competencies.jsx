import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { competencies } from '../data/portfolioData';

export default function Competencies() {
  return (
    <section id="competencies" style={{ padding: '110px 0', backgroundColor: '#000000' }}>
      <div className="app-container">
        <div className="section-header">
          <span className="section-tag">Services &amp; Expertise</span>
          <h2 className="section-title">Core Engineering Strengths</h2>
        </div>

        {/* Asymmetric 4-Card Grid matching the reference layout */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(12, 1fr)',
            gap: '24px',
          }}
          className="competencies-grid"
        >
          {competencies.map((comp, idx) => {
            // Asymmetric spans: cards 0 & 3 span 8 cols; cards 1 & 2 span 4 cols
            const spanClass = (idx === 0 || idx === 3) ? 'col-span-8' : 'col-span-4';

            return (
              <div
                key={comp.num}
                className={spanClass}
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: '16px',
                  padding: '38px 32px',
                  position: 'relative',
                  transition: 'all 0.35s ease',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(56, 189, 248, 0.04)';
                  e.currentTarget.style.borderColor = 'rgba(56, 189, 248, 0.4)';
                  e.currentTarget.style.transform = 'translateY(-6px)';
                  e.currentTarget.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.5)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.02)';
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)';
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                    <span style={{ fontSize: '18px', color: '#94a3b8', fontFamily: 'var(--title-font)', letterSpacing: '1px' }}>
                      {comp.num}
                    </span>
                    <div
                      style={{
                        width: '38px',
                        height: '38px',
                        borderRadius: '50%',
                        backgroundColor: 'rgba(255, 255, 255, 0.05)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#38bdf8',
                      }}
                    >
                      <ArrowUpRight size={18} />
                    </div>
                  </div>

                  <h3 style={{ fontSize: '26px', color: '#ffffff', marginBottom: '14px', lineHeight: 1.2 }}>
                    {comp.title}
                  </h3>

                  <p style={{ color: '#94a3b8', fontSize: '15px', lineHeight: 1.7, marginBottom: '24px' }}>
                    {comp.desc}
                  </p>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {comp.skills.map((skill) => (
                    <span
                      key={skill}
                      style={{
                        fontSize: '12px',
                        padding: '4px 12px',
                        borderRadius: '20px',
                        backgroundColor: 'rgba(255, 255, 255, 0.04)',
                        color: '#cbd5e1',
                        border: '1px solid rgba(255, 255, 255, 0.08)',
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        .col-span-8 { grid-column: span 8; }
        .col-span-4 { grid-column: span 4; }

        @media (max-width: 991px) {
          .col-span-8, .col-span-4 {
            grid-column: span 12 !important;
          }
        }
      `}</style>
    </section>
  );
}
