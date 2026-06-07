import React from 'react';
import { Zap, Radio, ShieldCheck, ThermometerSnowflake } from 'lucide-react';

export default function OverviewCards({ activeDevicesCount, indoorTemp, systemArmed }) {
  const cards = [
    {
      id: 'power',
      title: 'Current Power Load',
      value: '342 W',
      detail: '-14% vs. yesterday',
      colorClass: 'glow-cyan',
      iconColor: 'text-cyan',
      icon: Zap,
    },
    {
      id: 'devices',
      title: 'Active Devices',
      value: `${activeDevicesCount} / 12`,
      detail: 'Running on schedule',
      colorClass: 'glow-violet',
      iconColor: 'text-violet',
      icon: Radio,
    },
    {
      id: 'climate',
      title: 'Target Temp',
      value: `${indoorTemp}°F`,
      detail: 'AC Status: Cooling',
      colorClass: 'glow-amber',
      iconColor: 'text-amber',
      icon: ThermometerSnowflake,
    },
    {
      id: 'security',
      title: 'Security System',
      value: systemArmed ? 'Armed' : 'Disarmed',
      detail: 'All entry doors locked',
      colorClass: systemArmed ? 'glow-emerald' : 'glow-rose',
      iconColor: systemArmed ? 'text-emerald' : 'text-rose',
      icon: ShieldCheck,
    },
  ];

  return (
    <div className="overview-grid animate-fade-in">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div key={card.id} className={`overview-card glass-panel flex-align-center ${card.colorClass}`}>
            <div className={`card-icon-container ${card.iconColor}`}>
              <Icon className="card-icon" />
            </div>
            <div className="card-content">
              <span className="card-title">{card.title}</span>
              <h3 className="card-value">{card.value}</h3>
              <span className="card-detail">{card.detail}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
