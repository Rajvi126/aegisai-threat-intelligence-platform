// components/ThreatPieChart.jsx
import React from 'react';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import './ThreatPieChart.css';

const data = [
  { name: 'Credential Harvesting', value: 32, color: '#3b82f6' },
  { name: 'Financial Fraud', value: 24, color: '#10b981' },
  { name: 'Authority Impersonation', value: 18, color: '#8b5cf6' },
  { name: 'Urgency', value: 15, color: '#f59e0b' },
  { name: 'Social Engineering', value: 11, color: '#06b6d4' },
];

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="pie-tooltip">
        <div className="pie-tooltip-name">{payload[0].name}</div>
        <div className="pie-tooltip-value">{payload[0].value}%</div>
      </div>
    );
  }
  return null;
};

export default function ThreatPieChart() {
  return (
    <div className="card threat-pie-card">
      <div className="card-header">
        <h3 className="card-title">Threat Distribution</h3>
      </div>

      <div className="pie-wrapper">
        <div className="pie-chart-container">
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={65}
                outerRadius={100}
                paddingAngle={3}
                dataKey="value"
                strokeWidth={0}
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>

          {/* Center label */}
          <div className="pie-center">
            <div className="pie-center-value">12,847</div>
            <div className="pie-center-label">Total</div>
          </div>
        </div>

        {/* Legend */}
        <div className="pie-legend">
          {data.map((item, i) => (
            <div key={i} className="pie-legend-item">
              <span className="pie-legend-dot" style={{ background: item.color }} />
              <span className="pie-legend-name">{item.name}</span>
              <span className="pie-legend-pct">{item.value}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
