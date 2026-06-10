// components/KPI.jsx
import React from 'react';
import './KPI.css';

const kpiData = [
  {
    label: 'Total Analyses',
    value: '12,847',
    change: '+18.6%',
    changeDir: 'up',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>
    ),
    iconColor: '#3b82f6',
    iconBg: 'rgba(59,130,246,0.12)',
  },
  {
    label: 'Critical Threats',
    value: '1,423',
    change: '+24.3%',
    changeDir: 'up',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2L3 7v5c0 5.25 3.75 10.15 9 11.25C17.25 22.15 21 17.25 21 12V7L12 2z" />
        <line x1="12" y1="8" x2="12" y2="12" />
        <line x1="12" y1="16" x2="12.01" y2="16" />
      </svg>
    ),
    iconColor: '#ef4444',
    iconBg: 'rgba(239,68,68,0.12)',
  },
  {
    label: 'Average Risk Score',
    value: '74%',
    change: '+6.7%',
    changeDir: 'up',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    iconColor: '#f59e0b',
    iconBg: 'rgba(245,158,11,0.12)',
  },
  {
    label: 'Detection Accuracy',
    value: '96%',
    change: '+4.2%',
    changeDir: 'up',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="6" />
        <circle cx="12" cy="12" r="2" />
      </svg>
    ),
    iconColor: '#10b981',
    iconBg: 'rgba(16,185,129,0.12)',
  },
  {
    label: 'Most Common Threat',
    value: 'Credential Harvesting',
    subValue: '32% of total threats',
    isText: true,
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
    iconColor: '#8b5cf6',
    iconBg: 'rgba(139,92,246,0.12)',
  },
];

export default function KPI() {
  return (
    <div className="kpi-grid">
      {kpiData.map((kpi, i) => (
        <div key={i} className="kpi-card">
          <div className="kpi-top">
            <div className="kpi-label">{kpi.label}</div>
            <div
              className="kpi-icon"
              style={{ color: kpi.iconColor, background: kpi.iconBg }}
            >
              {kpi.icon}
            </div>
          </div>

          <div className={`kpi-value ${kpi.isText ? 'kpi-value--text' : ''}`}>
            {kpi.value}
          </div>

          {kpi.subValue && (
            <div className="kpi-sub">{kpi.subValue}</div>
          )}

          {kpi.change && (
            <div className={`kpi-change kpi-change--${kpi.changeDir}`}>
              <span className="kpi-change-arrow">
                {kpi.changeDir === 'up' ? '▲' : '▼'}
              </span>
              {kpi.change} vs last 7 days
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
