import React from 'react';
import { Thermometer, ChevronUp, ChevronDown, Flame, Snowflake, Leaf, Power } from 'lucide-react';

export default function ClimateWidget({ targetTemp, setTargetTemp }) {
  const modes = [
    { id: 'cool', label: 'Cool', icon: Snowflake, color: 'text-cyan' },
    { id: 'heat', label: 'Heat', icon: Flame, color: 'text-rose' },
    { id: 'eco', label: 'Eco', icon: Leaf, color: 'text-emerald' },
    { id: 'off', label: 'Off', icon: Power, color: 'text-white' },
  ];

  const [activeMode, setActiveMode] = React.useState('cool');
  const [fanSpeed, setFanSpeed] = React.useState('Auto');

  const adjustTemp = (amount) => {
    setTargetTemp((prev) => Math.min(Math.max(prev + amount, 60), 85));
  };

  // Calculate percentage of temperature between 60 and 85 for the stroke-dashoffset
  const minTemp = 60;
  const maxTemp = 85;
  const percentage = (targetTemp - minTemp) / (maxTemp - minTemp);
  const strokeDashoffset = 440 - (440 * percentage * 0.75); // Use 3/4 circle dial

  return (
    <div className="climate-widget glass-panel animate-fade-in">
      <div className="section-header">
        <h2>Climate Thermostat</h2>
        <span className="section-subtitle">Aetheria Smart Air Control</span>
      </div>

      <div className="thermostat-dial-container">
        <div className="thermostat-dial">
          <svg className="dial-svg" viewBox="0 0 160 160">
            {/* Background Circle Trail */}
            <circle 
              cx="80" 
              cy="80" 
              r="70" 
              className="dial-bg-circle" 
              strokeWidth="8"
              strokeDasharray="440"
              strokeDashoffset="110" // 3/4 circle path
              transform="rotate(135 80 80)"
            />
            {/* Colored Temperature Level Indicator */}
            <circle 
              cx="80" 
              cy="80" 
              r="70" 
              className="dial-level-circle" 
              strokeWidth="8"
              strokeDasharray="440"
              strokeDashoffset={strokeDashoffset}
              transform="rotate(135 80 80)"
              style={{
                stroke: activeMode === 'cool' ? 'var(--accent-cyan)' :
                        activeMode === 'heat' ? 'var(--accent-rose)' :
                        activeMode === 'eco' ? 'var(--accent-emerald)' : '#abb2bf'
              }}
            />
          </svg>

          <div className="dial-content">
            <Thermometer className="dial-thermometer-icon" />
            <span className="dial-temp">{targetTemp}°F</span>
            <span className="dial-label">Target Temp</span>
          </div>

          <div className="dial-buttons">
            <button 
              className="dial-btn up" 
              onClick={() => adjustTemp(1)} 
              title="Increase Temperature"
            >
              <ChevronUp />
            </button>
            <button 
              className="dial-btn down" 
              onClick={() => adjustTemp(-1)} 
              title="Decrease Temperature"
            >
              <ChevronDown />
            </button>
          </div>
        </div>
      </div>

      <div className="climate-status-row flex-between">
        <div className="status-stat">
          <span className="stat-label">Indoor Humidity</span>
          <span className="stat-value">44%</span>
        </div>
        <div className="divider-line" />
        <div className="status-stat">
          <span className="stat-label">Air Quality</span>
          <span className="stat-value text-emerald">98 (Excellent)</span>
        </div>
      </div>

      <div className="climate-modes flex-between">
        {modes.map((mode) => {
          const Icon = mode.icon;
          const isActive = activeMode === mode.id;
          return (
            <button
              key={mode.id}
              className={`mode-btn ${isActive ? 'active' : ''}`}
              onClick={() => setActiveMode(mode.id)}
            >
              <Icon className={`mode-icon ${isActive ? mode.color : ''}`} />
              <span className="mode-label">{mode.label}</span>
            </button>
          );
        })}
      </div>

      <div className="fan-controls">
        <span className="control-label">Fan Speed</span>
        <div className="fan-pill-selector">
          {['Auto', 'Low', 'Med', 'High'].map((speed) => (
            <button
              key={speed}
              className={`fan-pill ${fanSpeed === speed ? 'active' : ''}`}
              onClick={() => setFanSpeed(speed)}
            >
              {speed}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
