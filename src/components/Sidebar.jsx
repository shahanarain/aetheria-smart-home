import React from 'react';
import { 
  LayoutDashboard, 
  Thermometer, 
  ShieldAlert, 
  Activity, 
  Sliders, 
  Settings, 
  Cpu, 
  LogOut 
} from 'lucide-react';

export default function Sidebar({ activeTab, setActiveTab }) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'climate', label: 'Climate Control', icon: Thermometer },
    { id: 'security', label: 'Security Panel', icon: ShieldAlert },
    { id: 'analytics', label: 'Energy & Metrics', icon: Activity },
    { id: 'scenes', label: 'Automations', icon: Sliders },
  ];

  return (
    <aside className="sidebar-container glass-panel">
      <div className="sidebar-logo">
        <Cpu className="logo-icon" />
        <span className="logo-text">AETHERIA</span>
      </div>

      <nav className="sidebar-nav">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              className={`nav-item ${isActive ? 'active' : ''}`}
              onClick={() => setActiveTab(item.id)}
            >
              <Icon className="nav-icon" />
              <span className="nav-label">{item.label}</span>
              {isActive && <span className="active-indicator" />}
            </button>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <div className="system-status">
          <div className="status-dot glow-emerald"></div>
          <div className="status-info">
            <span className="status-title">System Secure</span>
            <span className="status-value">Core: v2.4.1</span>
          </div>
        </div>

        <div className="user-profile">
          <img 
            className="user-avatar" 
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80" 
            alt="User Avatar" 
          />
          <div className="user-info">
            <span className="user-name">Sarah Jenkins</span>
            <span className="user-role">Home Admin</span>
          </div>
          <button className="logout-btn" title="Log Out">
            <LogOut className="logout-icon" />
          </button>
        </div>
      </div>
    </aside>
  );
}
