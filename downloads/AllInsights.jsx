// components/AllInsights.jsx
import React from 'react';
import './AllInsights.css';

const insights = [
  {
    icon: '🧠',
    iconColor: '#3b82f6',
    iconBg: 'rgba(59,130,246,0.12)',
    title: 'Emerging Phishing Patterns',
    desc: 'AI detected 3 new phishing patterns targeting cryptocurrency exchanges and DeFi platforms.',
  },
  {
    icon: '⚡',
    iconColor: '#ef4444',
    iconBg: 'rgba(239,68,68,0.12)',
    title: 'High-Risk Campaigns',
    desc: '2 active campaigns targeting financial sector with 87% confidence level.',
  },
  {
    icon: '✅',
    iconColor: '#10b981',
    iconBg: 'rgba(16,185,129,0.12)',
    title: 'Recommended Actions',
    desc: 'Update email filters, enable 2FA enforcement, and user awareness training recommended.',
  },
];

export default function AllInsights() {
  return (
    <div className="card insights-card">
      <div className="card-header">
        <h3 className="card-title">AI Insights</h3>
      </div>

      <div className="insights-list">
        {insights.map((item, i) => (
          <div key={i} className="insight-item">
            <div
              className="insight-icon"
              style={{ background: item.iconBg, color: item.iconColor }}
            >
              {item.icon}
            </div>
            <div className="insight-body">
              <div className="insight-title">{item.title}</div>
              <div className="insight-desc">{item.desc}</div>
            </div>
            <button className="insight-arrow">›</button>
          </div>
        ))}
      </div>
    </div>
  );
}
