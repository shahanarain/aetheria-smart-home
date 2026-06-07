import React from 'react';
import { Film, LogOut, Sun, Leaf, Moon, Sparkles } from 'lucide-react';

export default function SceneSelector({ activeScene, onTriggerScene }) {
  const scenes = [
    {
      id: 'movie',
      name: 'Movie Night',
      desc: 'Dims room lights, turns on TV and speakers',
      icon: Film,
      colorClass: 'glow-violet',
      iconColor: 'text-violet',
    },
    {
      id: 'away',
      name: 'Away Mode',
      desc: 'Secures entry locks, arms shields, cuts power',
      icon: LogOut,
      colorClass: 'glow-rose',
      iconColor: 'text-rose',
    },
    {
      id: 'morning',
      name: 'Good Morning',
      desc: 'Wakes lights slowly, opens smart blinds',
      icon: Sun,
      colorClass: 'glow-amber',
      iconColor: 'text-amber',
    },
    {
      id: 'eco',
      name: 'Eco Saving',
      desc: 'Optimizes air temperature, caps bright fixtures',
      icon: Leaf,
      colorClass: 'glow-emerald',
      iconColor: 'text-emerald',
    },
  ];

  return (
    <div className="scenes-section animate-fade-in">
      <div className="section-header flex-between">
        <div>
          <h2>Smart Scenes</h2>
          <span className="section-subtitle">Trigger automated routines instantly</span>
        </div>
      </div>

      <div className="scenes-grid">
        {scenes.map((scene) => {
          const Icon = scene.icon;
          const isActive = activeScene === scene.id;
          return (
            <div
              key={scene.id}
              className={`scene-card glass-panel interactive-panel ${isActive ? 'active' : ''} ${scene.colorClass}`}
              onClick={() => onTriggerScene(scene.id)}
            >
              <div className="scene-header flex-between">
                <div className={`scene-icon-wrapper ${scene.iconColor}`}>
                  <Icon className="scene-icon" />
                </div>
                {isActive && (
                  <span className="active-badge flex-align-center">
                    <Sparkles className="spark-icon" />
                    <span>Active</span>
                  </span>
                )}
              </div>
              <div className="scene-body">
                <h3 className="scene-name">{scene.name}</h3>
                <p className="scene-desc">{scene.desc}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
