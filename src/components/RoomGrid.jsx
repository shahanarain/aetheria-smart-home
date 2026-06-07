import React from 'react';
import { Sofa, Bed, ChefHat, Briefcase, Trees, Grid } from 'lucide-react';

export default function RoomGrid({ selectedRoom, setSelectedRoom, roomsData }) {
  const roomIcons = {
    all: Grid,
    living: Sofa,
    bedroom: Bed,
    kitchen: ChefHat,
    office: Briefcase,
    patio: Trees,
  };

  return (
    <div className="room-section animate-fade-in">
      <div className="section-header">
        <h2>Your Rooms</h2>
        <span className="section-subtitle">Select a room to configure devices</span>
      </div>
      
      <div className="rooms-grid">
        {roomsData.map((room) => {
          const Icon = roomIcons[room.id] || Grid;
          const isSelected = selectedRoom === room.id;
          
          return (
            <div
              key={room.id}
              className={`room-card glass-panel interactive-panel ${isSelected ? 'active' : ''}`}
              onClick={() => setSelectedRoom(room.id)}
            >
              <div className="room-header flex-between">
                <div className={`room-icon-wrapper ${isSelected ? 'active' : ''}`}>
                  <Icon className="room-icon" />
                </div>
                {room.id !== 'all' && (
                  <span className="room-temp">{room.temp}°F</span>
                )}
              </div>
              
              <div className="room-footer">
                <h3 className="room-name">{room.name}</h3>
                <p className="room-meta">
                  {room.id === 'all' 
                    ? `${room.deviceCount} Total Devices` 
                    : `${room.activeCount} / ${room.deviceCount} Active`
                  }
                </p>
              </div>
              {isSelected && <div className="room-active-glow" />}
            </div>
          );
        })}
      </div>
    </div>
  );
}
