import React, { useState, useEffect } from 'react';
import { Award, BookOpen, CheckCircle, Code, Cpu, Database, Globe } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function About() {
  const [counts, setCounts] = useState([0, 0, 0, 0]);

  useEffect(() => {
    // Simple animated counter effect
    const targets = [150, 8.37, 500, 2];
    const duration = 1500;
    const steps = 30;
    const intervalTime = duration / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      setCounts([
        Math.floor(targets[0] * progress),
        parseFloat((targets[1] * progress).toFixed(2)),
        Math.floor(targets[2] * progress),
        Math.floor(targets[3] * progress),
      ]);

      if (step >= steps) {
        clearInterval(timer);
        setCounts(targets);
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  return (
    <section id="about" style={{ padding: '110px 0', backgroundColor: '#070707', position: 'relative' }}>
      <div className="app-container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '50px' }}>
          {/* Left Column: Heading & Pre-title */}
          <div>
            <span className="section-tag">About Me</span>
            <h2 className="section-title">
              DRIVEN BY LOGIC, <br />
              POWERED BY CODE.
            </h2>

            <div style={{ marginTop: '30px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#cbd5e1' }}>
                <CheckCircle size={18} color="#38bdf8" />
                <span>B.Tech in Information Technology @ Vignan's (CGPA: 8.37)</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#cbd5e1' }}>
                <CheckCircle size={18} color="#38bdf8" />
                <span>150+ LeetCode DSA Problems Solved in Java</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#cbd5e1' }}>
                <CheckCircle size={18} color="#38bdf8" />
                <span>Full-Stack &amp; Microservices (Spring Boot, React, FastAPI, MySQL)</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#cbd5e1' }}>
                <CheckCircle size={18} color="#38bdf8" />
                <span>Cambridge English Certified in Professional Communication (B1)</span>
              </div>
            </div>
          </div>

          {/* Right Column: Bio Prose & Stats */}
          <div>
            <p style={{ color: '#cbd5e1', fontSize: '17px', lineHeight: 1.8, marginBottom: '20px' }}>
              I’m <strong>Pavan Swaroop Sunkara</strong>, an Information Technology undergraduate at Vignan’s Foundation for Science, Technology and Research with strong foundations in Java, Object-Oriented Programming, and Data Structures &amp; Algorithms.
            </p>
            <p style={{ color: '#94a3b8', fontSize: '16px', lineHeight: 1.8, marginBottom: '40px' }}>
              My engineering experience centers on architecting database-driven applications and modular microservices. From building full-stack systems with React, Spring Boot, and FastAPI to tuning relational MySQL queries for 500+ faculty users and developing automated data-cleaning pipelines in Python, I am passionate about engineering reliable software that creates measurable impact.
            </p>

            {/* Counter Grid */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
                gap: '20px',
                paddingTop: '30px',
                borderTop: '1px solid rgba(255, 255, 255, 0.08)',
              }}
            >
              <div>
                <div style={{ fontSize: '42px', fontFamily: 'var(--title-font)', fontWeight: 'bold', color: '#38bdf8', lineHeight: 1 }}>
                  {counts[0]}+
                </div>
                <div style={{ fontSize: '13px', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '1px', marginTop: '6px' }}>
                  LeetCode Solved
                </div>
              </div>

              <div>
                <div style={{ fontSize: '42px', fontFamily: 'var(--title-font)', fontWeight: 'bold', color: '#f59e0b', lineHeight: 1 }}>
                  {counts[1]}
                </div>
                <div style={{ fontSize: '13px', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '1px', marginTop: '6px' }}>
                  B.Tech CGPA
                </div>
              </div>

              <div>
                <div style={{ fontSize: '42px', fontFamily: 'var(--title-font)', fontWeight: 'bold', color: '#10b981', lineHeight: 1 }}>
                  {counts[2]}+
                </div>
                <div style={{ fontSize: '13px', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '1px', marginTop: '6px' }}>
                  Faculty Impacted
                </div>
              </div>

              <div>
                <div style={{ fontSize: '42px', fontFamily: 'var(--title-font)', fontWeight: 'bold', color: '#a855f7', lineHeight: 1 }}>
                  {counts[3]}+
                </div>
                <div style={{ fontSize: '13px', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '1px', marginTop: '6px' }}>
                  Live Platforms
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
