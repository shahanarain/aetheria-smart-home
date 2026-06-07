import React, { useState } from 'react';
import { Shield, ShieldAlert, Lock, Unlock, Video, RefreshCw, AlertTriangle } from 'lucide-react';

export default function SecurityPanel({ systemArmed, setSystemArmed }) {
  const [activeCam, setActiveCam] = useState('front');
  const [locks, setLocks] = useState({
    main: true,
    front: true,
    garage: true,
  });

  const cameras = [
    { id: 'front', label: 'Front Entrance' },
    { id: 'living', label: 'Living Space' },
    { id: 'backyard', label: 'Backyard Pool' }
  ];

  const logs = [
    { id: 1, time: '22:14:15', event: 'Front Door lock secured', type: 'info' },
    { id: 2, time: '21:30:42', event: 'Living Room motion - False Alarm', type: 'warn' },
    { id: 3, time: '20:15:10', event: 'Garage door closed by Admin', type: 'info' },
    { id: 4, time: '18:02:59', event: 'Main Gate unlocked - Sarah', type: 'info' },
  ];

  const toggleLock = (key) => {
    setLocks(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const getCameraFeedColor = () => {
    switch (activeCam) {
      case 'front': return 'rgba(0, 242, 254, 0.05)';
      case 'living': return 'rgba(138, 43, 226, 0.05)';
      case 'backyard': return 'rgba(0, 230, 118, 0.05)';
      default: return 'rgba(255, 255, 255, 0.02)';
    }
  };

  return (
    <div className="security-panel glass-panel animate-fade-in">
      <div className="section-header flex-between">
        <div>
          <h2>Security Shield</h2>
          <span className="section-subtitle">Manage access & video monitor</span>
        </div>
        <button 
          className={`shield-toggle-btn ${systemArmed ? 'armed' : 'disarmed'}`}
          onClick={() => setSystemArmed(!systemArmed)}
        >
          {systemArmed ? (
            <>
              <Shield className="btn-icon" />
              <span>Armed</span>
            </>
          ) : (
            <>
              <ShieldAlert className="btn-icon text-rose" />
              <span>Disarmed</span>
            </>
          )}
        </button>
      </div>

      <div className="security-dashboard-grid">
        {/* Camera stream view */}
        <div className="camera-monitor">
          <div className="camera-tabs">
            {cameras.map(cam => (
              <button 
                key={cam.id}
                className={`cam-tab ${activeCam === cam.id ? 'active' : ''}`}
                onClick={() => setActiveCam(cam.id)}
              >
                <Video className="cam-tab-icon" />
                <span>{cam.label}</span>
              </button>
            ))}
          </div>

          <div 
            className="video-feed"
            style={{ backgroundColor: getCameraFeedColor() }}
          >
            {/* Scanlines overlays */}
            <div className="scanlines"></div>
            
            <div className="feed-header flex-between">
              <div className="rec-indicator flex-align-center">
                <div className="rec-dot"></div>
                <span>LIVE FEED</span>
              </div>
              <span className="feed-timestamp">CAM_0{activeCam === 'front' ? 1 : activeCam === 'living' ? 2 : 3} • 1080p</span>
            </div>

            <div className="feed-center">
              <span className="feed-overlay-text">
                {activeCam === 'front' ? 'No activity detected at Entrance' :
                 activeCam === 'living' ? 'Sarah Jenkins detected in room' :
                 'Backyard clear • Motion filters active'}
              </span>
            </div>

            <button className="feed-refresh-btn" title="Reconnect Feed">
              <RefreshCw className="refresh-icon" />
            </button>
          </div>
        </div>

        {/* Lock controls and activity logger */}
        <div className="access-and-logs flex-col">
          <div className="lock-controls">
            <span className="panel-sub-title">Smart Entry Locks</span>
            <div className="locks-list">
              {Object.entries(locks).map(([key, isLocked]) => (
                <div key={key} className={`lock-item glass-panel ${isLocked ? 'locked' : 'unlocked'}`}>
                  <div className="lock-details">
                    <span className="lock-name">
                      {key === 'main' ? 'Main Entry Gate' : key === 'front' ? 'Main Front Door' : 'Garage Rolling Door'}
                    </span>
                    <span className={`lock-status ${isLocked ? 'secure' : 'warn'}`}>
                      {isLocked ? 'Secured' : 'Open'}
                    </span>
                  </div>
                  <button 
                    className={`lock-action-btn ${isLocked ? 'locked' : 'unlocked'}`}
                    onClick={() => toggleLock(key)}
                  >
                    {isLocked ? <Lock className="lock-icon" /> : <Unlock className="lock-icon text-rose" />}
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="security-logs">
            <span className="panel-sub-title">Recent Incidents</span>
            <div className="logs-container">
              {logs.map(log => (
                <div key={log.id} className="log-row flex-align-center">
                  {log.type === 'warn' ? (
                    <AlertTriangle className="log-type-icon text-amber" />
                  ) : (
                    <Shield className="log-type-icon text-cyan" />
                  )}
                  <span className="log-time">{log.time}</span>
                  <span className="log-event">{log.event}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
