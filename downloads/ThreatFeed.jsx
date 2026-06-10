// components/ThreatFeed.jsx
import React from 'react';
import './ThreatFeed.css';

const feeds = [
  {
    level: 'critical',
    icon: '🎯',
    title: 'Banking phishing campaign detected',
    desc: 'Targeting multiple financial institutions with fake login pages.',
    time: '2 min ago',
  },
  {
    level: 'high',
    icon: '👤',
    title: 'Credential theft attempt identified',
    desc: 'Suspicious email requesting account verification and credentials.',
    time: '5 min ago',
  },
  {
    level: 'medium',
    icon: '💬',
    title: 'Suspicious social engineering pattern',
    desc: 'Unusual communication pattern detected across multiple platforms.',
    time: '8 min ago',
  },
];

const levelConfig = {
  critical: { label: 'CRITICAL', cls: 'badge-critical', iconBg: 'rgba(239,68,68,0.12)', iconColor: '#ef4444' },
  high: { label: 'HIGH', cls: 'badge-high', iconBg: 'rgba(245,158,11,0.12)', iconColor: '#f59e0b' },
  medium: { label: 'MEDIUM', cls: 'badge-medium', iconBg: 'rgba(59,130,246,0.12)', iconColor: '#3b82f6' },
};

export default function ThreatFeed() {
  return (
    <div className="card threat-feed-card">
      <div className="card-header">
        <h3 className="card-title">Threat Feed</h3>
        <div className="feed-live">
          <span className="live-dot" />
          <span className="live-text">Live</span>
        </div>
      </div>

      <div className="feed-list">
        {feeds.map((item, i) => {
          const cfg = levelConfig[item.level];
          return (
            <div key={i} className="feed-item">
              <div
                className="feed-icon"
                style={{ background: cfg.iconBg, color: cfg.iconColor }}
              >
                {item.icon}
              </div>
              <div className="feed-body">
                <div className="feed-meta">
                  <span className={`badge ${cfg.cls}`}>{cfg.label}</span>
                  <span className="feed-time">{item.time}</span>
                </div>
                <div className="feed-title">{item.title}</div>
                <div className="feed-desc">{item.desc}</div>
                <button className="feed-link">View Details →</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
