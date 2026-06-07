import React from 'react';
import { 
  Tv, 
  Wind, 
  Lightbulb, 
  Volume2, 
  Droplet, 
  SunDim, 
  Maximize2, 
  Wifi,
  WifiOff
} from 'lucide-react';

export default function DeviceGrid({ devices, onToggleDevice, onChangeDeviceValue, selectedRoomName }) {
  const deviceIcons = {
    tv: Tv,
    ac: Wind,
    light: Lightbulb,
    speaker: Volume2,
    sprinkler: Droplet,
    dimmer: SunDim,
    blinds: Maximize2,
  };

  return (
    <div className="device-section animate-fade-in">
      <div className="section-header flex-between">
        <div>
          <h2>Devices</h2>
          <span className="section-subtitle">Showing devices in {selectedRoomName}</span>
        </div>
      </div>

      <div className="devices-grid">
        {devices.length === 0 ? (
          <div className="empty-devices glass-panel">
            <p>No devices connected in this room.</p>
          </div>
        ) : (
          devices.map((device) => {
            const Icon = deviceIcons[device.type] || Lightbulb;
            
            // Color theme for each device type
            const accentClass = 
              device.type === 'ac' ? 'cyan' :
              device.type === 'light' || device.type === 'dimmer' ? 'amber' :
              device.type === 'tv' ? 'violet' :
              device.type === 'speaker' ? 'rose' : 'emerald';

            return (
              <div 
                key={device.id} 
                className={`device-card glass-panel ${device.isOn ? 'active' : ''}`}
                style={{
                  '--switch-accent-rgb': `var(--accent-${accentClass}-rgb)`,
                  '--slider-accent-rgb': `var(--accent-${accentClass}-rgb)`,
                }}
              >
                <div className="device-header flex-between">
                  <div className={`device-icon-wrapper ${device.isOn ? 'on' : ''}`}>
                    <Icon className="device-icon" />
                  </div>
                  
                  <div className="device-meta-top flex-align-center">
                    <Wifi className="wifi-icon" title="Connected" />
                    <label className="switch-control">
                      <input 
                        type="checkbox" 
                        checked={device.isOn}
                        onChange={() => onToggleDevice(device.id)}
                      />
                      <span className="slider-switch"></span>
                    </label>
                  </div>
                </div>

                <div className="device-body">
                  <h3 className="device-name">{device.name}</h3>
                  <span className="device-room">{device.roomName}</span>
                </div>

                {device.isOn && device.value !== undefined && (
                  <div className="device-controls animate-fade-in">
                    <div className="control-label flex-between">
                      <span>{device.valueLabel || 'Intensity'}</span>
                      <span className="control-value">{device.value}{device.valueUnit || '%'}</span>
                    </div>
                    <input 
                      type="range" 
                      className="range-slider"
                      min={device.min || 0}
                      max={device.max || 100}
                      value={device.value}
                      onChange={(e) => onChangeDeviceValue(device.id, parseInt(e.target.value, 10))}
                    />
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
