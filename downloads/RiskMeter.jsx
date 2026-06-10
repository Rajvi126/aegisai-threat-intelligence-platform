// components/RiskMeter.jsx  (used as Attack Activity by Region map)
import React, { useEffect, useRef } from 'react';
import './RiskMeter.css';

// Simplified world map SVG paths (key regions as dots/blobs)
const hotspots = [
  { x: 480, y: 130, r: 18, intensity: 0.9, label: 'Eastern Europe' },
  { x: 380, y: 170, r: 12, intensity: 0.7, label: 'Western Europe' },
  { x: 230, y: 185, r: 20, intensity: 0.95, label: 'North America' },
  { x: 290, y: 310, r: 14, intensity: 0.6, label: 'South America' },
  { x: 560, y: 200, r: 22, intensity: 1.0, label: 'Middle East' },
  { x: 680, y: 175, r: 26, intensity: 0.85, label: 'South Asia' },
  { x: 760, y: 155, r: 20, intensity: 0.75, label: 'East Asia' },
  { x: 500, y: 270, r: 14, intensity: 0.65, label: 'Africa' },
  { x: 820, y: 290, r: 12, intensity: 0.5, label: 'Southeast Asia' },
];

export default function RiskMeter() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;

    let frame = 0;
    let raf;

    function draw() {
      ctx.clearRect(0, 0, W, H);

      // Draw background grid
      ctx.strokeStyle = 'rgba(30,58,95,0.3)';
      ctx.lineWidth = 0.5;
      for (let x = 0; x < W; x += 40) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
      }
      for (let y = 0; y < H; y += 30) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
      }

      // Latitude lines
      ctx.strokeStyle = 'rgba(30,58,95,0.5)';
      [H * 0.25, H * 0.5, H * 0.75].forEach(y => {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
      });

      // Draw hotspots
      hotspots.forEach(({ x, y, r, intensity }) => {
        const pulse = Math.sin(frame * 0.04 + x) * 0.3 + 0.7;

        // Outer glow
        const grd = ctx.createRadialGradient(x, y, 0, x, y, r * 3 * pulse);
        grd.addColorStop(0, `rgba(239,68,68,${intensity * 0.4})`);
        grd.addColorStop(1, 'rgba(239,68,68,0)');
        ctx.beginPath();
        ctx.arc(x, y, r * 3 * pulse, 0, Math.PI * 2);
        ctx.fillStyle = grd;
        ctx.fill();

        // Core dot
        ctx.beginPath();
        ctx.arc(x, y, r * 0.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(239,68,68,${intensity})`;
        ctx.fill();
      });

      frame++;
      raf = requestAnimationFrame(draw);
    }

    draw();
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="card attack-region-card">
      <div className="card-header">
        <h3 className="card-title">Attack Activity by Region</h3>
      </div>

      <div className="region-map-wrapper">
        <canvas ref={canvasRef} width={900} height={340} className="region-canvas" />

        {/* Legend */}
        <div className="region-legend">
          <span className="region-legend-label">Low</span>
          <div className="region-legend-bar">
            <div className="region-legend-gradient" />
          </div>
          <span className="region-legend-label">High</span>
        </div>
      </div>
    </div>
  );
}
