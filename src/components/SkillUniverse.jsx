import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, Atom, Code, Cpu, Palette, Terminal, Layers } from 'lucide-react';
import './SkillUniverse.css';

const SKILL_NODES = [
  { id: 'python', label: 'Python', icon: '🐍', tag: '480 Active Swaps', color: '#00E5D4', angle: 0 },
  { id: 'react', label: 'React', icon: '⚛️', tag: '540 Active Swaps', color: '#48C9FF', angle: 60 },
  { id: 'uiux', label: 'UI/UX', icon: '🎨', tag: '395 Active Swaps', color: '#00E5D4', angle: 120 },
  { id: 'aiml', label: 'AI / ML', icon: '🤖', tag: '620 Active Swaps', color: '#48C9FF', angle: 180 },
  { id: 'figma', label: 'Figma', icon: '🖌️', tag: '310 Active Swaps', color: '#10BFB3', angle: 240 },
  { id: 'webdev', label: 'Web Dev', icon: '💻', tag: '410 Active Swaps', color: '#00E5D4', angle: 300 }
];

export default function SkillUniverse({ onSelectSkill }) {
  const containerRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [rotationAngle, setRotationAngle] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [activeNode, setActiveNode] = useState(null);

  // Smooth continuous rotation when not hovering nodes
  useEffect(() => {
    let animId;
    let lastTime = performance.now();

    const loop = (currentTime) => {
      const delta = currentTime - lastTime;
      lastTime = currentTime;
      if (!isHovered) {
        // Slow orbit
        setRotationAngle((prev) => (prev + delta * 0.018) % 360);
      }
      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [isHovered]);

  // Mouse parallax interaction
  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2; // -1 to 1
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setMousePos({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
    setIsHovered(false);
    setActiveNode(null);
  };

  // 3D Tilt calculation from mouse position
  const tiltX = -mousePos.y * 14;
  const tiltY = mousePos.x * 16;

  // Radius for 3D orbital plane
  const radiusX = 185;
  const radiusY = 95;

  return (
    <div 
      className="skill-universe-wrapper" 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      role="region"
      aria-label="Interactive 3D Skill Universe"
    >
      {/* Dynamic 3D Scene */}
      <div 
        className="universe-scene-3d"
        style={{
          transform: `perspective(1000px) rotateX(${tiltX + 22}deg) rotateY(${tiltY}deg)`
        }}
      >
        {/* Orbital Elliptical Rings */}
        <div className="orbit-ring-plane ring-outer" />
        <div className="orbit-ring-plane ring-inner" />
        <div className="orbit-grid-disc" />

        {/* Central Core: SKILL UNIVERSE */}
        <div className="central-core-node">
          <div className="core-glow-sphere" />
          <div className="core-inner-card glass-panel-glow">
            <div className="core-radar-ping" />
            <div className="core-icon-badge">
              <Sparkles size={20} className="core-sparkle-icon" />
            </div>
            <span className="core-title">SKILL</span>
            <span className="core-subtitle">UNIVERSE</span>
            <span className="core-indicator">
              <span className="indicator-dot" /> LIVE NODES
            </span>
          </div>
        </div>

        {/* 3D Orbiting Skill Nodes */}
        {SKILL_NODES.map((node) => {
          // Calculate angle including base rotation
          const currentRad = ((node.angle + rotationAngle) * Math.PI) / 180;
          const x = Math.cos(currentRad) * radiusX;
          const y = Math.sin(currentRad) * radiusY;
          // Z depth creates true 3D layer feel
          const z = Math.sin(currentRad) * 75;
          const scale = 0.88 + ((z + 75) / 150) * 0.28;
          const opacity = 0.72 + ((z + 75) / 150) * 0.28;
          const isNodeActive = activeNode === node.id;

          return (
            <div
              key={node.id}
              className={`skill-node-3d ${isNodeActive ? 'node-focused' : ''}`}
              style={{
                transform: `translate3d(${x}px, ${y}px, ${z + (isNodeActive ? 40 : 0)}px) scale(${scale})`,
                opacity: opacity,
                zIndex: Math.round(z + 100)
              }}
              onMouseEnter={() => {
                setIsHovered(true);
                setActiveNode(node.id);
              }}
              onMouseLeave={() => {
                setIsHovered(false);
                setActiveNode(null);
              }}
              onClick={() => onSelectSkill && onSelectSkill(node.id)}
              tabIndex={0}
              role="button"
              aria-label={`Skill node: ${node.label}`}
            >
              <div className="node-glass-pill">
                <span className="node-emoji">{node.icon}</span>
                <span className="node-name">{node.label}</span>
                {isNodeActive && (
                  <span className="node-live-tag">{node.tag}</span>
                )}
              </div>
              <div 
                className="node-ground-shadow" 
                style={{ opacity: 0.3 + ((z + 75) / 150) * 0.3 }}
              />
            </div>
          );
        })}
      </div>

      {/* Interactive Micro-hint */}
      <div className="universe-hint-badge">
        <span className="hint-pulsar" />
        <span>Hover nodes to inspect • 3D Parallax active</span>
      </div>
    </div>
  );
}
