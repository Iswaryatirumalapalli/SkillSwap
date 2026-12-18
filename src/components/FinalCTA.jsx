import React from 'react';
import { ArrowRight, Sparkles, Zap } from 'lucide-react';
import './FinalCTA.css';

const FLOATING_ICONS = [
  { icon: '🐍', label: 'Python', style: { top: '15%', left: '12%', animationDelay: '0s' } },
  { icon: '⚛️', label: 'React', style: { top: '22%', right: '14%', animationDelay: '1.2s' } },
  { icon: '🎨', label: 'UI/UX', style: { bottom: '20%', left: '16%', animationDelay: '2.4s' } },
  { icon: '🤖', label: 'AI/ML', style: { bottom: '18%', right: '15%', animationDelay: '0.8s' } },
  { icon: '🖌️', label: 'Figma', style: { top: '55%', left: '8%', animationDelay: '1.8s' } },
  { icon: '💻', label: 'Web Dev', style: { top: '58%', right: '8%', animationDelay: '3.1s' } }
];

export default function FinalCTA({ onStartSwapping }) {
  return (
    <section className="final-cta-section" aria-label="Call to Action">
      <div className="final-cta-container">
        <div className="final-cta-card glass-panel-glow">
          {/* Background Aura & Light Paths */}
          <div className="cta-ambient-glow" />
          <div className="cta-light-arcs" aria-hidden="true">
            <div className="cta-arc arc-1" />
            <div className="cta-arc arc-2" />
          </div>

          {/* Floating Subtle Skill Badges */}
          {FLOATING_ICONS.map((item, idx) => (
            <div 
              key={idx} 
              className="cta-floating-skill-pill"
              style={item.style}
              aria-hidden="true"
            >
              <span>{item.icon}</span>
              <span className="pill-label">{item.label}</span>
            </div>
          ))}

          {/* Central Foreground Content */}
          <div className="cta-content-wrapper">
            <div className="badge-futuristic">
              <span className="badge-pulse-dot" />
              <span>THE PEER COMMONS</span>
            </div>

            <h2 className="cta-title">
              Your next skill is <span className="text-gradient-cyan">waiting.</span>
            </h2>

            <p className="cta-subtitle">
              Teach what you know. Learn what you don't. Grow together.
            </p>

            <div className="cta-button-wrapper">
              <button 
                type="button" 
                className="btn-primary-glow cta-main-button"
                onClick={onStartSwapping}
                id="cta-start-swapping-btn"
              >
                <span>Start Swapping</span>
                <ArrowRight size={20} className="cta-btn-arrow" />
              </button>
            </div>

            <div className="cta-guarantee-note">
              <Sparkles size={14} className="note-sparkle" />
              <span>Free Forever for Peer Learning • Join 10,000+ active innovators</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
