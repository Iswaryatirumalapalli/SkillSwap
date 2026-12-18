import React, { useState, useEffect } from 'react';
import { Sparkles, ArrowRight, Compass, ShieldCheck, Users, Zap } from 'lucide-react';
import SkillUniverse from './SkillUniverse';
import './Hero.css';

const ANIMATED_SUBTEXTS = [
  'Learn what you need.',
  'Teach what you know.',
  'Build meaningful connections.'
];

export default function Hero({ onExploreSkills, onFindMatch, onSelectSkill }) {
  const [activePhraseIndex, setActivePhraseIndex] = useState(0);
  const [fade, setFade] = useState(true);

  // ReactBits-style smooth phrase transition
  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setActivePhraseIndex((prev) => (prev + 1) % ANIMATED_SUBTEXTS.length);
        setFade(true);
      }, 350);
    }, 3200);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero-section" id="hero" aria-label="Hero Section">
      <div className="hero-container">
        {/* Left Column: Hero Content */}
        <div className="hero-content">
          {/* Badge */}
          <div className="hero-badge-container">
            <div className="badge-futuristic">
              <span className="badge-pulse-dot" />
              <span>PEER LEARNING HUB</span>
            </div>
            <div className="hero-live-pill">
              <span className="live-pulse" />
              <span>2.4k peers active</span>
            </div>
          </div>

          {/* Main Heading */}
          <h1 className="hero-title">
            <span className="hero-title-line">Swap Skills.</span>
            <span className="hero-title-highlight text-gradient-cyan">
              Grow Together.
            </span>
          </h1>

          {/* Animated Subtext (ReactBits inspired) */}
          <div className="hero-subtext-rotator">
            <div className={`subtext-phrase-box ${fade ? 'phrase-in' : 'phrase-out'}`}>
              <Zap size={18} className="phrase-icon" />
              <p className="hero-animated-subtext">
                {ANIMATED_SUBTEXTS[activePhraseIndex]}
              </p>
            </div>
            <p className="hero-static-desc">
              Trade expertise 1-on-1 with verified peers around the world. No fees, no rigid courses — just collaborative human potential.
            </p>
          </div>

          {/* Call to Action Buttons */}
          <div className="hero-cta-group">
            <button 
              type="button" 
              className="btn-primary-glow hero-btn-main"
              onClick={onExploreSkills}
              id="hero-explore-btn"
            >
              <span>Explore Skills</span>
              <Compass size={18} className="btn-icon-nav" />
            </button>

            <button 
              type="button" 
              className="btn-secondary-glass hero-btn-sub"
              onClick={onFindMatch}
              id="hero-match-btn"
            >
              <span>Find My Match</span>
              <ArrowRight size={18} className="btn-icon-arrow" />
            </button>
          </div>

          {/* Trust Highlights */}
          <div className="hero-trust-bar">
            <div className="trust-item">
              <ShieldCheck size={16} className="trust-icon" />
              <span>Verified Peer Skill Cards</span>
            </div>
            <div className="trust-separator">•</div>
            <div className="trust-item">
              <Users size={16} className="trust-icon" />
              <span>100% Free Peer Exchange</span>
            </div>
          </div>
        </div>

        {/* Right Column: 3D Skill Universe */}
        <div className="hero-visual">
          <SkillUniverse onSelectSkill={onSelectSkill} />
        </div>
      </div>
    </section>
  );
}
