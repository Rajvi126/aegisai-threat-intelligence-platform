// components/TopBar.jsx
import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import './TopBar.css';

const navLinks = [
  { path: '/dashboard', label: 'Dashboard', icon: '⊞' },
  { path: '/analyzer', label: 'Threat Analyzer', icon: '⬡' },
  { path: '/threat-feed', label: 'Intelligence Feed', icon: '📡' },
  { path: '/reports', label: 'Reports', icon: '📊' },
  { path: '/settings', label: 'Settings', icon: '⚙' },
];

export default function TopBar() {
  const [notifCount] = useState(6);

  return (
    <header className="topbar">
      {/* Center Nav */}
      <nav className="topbar-nav">
        {navLinks.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            className={({ isActive }) =>
              `topbar-link ${isActive ? 'topbar-link--active' : ''}`
            }
          >
            <span className="topbar-link-icon">{link.icon}</span>
            <span>{link.label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Right side */}
      <div className="topbar-right">
        {/* Notification Bell */}
        <button className="topbar-icon-btn">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
            <path d="M13.73 21a2 2 0 0 1-3.46 0" />
          </svg>
          {notifCount > 0 && (
            <span className="notif-badge">{notifCount}</span>
          )}
        </button>

        {/* User Profile */}
        <div className="topbar-user">
          <div className="user-avatar">
            <span>AM</span>
          </div>
          <div className="user-info">
            <div className="user-name">Alex Morgan</div>
            <div className="user-role">Security Analyst</div>
          </div>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="chevron">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </div>
      </div>
    </header>
  );
}
