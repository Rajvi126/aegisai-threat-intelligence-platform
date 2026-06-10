// components/ThreatTimeline.jsx
import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import './ThreatTimeline.css';

const data = [
  { date: 'May 12', detections: 1200, riskScore: 68 },
  { date: 'May 13', detections: 1800, riskScore: 82 },
  { date: 'May 14', detections: 1500, riskScore: 75 },
  { date: 'May 15', detections: 2100, riskScore: 90 },
  { date: 'May 16', detections: 1600, riskScore: 72 },
  { date: 'May 17', detections: 1900, riskScore: 85 },
  { date: 'May 18', detections: 1100, riskScore: 60 },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="timeline-tooltip">
        <div className="timeline-tooltip-label">{label}</div>
        {payload.map((p, i) => (
          <div key={i} className="timeline-tooltip-row" style={{ color: p.color }}>
            <span>{p.name}:</span>
            <span className="timeline-tooltip-val">
              {p.name === 'Risk Score' ? `${p.value}%` : p.value.toLocaleString()}
            </span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default function ThreatTimeline() {
  return (
    <div className="card threat-timeline-card">
      <div className="card-header">
        <h3 className="card-title">Threat Activity Timeline</h3>
        <div className="timeline-legend">
          <span className="tl-dot tl-dot--blue" />
          <span className="tl-label">Detections</span>
          <span className="tl-dot tl-dot--red" />
          <span className="tl-label tl-label--red">Risk Score</span>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={220}>
        <LineChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
          <XAxis
            dataKey="date"
            tick={{ fontSize: 11, fill: '#4a5568', fontFamily: 'var(--font-mono)' }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            yAxisId="left"
            tick={{ fontSize: 11, fill: '#4a5568', fontFamily: 'var(--font-mono)' }}
            axisLine={false}
            tickLine={false}
            width={40}
          />
          <YAxis
            yAxisId="right"
            orientation="right"
            tick={{ fontSize: 11, fill: '#ef4444', fontFamily: 'var(--font-mono)' }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => `${v}%`}
            width={40}
            domain={[0, 100]}
            label={{ value: 'Risk Score (%)', angle: 90, position: 'insideRight', offset: 10, fill: '#ef4444', fontSize: 10 }}
          />
          <Tooltip content={<CustomTooltip />} />
          <Line
            yAxisId="left"
            type="monotone"
            dataKey="detections"
            stroke="#3b82f6"
            strokeWidth={2}
            dot={false}
            name="Detections"
          />
          <Line
            yAxisId="right"
            type="monotone"
            dataKey="riskScore"
            stroke="#ef4444"
            strokeWidth={2}
            dot={false}
            name="Risk Score"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
