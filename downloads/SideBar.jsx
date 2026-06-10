// components/SideBar.jsx
import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import './SideBar.css';

const navSections = [
  {
    label: 'OVERVIEW',
    items: [
      { path: '/dashboard', label: 'Dashboard', icon: '⊞' },
      { path: '/threat-map', label: 'Threat Map', icon: '🌐' },
      { path: '/alerts', label: 'Alerts', icon: '🔔', badge: 6 },
      { path: '/watchlist', label: 'Watchlist', icon: '👁' },
    ],
  },
  {
    label: 'ANALYSIS',
    items: [
      { path: '/analyzer', label: 'Threat Analyzer', icon: '⬡' },
      { path: '/ioc', label: 'IOC Lookup', icon: '🔍' },
      { path: '/file-analysis', label: 'File Analysis', icon: '📄' },
      { path: '/email-analysis', label: 'Email Analysis', icon: '✉' },
      { path: '/domain-analysis', label: 'Domain Analysis', icon: '🌍' },
    ],
  },
  {
    label: 'INTELLIGENCE',
    items: [
      { path: '/threat-feed', label: 'Threat Feed', icon: '📡' },
      { path: '/campaigns', label: 'Campaigns', icon: '⚡' },
      { path: '/indicators', label: 'Indicators', icon: '◈' },
      { path: '/vulnerabilities', label: 'Vulnerabilities', icon: '🛡' },
    ],
  },
  {
    label: 'MANAGEMENT',
    items: [
      { path: '/reports', label: 'Reports', icon: '📊' },
      { path: '/settings', label: 'Settings', icon: '⚙' },
      { path: '/users', label: 'Users', icon: '👥' },
      { path: '/integrations', label: 'Integrations', icon: '🔗' },
    ],
  },
];

export default function SideBar() {
  return (
    <aside className="sidebar">
      {/* Logo */}
      <div className="sidebar-logo">
        <div className="logo-icon">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path d="M12 2L3 7v5c0 5.25 3.75 10.15 9 11.25C17.25 22.15 21 17.25 21 12V7L12 2z"
              stroke="#3b82f6" strokeWidth="2" fill="rgba(59,130,246,0.15)" />
            <path d="M9 12l2 2 4-4" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>
        <span className="logo-text">AegisAI</span>
      </div>

      {/* Nav Sections */}
      <nav className="sidebar-nav">
        {navSections.map((section) => (
          <div key={section.label} className="nav-section">
            <div className="nav-section-label">{section.label}</div>
            {section.items.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `nav-item ${isActive ? 'nav-item--active' : ''}`
                }
              >
                <span className="nav-icon">{item.icon}</span>
                <span className="nav-label">{item.label}</span>
                {item.badge && (
                  <span className="nav-badge">{item.badge}</span>
                )}
              </NavLink>
            ))}
          </div>
        ))}
      </nav>

      {/* System Status */}
      <div className="sidebar-footer">
        <div className="system-status">
          <div className="status-header">System Status</div>
          <div className="status-indicator">
            <span className="status-dot status-dot--green"></span>
            <span className="status-text">All Systems Operational</span>
          </div>
          <div className="status-updated">Updated 1 min ago</div>
        </div>
      </div>
    </aside>
  );
}
