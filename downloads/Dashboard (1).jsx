// pages/Dashboard.jsx
import React, { useState } from 'react';
import KPI from '../components/KPI';
import ThreatPieChart from '../components/ThreatPieChart';
import ThreatTimeline from '../components/ThreatTimeline';
import ThreatFeed from '../components/ThreatFeed';
import AttackTable from '../components/AttackTable';
import RiskMeter from '../components/RiskMeter';
import AllInsights from '../components/AllInsights';
import './Dashboard.css';

const timeRanges = ['Last 24 Hours', 'Last 7 Days', 'Last 30 Days', 'Last 90 Days'];

export default function Dashboard() {
  const [timeRange, setTimeRange] = useState('Last 7 Days');
  const [showDropdown, setShowDropdown] = useState(false);

  return (
    <div className="dashboard-page">
      {/* Page Header */}
      <div className="dashboard-header">
        <div className="dashboard-title-block">
          <h1 className="dashboard-title">Threat Intelligence Dashboard</h1>
          <p className="dashboard-subtitle">
            Real-time monitoring and analysis of social engineering and phishing threats.
          </p>
        </div>

        <div className="dashboard-actions">
          {/* Time Range Selector */}
          <div className="time-range-wrapper">
            <button
              className="time-range-btn"
              onClick={() => setShowDropdown((v) => !v)}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
              {timeRange}
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>

            {showDropdown && (
              <div className="time-dropdown">
                {timeRanges.map((r) => (
                  <button
                    key={r}
                    className={`time-dropdown-item ${r === timeRange ? 'active' : ''}`}
                    onClick={() => { setTimeRange(r); setShowDropdown(false); }}
                  >
                    {r}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Export Button */}
          <button className="btn btn-primary export-btn">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Export Report
          </button>

          {/* Refresh */}
          <button className="btn btn-ghost icon-only">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="23 4 23 10 17 10" />
              <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
            </svg>
          </button>
        </div>
      </div>

      {/* KPI Row */}
      <KPI />

      {/* Row 2: Pie + Timeline + Feed */}
      <div className="dashboard-row-3 mt-4">
        <ThreatPieChart />
        <ThreatTimeline />
        <ThreatFeed />
      </div>

      {/* Row 3: Attack Table + Region Map + Insights */}
      <div className="dashboard-row-bottom mt-4">
        <AttackTable />
        <RiskMeter />
        <AllInsights />
      </div>
    </div>
  );
}
