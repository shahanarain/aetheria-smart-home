import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import OverviewCards from './components/OverviewCards';
import RoomGrid from './components/RoomGrid';
import DeviceGrid from './components/DeviceGrid';
import ClimateWidget from './components/ClimateWidget';
import EnergyAnalytics from './components/EnergyAnalytics';
import SecurityPanel from './components/SecurityPanel';
import SceneSelector from './components/SceneSelector';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedRoom, setSelectedRoom] = useState('all');
  const [targetTemp, setTargetTemp] = useState(72);
  const [systemArmed, setSystemArmed] = useState(true);
  const [activeScene, setActiveScene] = useState(null);

  // Initial Devices Array
  const [devices, setDevices] = useState([
    { id: 1, name: 'Sony Bravia 4K TV', room: 'living', roomName: 'Living Room', type: 'tv', isOn: false, value: 35, valueLabel: 'Volume', valueUnit: '%' },
    { id: 2, name: 'Inverter AC Unit', room: 'living', roomName: 'Living Room', type: 'ac', isOn: true, value: 72, min: 60, max: 85, valueLabel: 'Set Temp', valueUnit: '°F' },
    { id: 3, name: 'Ambient Spotlights', room: 'living', roomName: 'Living Room', type: 'light', isOn: true, value: 80, valueLabel: 'Brightness', valueUnit: '%' },
    { id: 4, name: 'Surround Soundbar', room: 'living', roomName: 'Living Room', type: 'speaker', isOn: false, value: 45, valueLabel: 'Volume', valueUnit: '%' },
    { id: 5, name: 'Bedside Sconce', room: 'bedroom', roomName: 'Master Bedroom', type: 'light', isOn: true, value: 40, valueLabel: 'Brightness', valueUnit: '%' },
    { id: 6, name: 'Window Blackout Blinds', room: 'bedroom', roomName: 'Master Bedroom', type: 'blinds', isOn: false, value: 20, valueLabel: 'Position Open', valueUnit: '%' },
    { id: 7, name: 'Pendant Spotlights', room: 'kitchen', roomName: 'Kitchen', type: 'light', isOn: false, value: 90, valueLabel: 'Brightness', valueUnit: '%' },
    { id: 8, name: 'Oven Preheater', room: 'kitchen', roomName: 'Kitchen', type: 'ac', isOn: false, value: 350, min: 150, max: 450, valueLabel: 'Oven Temp', valueUnit: '°F' },
    { id: 9, name: 'Standing Desk', room: 'office', roomName: 'Office', type: 'blinds', isOn: true, value: 78, min: 60, max: 120, valueLabel: 'Height', valueUnit: ' cm' },
    { id: 10, name: 'Desk Monitor Lamp', room: 'office', roomName: 'Office', type: 'dimmer', isOn: true, value: 65, valueLabel: 'Warmth', valueUnit: '%' },
    { id: 11, name: 'Patio Perimeter Lights', room: 'patio', roomName: 'Patio', type: 'light', isOn: false, value: 100, valueLabel: 'Brightness', valueUnit: '%' },
    { id: 12, name: 'Lawn Sprinklers', room: 'patio', roomName: 'Patio', type: 'sprinkler', isOn: false }
  ]);

  // Handler: Toggle On/Off state of a device
  const handleToggleDevice = (id) => {
    setActiveScene(null); // break active scene if user manually edits state
    setDevices(prevDevices => 
      prevDevices.map(d => 
        d.id === id ? { ...d, isOn: !d.isOn } : d
      )
    );
  };

  // Handler: Change slider value of a device
  const handleChangeDeviceValue = (id, newValue) => {
    setActiveScene(null);
    setDevices(prevDevices => 
      prevDevices.map(d => 
        d.id === id ? { ...d, value: newValue } : d
      )
    );
  };

  // Handler: Trigger automation scenes
  const handleTriggerScene = (sceneId) => {
    setActiveScene(sceneId);
    
    if (sceneId === 'movie') {
      setDevices(prevDevices => 
        prevDevices.map(d => {
          if (d.room === 'living') {
            if (d.type === 'tv') return { ...d, isOn: true, value: 30 };
            if (d.type === 'speaker') return { ...d, isOn: true, value: 25 };
            if (d.type === 'light') return { ...d, isOn: true, value: 15 }; // dim spotlights
          }
          return d;
        })
      );
    } 
    else if (sceneId === 'away') {
      // Turn off all devices, lock doors, arm system
      setDevices(prevDevices => prevDevices.map(d => ({ ...d, isOn: false })));
      setSystemArmed(true);
    } 
    else if (sceneId === 'morning') {
      // Gentle waking settings
      setDevices(prevDevices => 
        prevDevices.map(d => {
          if (d.room === 'bedroom') {
            if (d.type === 'light') return { ...d, isOn: true, value: 50 };
            if (d.type === 'blinds') return { ...d, isOn: true, value: 80 }; // open blinds
          }
          if (d.type === 'ac' && d.room === 'living') {
            return { ...d, isOn: true, value: 73 };
          }
          return d;
        })
      );
    } 
    else if (sceneId === 'eco') {
      // Adjust AC and throttle lights
      setDevices(prevDevices => 
        prevDevices.map(d => {
          let updated = { ...d };
          if (d.type === 'ac') {
            updated.value = 78; // warmer target saves power
          }
          if (d.type === 'light' || d.type === 'dimmer') {
            updated.value = Math.min(d.value, 30); // throttle lights
          }
          if (d.type === 'tv') {
            updated.isOn = false; // kill energy vampire TV
          }
          return updated;
        })
      );
    }
  };

  // Derived states
  const activeDevicesCount = devices.filter(d => d.isOn).length;
  
  const selectedRoomName = selectedRoom === 'all' 
    ? 'All Rooms' 
    : devices.find(d => d.room === selectedRoom)?.roomName || 'Room';

  const filteredDevices = selectedRoom === 'all'
    ? devices
    : devices.filter(d => d.room === selectedRoom);

  // Compile rooms data counts
  const roomsData = [
    { id: 'all', name: 'All Rooms', deviceCount: devices.length, activeCount: activeDevicesCount },
    { id: 'living', name: 'Living Room', deviceCount: 4, activeCount: devices.filter(d => d.room === 'living' && d.isOn).length, temp: 72 },
    { id: 'bedroom', name: 'Master Bedroom', deviceCount: 2, activeCount: devices.filter(d => d.room === 'bedroom' && d.isOn).length, temp: 69 },
    { id: 'kitchen', name: 'Kitchen', deviceCount: 2, activeCount: devices.filter(d => d.room === 'kitchen' && d.isOn).length, temp: 74 },
    { id: 'office', name: 'Office', deviceCount: 2, activeCount: devices.filter(d => d.room === 'office' && d.isOn).length, temp: 71 },
    { id: 'patio', name: 'Patio & Deck', deviceCount: 2, activeCount: devices.filter(d => d.room === 'patio' && d.isOn).length, temp: 76 }
  ];

  // Render sub-components based on active navigation tab
  const renderTabContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <>
            <OverviewCards 
              activeDevicesCount={activeDevicesCount} 
              indoorTemp={targetTemp} 
              systemArmed={systemArmed} 
            />
            
            <div className="dashboard-grid-layout">
              <div className="dashboard-main-section">
                <RoomGrid 
                  selectedRoom={selectedRoom} 
                  setSelectedRoom={setSelectedRoom} 
                  roomsData={roomsData} 
                />
                <DeviceGrid 
                  devices={filteredDevices} 
                  onToggleDevice={handleToggleDevice}
                  onChangeDeviceValue={handleChangeDeviceValue}
                  selectedRoomName={selectedRoomName} 
                />
              </div>
              
              <div className="dashboard-aside-section">
                <ClimateWidget 
                  targetTemp={targetTemp} 
                  setTargetTemp={setTargetTemp} 
                />
                <EnergyAnalytics />
              </div>
            </div>
          </>
        );
      case 'climate':
        return (
          <div className="tab-standalone-container">
            <ClimateWidget 
              targetTemp={targetTemp} 
              setTargetTemp={setTargetTemp} 
            />
          </div>
        );
      case 'security':
        return (
          <div className="tab-standalone-container">
            <SecurityPanel 
              systemArmed={systemArmed} 
              setSystemArmed={setSystemArmed} 
            />
          </div>
        );
      case 'analytics':
        return (
          <div className="tab-standalone-container">
            <EnergyAnalytics />
          </div>
        );
      case 'scenes':
        return (
          <div className="tab-standalone-container">
            <SceneSelector 
              activeScene={activeScene} 
              onTriggerScene={handleTriggerScene} 
            />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="app-container">
      {/* Cybernetic grid overlay background */}
      <div className="cyber-bg" />

      {/* Sidebar Navigation */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content Workspace */}
      <main className="main-content">
        <Header activeDevicesCount={activeDevicesCount} />
        {renderTabContent()}
      </main>
    </div>
  );
}
