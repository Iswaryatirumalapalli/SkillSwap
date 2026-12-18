import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, Sparkles, BookOpen, GraduationCap, Star, CheckCircle, Zap } from 'lucide-react';
import { FEATURED_MATCH } from '../data/skills';
import './SkillMatch.css';

export default function SkillMatch({ onFindMatch }) {
  const [inView, setInView] = useState(false);
  const [matchScore, setMatchScore] = useState(0);
  const sectionRef = useRef(null);

  // Intersection observer to trigger smooth counter and progress animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Smooth number count animation for 0 -> 94%
  useEffect(() => {
    if (!inView) return;

    let startTime = null;
    let animId;
    const duration = 1800;
    const target = FEATURED_MATCH.compatibility;

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3); // easeOutCubic
      setMatchScore(Math.floor(ease * target));

      if (progress < 1) {
        animId = requestAnimationFrame(step);
      } else {
        setMatchScore(target);
      }
    };

    animId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animId);
  }, [inView]);

  return (
    <section className="skill-match-section" id="smart-match" ref={sectionRef} aria-label="Smart Skill Match">
      <div className="match-container">
        {/* Section Header */}
        <div className="match-header">
          <div className="badge-futuristic">
            <span className="badge-pulse-dot" />
            <span>NEURAL COMPATIBILITY ALGORITHM</span>
          </div>
          <h2 className="match-title">
            Meet Your Perfect <span className="text-gradient-cyan">Skill Match</span>
          </h2>
          <p className="match-subtitle">
            Our neural matching engine pairs complementary peer objectives so both members learn simultaneously.
          </p>
        </div>

        {/* Visual Match Showcase */}
        <div className="match-stage glass-panel-glow">
          {/* Glowing Animated Connection Beam (Desktop) */}
          <div className="neural-connection-beam" aria-hidden="true">
            <div className="beam-line" />
            <div className="beam-pulse-particle" />
            <div className="beam-pulse-particle reverse" />
          </div>

          <div className="match-profiles-grid">
            {/* Left Profile: Riya Sharma */}
            <div className="profile-card profile-card-left">
              <div className="profile-badge-lead">
                <Sparkles size={13} className="lead-sparkle" />
                <span>{FEATURED_MATCH.userA.badge}</span>
              </div>

              <div className="profile-avatar-wrap">
                <img 
                  src={FEATURED_MATCH.userA.avatar} 
                  alt={FEATURED_MATCH.userA.name} 
                  className="profile-avatar-img"
                />
                <div className="avatar-glow-ring" />
                <div className="profile-online-dot" />
              </div>

              <div className="profile-info-block">
                <h3 className="profile-name">{FEATURED_MATCH.userA.name}</h3>
                <p className="profile-role">{FEATURED_MATCH.userA.role}</p>
                <div className="profile-rating">
                  <Star size={13} className="star-fill" />
                  <span>{FEATURED_MATCH.userA.rating}</span>
                  <span className="rating-exp">• {FEATURED_MATCH.userA.experience}</span>
                </div>
              </div>

              {/* Skills Exchange Pair */}
              <div className="profile-skills-box">
                <div className="skill-line teach-line">
                  <div className="skill-type-tag teach-tag">
                    <GraduationCap size={14} />
                    <span>Can Teach:</span>
                  </div>
                  <span className="skill-name-highlight">{FEATURED_MATCH.userA.canTeach}</span>
                </div>

                <div className="skill-exchange-arrow">↕</div>

                <div className="skill-line learn-line">
                  <div className="skill-type-tag learn-tag">
                    <BookOpen size={14} />
                    <span>Wants to Learn:</span>
                  </div>
                  <span className="skill-name-highlight-blue">{FEATURED_MATCH.userA.wantsToLearn}</span>
                </div>
              </div>
            </div>

            {/* Central Neural Gauge & Breakdown */}
            <div className="match-center-gauge">
              <div className="compatibility-circle-wrap">
                <div className="circle-pulsing-rings" />
                <div className="circle-main-core">
                  <span className="gauge-number">{matchScore}%</span>
                  <span className="gauge-label">COMPATIBILITY</span>
                </div>
              </div>

              {/* Criteria Breakdown */}
              <div className="match-breakdown-card">
                <div className="breakdown-title">
                  <Zap size={14} className="breakdown-zap" />
                  <span>Affinity Breakdown</span>
                </div>

                {FEATURED_MATCH.breakdown.map((item, idx) => (
                  <div key={idx} className="breakdown-row">
                    <div className="breakdown-meta">
                      <span className="breakdown-label">{item.label}</span>
                      <span className="breakdown-value">{item.score}%</span>
                    </div>
                    <div className="breakdown-progress-track">
                      <div 
                        className="breakdown-progress-bar" 
                        style={{ width: inView ? `${item.score}%` : '0%' }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Profile: Iswarya */}
            <div className="profile-card profile-card-right">
              <div className="profile-badge-lead">
                <Sparkles size={13} className="lead-sparkle" />
                <span>{FEATURED_MATCH.userB.badge}</span>
              </div>

              <div className="profile-avatar-wrap">
                <img 
                  src={FEATURED_MATCH.userB.avatar} 
                  alt={FEATURED_MATCH.userB.name} 
                  className="profile-avatar-img"
                />
                <div className="avatar-glow-ring" />
                <div className="profile-online-dot" />
              </div>

              <div className="profile-info-block">
                <h3 className="profile-name">{FEATURED_MATCH.userB.name}</h3>
                <p className="profile-role">{FEATURED_MATCH.userB.role}</p>
                <div className="profile-rating">
                  <Star size={13} className="star-fill" />
                  <span>{FEATURED_MATCH.userB.rating}</span>
                  <span className="rating-exp">• {FEATURED_MATCH.userB.experience}</span>
                </div>
              </div>

              {/* Skills Exchange Pair */}
              <div className="profile-skills-box">
                <div className="skill-line teach-line">
                  <div className="skill-type-tag teach-tag">
                    <GraduationCap size={14} />
                    <span>Can Teach:</span>
                  </div>
                  <span className="skill-name-highlight">{FEATURED_MATCH.userB.canTeach}</span>
                </div>

                <div className="skill-exchange-arrow">↕</div>

                <div className="skill-line learn-line">
                  <div className="skill-type-tag learn-tag">
                    <BookOpen size={14} />
                    <span>Wants to Learn:</span>
                  </div>
                  <span className="skill-name-highlight-blue">{FEATURED_MATCH.userB.wantsToLearn}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Section Action Footer */}
          <div className="match-footer-action">
            <button 
              type="button" 
              className="btn-primary-glow match-cta-btn"
              onClick={onFindMatch}
              id="find-my-match-cta"
            >
              <span>Find My Match</span>
              <ArrowRight size={18} />
            </button>
            <p className="match-note">
              Over 2,400+ complementary pairs formed this month with 4.9+ exchange satisfaction.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
