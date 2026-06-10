// components/AttackTable.jsx
import React from 'react';
import './AttackTable.css';

const attacks = [
  { type: 'Credential Harvesting', freq: 4128, level: 'critical', trend: [3, 5, 4, 6, 5, 7, 6, 8] },
  { type: 'Authority Impersonation', freq: 2847, level: 'high', trend: [5, 4, 6, 5, 4, 6, 5, 4] },
  { type: 'Financial Fraud', freq: 2156, level: 'high', trend: [4, 5, 3, 5, 4, 5, 4, 6] },
  { type: 'Business Email Compromise', freq: 1284, level: 'medium', trend: [3, 4, 3, 4, 3, 4, 3, 4] },
  { type: 'OTP Scams', freq: 1023, level: 'medium', trend: [2, 3, 2, 3, 2, 4, 3, 3] },
];

const levelConfig = {
  critical: { label: 'Critical', cls: 'badge-critical' },
  high: { label: 'High', cls: 'badge-high' },
  medium: { label: 'Medium', cls: 'badge-medium' },
};

function SparkLine({ data, level }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const w = 60;
  const h = 24;
  const step = w / (data.length - 1);
  const color = level === 'critical' ? '#ef4444' : level === 'high' ? '#f59e0b' : '#3b82f6';

  const points = data
    .map((v, i) => `${i * step},${h - ((v - min) / range) * (h - 4) - 2}`)
    .join(' ');

  return (
    <svg width={w} height={h} style={{ display: 'block' }}>
      <polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function AttackTable() {
  return (
    <div className="card attack-table-card">
      <div className="card-header">
        <h3 className="card-title">Top Attack Techniques</h3>
      </div>

      <table className="attack-table">
          <colgroup>
            <col className="col-type" />
            <col className="col-freq" />
            <col className="col-level" />
            <col className="col-trend" />
          </colgroup>
        <thead>
          <tr>
            <th>Threat Type</th>
            <th>Frequency</th>
            <th>Risk Level</th>
            <th>Trend</th>
          </tr>
        </thead>
        <tbody>
          {attacks.map((row, i) => {
            const cfg = levelConfig[row.level];
            return (
              <tr key={i}>
                <td className="attack-type">{row.type}</td>
                <td className="attack-freq">{row.freq.toLocaleString()}</td>
                <td>
                  <span className={`badge ${cfg.cls}`}>{cfg.label}</span>
                </td>
                <td>
                  <SparkLine data={row.trend} level={row.level} />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
