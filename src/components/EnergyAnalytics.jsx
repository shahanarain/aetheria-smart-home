import React, { useState, useRef } from 'react';
import { Leaf, CalendarRange, ArrowUpRight } from 'lucide-react';

export default function EnergyAnalytics() {
  const [activeRange, setActiveRange] = useState('weekly');
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });
  const chartRef = useRef(null);

  // Data sets
  const dataSets = {
    daily: [
      { label: '00:00', value: 120 },
      { label: '04:00', value: 95 },
      { label: '08:00', value: 310 },
      { label: '12:00', value: 420 },
      { label: '16:00', value: 380 },
      { label: '20:00', value: 490 },
      { label: '24:00', value: 180 }
    ],
    weekly: [
      { label: 'Mon', value: 12.4 },
      { label: 'Tue', value: 14.8 },
      { label: 'Wed', value: 11.2 },
      { label: 'Thu', value: 16.5 },
      { label: 'Fri', value: 18.2 },
      { label: 'Sat', value: 9.8 },
      { label: 'Sun', value: 8.4 }
    ]
  };

  const currentData = dataSets[activeRange];
  const isWeekly = activeRange === 'weekly';
  const unit = isWeekly ? ' kWh' : ' W';
  const titleVal = isWeekly ? '91.3 kWh' : '342 W';
  const labelSuffix = isWeekly ? 'Weekly Total' : 'Current Active Load';

  // SVG Chart Dimensions
  const width = 580;
  const height = 180;
  const paddingX = 45;
  const paddingY = 20;

  // Calculate scaling
  const values = currentData.map(d => d.value);
  const maxValue = Math.max(...values) * 1.15; // 15% padding on top
  const minValue = 0; // baseline

  // Map values to coordinates
  const points = currentData.map((d, index) => {
    const x = paddingX + (index * (width - 2 * paddingX)) / (currentData.length - 1);
    const y = height - paddingY - ((d.value - minValue) / (maxValue - minValue)) * (height - 2 * paddingY);
    return { x, y, value: d.value, label: d.label };
  });

  // Construct SVG Path
  const linePath = points.reduce((pathStr, p, i) => {
    return i === 0 ? `M ${p.x} ${p.y}` : `${pathStr} L ${p.x} ${p.y}`;
  }, '');

  // Construct Area Path
  const areaPath = points.length > 0 
    ? `${linePath} L ${points[points.length - 1].x} ${height - paddingY} L ${points[0].x} ${height - paddingY} Z`
    : '';

  // Handle Mouse Hover tracking
  const handleMouseMove = (e) => {
    if (!chartRef.current) return;
    const rect = chartRef.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    // Find closest point by X coordinate
    let closestIndex = 0;
    let minDiff = Infinity;
    points.forEach((p, idx) => {
      const diff = Math.abs(p.x - mouseX);
      if (diff < minDiff) {
        minDiff = diff;
        closestIndex = idx;
      }
    });

    // Make sure we only trigger if close enough
    if (minDiff < 40) {
      setHoveredIndex(closestIndex);
      setTooltipPos({ 
        x: points[closestIndex].x, 
        y: points[closestIndex].y 
      });
    } else {
      setHoveredIndex(null);
    }
  };

  const handleMouseLeave = () => {
    setHoveredIndex(null);
  };

  return (
    <div className="analytics-card glass-panel animate-fade-in">
      <div className="section-header flex-between">
        <div>
          <h2>Energy Analytics</h2>
          <span className="section-subtitle">Real-time electricity consumption</span>
        </div>
        <div className="range-selector">
          <button 
            className={`range-tab ${!isWeekly ? 'active' : ''}`}
            onClick={() => setActiveRange('daily')}
          >
            Live Load
          </button>
          <button 
            className={`range-tab ${isWeekly ? 'active' : ''}`}
            onClick={() => setActiveRange('weekly')}
          >
            Weekly Usage
          </button>
        </div>
      </div>

      <div className="analytics-summary flex-between">
        <div className="summary-left flex-align-center">
          <div className="total-badge">
            <Leaf className="leaf-icon" />
          </div>
          <div>
            <h3 className="analytics-value">{titleVal}</h3>
            <span className="analytics-label">{labelSuffix}</span>
          </div>
        </div>
        <div className="trend-badge flex-align-center text-emerald">
          <ArrowUpRight className="trend-icon" />
          <span>-4.2% eco-gain</span>
        </div>
      </div>

      {/* SVG Interactive Chart */}
      <div className="chart-canvas-container" ref={chartRef}>
        <svg 
          className="chart-svg" 
          width="100%" 
          height="100%" 
          viewBox={`0 0 ${width} ${height}`}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <defs>
            <linearGradient id="chartGlow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--accent-cyan)" stopOpacity="0.4" />
              <stop offset="60%" stopColor="var(--accent-violet)" stopOpacity="0.1" />
              <stop offset="100%" stopColor="var(--accent-violet)" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="lineGlow" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="var(--accent-cyan)" />
              <stop offset="100%" stopColor="var(--accent-violet)" />
            </linearGradient>
          </defs>

          {/* Grid lines */}
          <line x1={paddingX} y1={paddingY} x2={width - paddingX} y2={paddingY} stroke="rgba(255,255,255,0.03)" strokeDasharray="3" />
          <line x1={paddingX} y1={height / 2} x2={width - paddingX} y2={height / 2} stroke="rgba(255,255,255,0.03)" strokeDasharray="3" />
          <line x1={paddingX} y1={height - paddingY} x2={width - paddingX} y2={height - paddingY} stroke="rgba(255,255,255,0.08)" />

          {/* Horizontal X Axis labels */}
          {points.map((p, idx) => (
            <text 
              key={idx} 
              x={p.x} 
              y={height - 4} 
              className="chart-axis-text" 
              textAnchor="middle"
            >
              {p.label}
            </text>
          ))}

          {/* Y Axis bounds */}
          <text x={paddingX - 10} y={paddingY + 4} className="chart-axis-text Y" textAnchor="end">{Math.round(maxValue)}</text>
          <text x={paddingX - 10} y={height - paddingY} className="chart-axis-text Y" textAnchor="end">0</text>

          {/* Filled Area */}
          <path d={areaPath} fill="url(#chartGlow)" className="chart-area" />

          {/* Spline Line */}
          <path d={linePath} fill="none" stroke="url(#lineGlow)" strokeWidth="3" className="chart-line" />

          {/* Interactive Hover Vertical Bar */}
          {hoveredIndex !== null && (
            <line 
              x1={tooltipPos.x} 
              y1={paddingY} 
              x2={tooltipPos.x} 
              y2={height - paddingY} 
              stroke="rgba(255,255,255,0.12)" 
              strokeWidth="1.5"
            />
          )}

          {/* Data Nodes */}
          {points.map((p, idx) => {
            const isHovered = hoveredIndex === idx;
            return (
              <circle
                key={idx}
                cx={p.x}
                cy={p.y}
                r={isHovered ? 6 : 4}
                className="chart-dot"
                fill={isHovered ? "var(--accent-cyan)" : "var(--bg-primary)"}
                stroke={isHovered ? "#ffffff" : "url(#lineGlow)"}
                strokeWidth={isHovered ? 2 : 1.5}
                style={{
                  transition: 'r var(--transition-fast), fill var(--transition-fast)'
                }}
              />
            );
          })}
        </svg>

        {/* Floating HTML Tooltip */}
        {hoveredIndex !== null && (
          <div 
            className="chart-tooltip glass-panel animate-fade-in"
            style={{
              left: `${(tooltipPos.x / width) * 100}%`,
              top: `${(tooltipPos.y / height) * 100 - 32}%`
            }}
          >
            <span className="tooltip-label">{points[hoveredIndex].label}</span>
            <span className="tooltip-value">{points[hoveredIndex].value}{unit}</span>
          </div>
        )}
      </div>
    </div>
  );
}
