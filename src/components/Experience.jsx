import React from 'react';
import { Briefcase, GraduationCap, Award, Calendar, CheckCircle2 } from 'lucide-react';
import { experienceData, certificationsData } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" style={{ padding: '110px 0', backgroundColor: '#070707' }}>
      <div className="app-container">
        <div className="section-header">
          <span className="section-tag">Career &amp; Credentials</span>
          <h2 className="section-title">Experience &amp; Certifications</h2>
        </div>

        {/* 2-Column Layout */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '30px',
            marginBottom: '40px',
          }}
        >
          {/* Column 1: Experience & Degree */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <h3 style={{ fontSize: '22px', color: '#38bdf8', textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: '8px' }}>
              Experience &amp; Academics
            </h3>

            {experienceData.map((item, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: '16px',
                  padding: '30px',
                  transition: 'all 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(56, 189, 248, 0.35)';
                  e.currentTarget.style.transform = 'translateY(-4px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <span className="badge-accent">{item.type}</span>
                  <span style={{ fontSize: '13px', color: '#94a3b8', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Calendar size={14} /> {item.period}
                  </span>
                </div>

                <h4 style={{ fontSize: '22px', color: '#ffffff', marginBottom: '6px' }}>
                  {item.role}
                </h4>

                <span style={{ fontSize: '14px', color: '#38bdf8', display: 'block', marginBottom: '16px', fontWeight: '500' }}>
                  @{item.org}
                </span>

                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {item.points.map((pt, i) => (
                    <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '14px', color: '#94a3b8', lineHeight: 1.6 }}>
                      <CheckCircle2 size={16} color="#38bdf8" style={{ flexShrink: 0, marginTop: '4px' }} />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Column 2: Certifications & Leadership */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <h3 style={{ fontSize: '22px', color: '#f59e0b', textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: '8px' }}>
              Certificates &amp; Leadership
            </h3>

            {certificationsData.map((cert, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: '16px',
                  padding: '30px',
                  transition: 'all 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(245, 158, 11, 0.35)';
                  e.currentTarget.style.transform = 'translateY(-4px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <span className="badge-orange">{cert.detail}</span>
                  <Award size={18} color="#f59e0b" />
                </div>

                <h4 style={{ fontSize: '20px', color: '#ffffff', marginBottom: '6px' }}>
                  {cert.title}
                </h4>

                <span style={{ fontSize: '13px', color: '#94a3b8', display: 'block', marginBottom: '12px' }}>
                  Issued by {cert.issuer}
                </span>

                <p style={{ color: '#94a3b8', fontSize: '14px', lineHeight: 1.6, margin: 0 }}>
                  {cert.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
