import React, { useState, useEffect } from 'react';
import { Bell, Search, Sun, CloudRain, Wind } from 'lucide-react';

export default function Header({ activeDevicesCount }) {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  };

  const formatDate = (date) => {
    const options = { weekday: 'short', month: 'short', day: 'numeric' };
    return date.toLocaleDateString('en-US', options);
  };

  return (
    <header className="header-container glass-panel">
      <div className="header-greeting">
        <h1>Welcome Home, Sarah</h1>
        <p className="status-summary">
          System normal &bull; <span className="highlight-text">{activeDevicesCount} devices active</span>
        </p>
      </div>

      <div className="header-search">
        <Search className="search-icon" />
        <input type="text" placeholder="Search devices, rooms, automation..." />
      </div>

      <div className="header-actions">
        {/* Environment Status info */}
        <div className="weather-pill flex-align-center">
          <Sun className="weather-icon text-amber" />
          <div className="weather-details">
            <span className="temp-value">74°F</span>
            <span className="weather-label">Sunny Outside</span>
          </div>
        </div>

        {/* Live Clock */}
        <div className="clock-pill">
          <span className="clock-time">{formatTime(time)}</span>
          <span className="clock-date">{formatDate(time)}</span>
        </div>

        {/* Notification Bell */}
        <button className="icon-pill notification-btn" title="View Notifications">
          <Bell className="action-icon" />
          <span className="notification-badge">3</span>
        </button>
      </div>
    </header>
  );
}
