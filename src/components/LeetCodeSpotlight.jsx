import React from 'react';
import { Code2, ExternalLink, Check, Terminal, Cpu } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function LeetCodeSpotlight() {
  return (
    <section id="leetcode" style={{ padding: '80px 0', backgroundColor: '#070707' }}>
      <div className="app-container">
        <div
          style={{
            backgroundColor: 'linear-gradient(145deg, #121214 0%, #1a1a20 100%)',
            background: '#121215',
            border: '1px solid rgba(245, 158, 11, 0.35)',
            borderRadius: '24px',
            padding: '45px 36px',
            position: 'relative',
            overflow: 'hidden',
            boxShadow: '0 25px 60px rgba(0, 0, 0, 0.6)',
          }}
        >
          {/* Subtle Ambient Glow */}
          <div
            style={{
              position: 'absolute',
              top: '-80px',
              right: '-80px',
              width: '260px',
              height: '260px',
              background: 'radial-gradient(circle, rgba(245, 158, 11, 0.15) 0%, transparent 70%)',
              pointerEvents: 'none',
            }}
          />

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '40px',
              alignItems: 'center',
            }}
          >
            {/* Left Column: Stats & Breakdown */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                <span className="badge-orange">
                  <Code2 size={14} /> LeetCode Spotlight
                </span>
                <span style={{ fontSize: '13px', color: '#94a3b8' }}>Profile: IRnb0OudWo</span>
              </div>

              <h2 style={{ fontSize: ' clamp(32px, 5vw, 48px)', lineHeight: 1.1, color: '#ffffff', marginBottom: '16px' }}>
                150+ Problems Solved in Java
              </h2>

              <p style={{ color: '#94a3b8', fontSize: '15px', lineHeight: 1.7, marginBottom: '28px' }}>
                Consistent problem solver with deep algorithmic focus in Java. Practicing systematic problem decomposition, space-time trade-offs, and optimal Big-O design.
              </p>

              {/* Problem Breakdown Bars */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '30px' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '5px' }}>
                    <span style={{ color: '#22c55e', fontWeight: '600' }}>Easy (Fundamentals &amp; Logic)</span>
                    <span style={{ color: '#cbd5e1' }}>70+</span>
                  </div>
                  <div style={{ width: '100%', height: '7px', backgroundColor: '#27272a', borderRadius: '4px', overflow: 'hidden' }}>
                    <div style={{ width: '75%', height: '100%', backgroundColor: '#22c55e', borderRadius: '4px' }} />
                  </div>
                </div>

                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '5px' }}>
                    <span style={{ color: '#f59e0b', fontWeight: '600' }}>Medium (Trees, DP &amp; Graphs)</span>
                    <span style={{ color: '#cbd5e1' }}>65+</span>
                  </div>
                  <div style={{ width: '100%', height: '7px', backgroundColor: '#27272a', borderRadius: '4px', overflow: 'hidden' }}>
                    <div style={{ width: '65%', height: '100%', backgroundColor: '#f59e0b', borderRadius: '4px' }} />
                  </div>
                </div>

                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '5px' }}>
                    <span style={{ color: '#ef4444', fontWeight: '600' }}>Hard (Advanced Optimization)</span>
                    <span style={{ color: '#cbd5e1' }}>15+</span>
                  </div>
                  <div style={{ width: '100%', height: '7px', backgroundColor: '#27272a', borderRadius: '4px', overflow: 'hidden' }}>
                    <div style={{ width: '25%', height: '100%', backgroundColor: '#ef4444', borderRadius: '4px' }} />
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
                <a
                  href={personalInfo.leetcode}
                  target="_blank"
                  rel="noopener"
                  className="btn-primary"
                  style={{ backgroundColor: '#f59e0b', color: '#000000' }}
                >
                  Verify on LeetCode <ExternalLink size={16} />
                </a>
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener"
                  className="btn-secondary"
                >
                  GitHub Repository
                </a>
              </div>
            </div>

            {/* Right Column: Code Showcase */}
            <div
              style={{
                backgroundColor: '#09090b',
                borderRadius: '16px',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                padding: '24px',
                boxShadow: '0 15px 40px rgba(0, 0, 0, 0.7)',
              }}
            >
              {/* Terminal header */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingBottom: '16px',
                  borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                  marginBottom: '16px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#ef4444' }} />
                  <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#f59e0b' }} />
                  <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#10b981' }} />
                  <span style={{ color: '#94a3b8', fontSize: '12px', marginLeft: '8px', fontFamily: 'monospace' }}>
                    AlgorithmSolver.java
                  </span>
                </div>
                <span style={{ color: '#f59e0b', fontSize: '11px', fontWeight: 'bold' }}>Java 21</span>
              </div>

              {/* Code Snippet */}
              <pre
                style={{
                  margin: 0,
                  fontFamily: "'Courier New', Courier, monospace",
                  fontSize: '13px',
                  color: '#e2e8f0',
                  lineHeight: '1.6',
                  overflowX: 'auto',
                }}
              >
                <code>{`// Optimal Two-Sum Strategy
// Time: O(N) | Space: O(N)
class Solution {
    public int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> map = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            int complement = target - nums[i];
            if (map.containsKey(complement)) {
                return new int[] { map.get(complement), i };
            }
            map.put(nums[i], i);
        }
        return new int[] {};
    }
}`}</code>
              </pre>

              <div
                style={{
                  marginTop: '18px',
                  paddingTop: '14px',
                  borderTop: '1px solid rgba(255, 255, 255, 0.06)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '12px',
                  color: '#94a3b8',
                }}
              >
                <span>Runtime: <strong style={{ color: '#22c55e' }}>0ms (100.00%)</strong></span>
                <span>Complexity: <strong style={{ color: '#38bdf8' }}>O(N) Linear</strong></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
