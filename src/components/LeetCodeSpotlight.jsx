import React from 'react';
import { Code2, ExternalLink } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const problemBreakdown = [
  { label: 'Easy (Fundamentals & Logic)', count: '70+', percentage: '75%', color: '#22c55e' },
  { label: 'Medium (Trees, DP & Graphs)', count: '65+', percentage: '65%', color: '#f59e0b' },
  { label: 'Hard (Advanced Optimization)', count: '15+', percentage: '25%', color: '#ef4444' },
];

const codeSample = `// Optimal Two-Sum Strategy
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
}`;

export default function LeetCodeSpotlight() {
  return (
    <section id="leetcode" className="leetcode-section">
      <div className="app-container">
        <div className="leetcode-card">
          <div className="leetcode-glow" aria-hidden="true" />
          <div className="leetcode-layout">
            <div className="leetcode-details">
              <div className="leetcode-meta">
                <span className="badge-orange">
                  <Code2 size={14} /> LeetCode Spotlight
                </span>
                <span className="leetcode-profile">Profile: IRnb0OudWo</span>
              </div>

              <h2 className="leetcode-title">150+ Problems Solved in Java</h2>
              <p className="leetcode-description">
                Consistent problem solver with deep algorithmic focus in Java. Practicing
                systematic problem decomposition, space-time trade-offs, and optimal Big-O
                design.
              </p>

              <div className="leetcode-breakdown">
                {problemBreakdown.map((problem) => (
                  <div className="leetcode-stat" key={problem.label}>
                    <div className="leetcode-stat-heading">
                      <span style={{ color: problem.color }}>{problem.label}</span>
                      <span className="leetcode-stat-count">{problem.count}</span>
                    </div>
                    <div className="leetcode-stat-track">
                      <div
                        className="leetcode-stat-fill"
                        style={{ width: problem.percentage, backgroundColor: problem.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="leetcode-actions">
                <a
                  href={personalInfo.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary leetcode-action-primary"
                >
                  Verify on LeetCode <ExternalLink size={16} />
                </a>
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary leetcode-action-secondary"
                >
                  GitHub Repository
                </a>
              </div>
            </div>

            <div className="leetcode-code-card">
              <div className="leetcode-code-header">
                <div className="leetcode-code-file">
                  <span className="leetcode-window-dot leetcode-dot-red" />
                  <span className="leetcode-window-dot leetcode-dot-yellow" />
                  <span className="leetcode-window-dot leetcode-dot-green" />
                  <span className="leetcode-code-filename">AlgorithmSolver.java</span>
                </div>
                <span className="leetcode-language">Java 21</span>
              </div>

              <pre className="leetcode-code">
                <code>{codeSample}</code>
              </pre>

              <div className="leetcode-code-footer">
                <span>Runtime: <strong className="leetcode-runtime">0ms (100.00%)</strong></span>
                <span>Complexity: <strong className="leetcode-complexity">O(N) Linear</strong></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
