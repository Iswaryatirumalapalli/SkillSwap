import React, { useState } from 'react';
import { Search, Zap, ArrowRightLeft, Sparkles, CheckCircle2 } from 'lucide-react';
import { HOW_IT_WORKS_STEPS } from '../data/skills';
import './HowItWorks.css';

const ICON_COMPONENTS = {
  Search: Search,
  Zap: Zap,
  ArrowRightLeft: ArrowRightLeft
};

function TiltCard({ step, index }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Normalise from -1 to 1
    const xPct = (x / rect.width - 0.5) * 2;
    const yPct = (y / rect.height - 0.5) * 2;

    // Subtle 3D tilt
    setTilt({
      x: -yPct * 12,
      y: xPct * 12
    });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setIsHovered(false);
  };

  const Icon = ICON_COMPONENTS[step.icon] || Sparkles;

  return (
    <div
      className={`how-card-tilt-container ${isHovered ? 'hovered' : ''}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) translateY(${isHovered ? -8 : 0}px)`
      }}
    >
      <div className="how-card glass-panel-glow">
        {/* Dynamic Light Sheen overlay */}
        <div className="how-card-sheen" />

        {/* Step Number with cyan glow */}
        <div className="how-card-top">
          <div className="how-number-badge">
            <span className="how-number-text">{step.number}</span>
            <div className="how-number-halo" />
          </div>
          <span className="how-step-tag">{step.tag}</span>
        </div>

        {/* Animated Icon */}
        <div className="how-icon-container">
          <div className="how-icon-aura" />
          <Icon size={28} className="how-step-icon" />
        </div>

        {/* Content */}
        <h3 className="how-step-title">{step.title}</h3>
        <p className="how-step-desc">{step.description}</p>

        {/* Feature highlight chip */}
        <div className="how-step-footer">
          <CheckCircle2 size={14} className="how-check-icon" />
          <span>{step.highlight}</span>
        </div>
      </div>
    </div>
  );
}

export default function HowItWorks() {
  return (
    <section className="how-it-works-section" id="how-it-works" aria-label="How SkillSwap Works">
      <div className="how-container">
        {/* Section Header */}
        <div className="how-header">
          <div className="badge-futuristic">
            <span className="badge-pulse-dot" />
            <span>SIMPLE 3-STEP FLOW</span>
          </div>
          <h2 className="how-main-title">
            How <span className="text-gradient-cyan">SkillSwap</span> Works
          </h2>
          <p className="how-main-subtitle">
            Learning becomes easier when everyone has something to share. Trade knowledge without currency barriers.
          </p>
        </div>

        {/* 3 Interactive Tilt Cards */}
        <div className="how-cards-grid">
          {HOW_IT_WORKS_STEPS.map((step, idx) => (
            <TiltCard key={step.number} step={step} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
