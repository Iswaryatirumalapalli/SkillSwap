import React, { useState, useEffect, useRef } from 'react';
import { Users, Repeat, Globe, Sparkles } from 'lucide-react';
import { STATS_DATA } from '../data/skills';
import './Stats.css';

const ICON_MAP = {
  Users: Users,
  Repeat: Repeat,
  Globe: Globe,
  Sparkles: Sparkles
};

// Animated Number Counter Hook
function AnimatedCounter({ endValue, duration = 2000, trigger = false, suffix = '' }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!trigger) return;

    let startTime = null;
    let animId;

    const easeOutQuad = (t) => t * (2 - t);

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const easedProgress = easeOutQuad(progress);
      setCount(Math.floor(easedProgress * endValue));

      if (progress < 1) {
        animId = requestAnimationFrame(step);
      } else {
        setCount(endValue);
      }
    };

    animId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animId);
  }, [endValue, duration, trigger]);

  // Format count (e.g. 10000 -> 10K or 10,000)
  const formatDisplay = (val) => {
    if (val >= 1000) {
      return (val / 1000).toLocaleString('en-US', { maximumFractionDigits: 1 }) + 'K';
    }
    return val.toString();
  };

  return (
    <span className="stat-counter-number">
      {formatDisplay(count)}
      <span className="stat-counter-suffix">{suffix}</span>
    </span>
  );
}

export default function Stats() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.25 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section className="stats-section" ref={sectionRef} aria-label="Platform Statistics">
      <div className="stats-container">
        <div className="stats-grid">
          {STATS_DATA.map((item, idx) => {
            const IconComponent = ICON_MAP[item.icon] || Sparkles;
            return (
              <div 
                key={idx} 
                className="stat-card glass-panel"
                style={{ animationDelay: `${idx * 120}ms` }}
              >
                <div className="stat-card-header">
                  <div className="stat-icon-wrapper">
                    <IconComponent size={20} className="stat-icon" />
                  </div>
                  <div className="stat-top-line" />
                </div>

                <div className="stat-value-group">
                  <AnimatedCounter 
                    endValue={item.value} 
                    suffix={item.suffix} 
                    trigger={isVisible} 
                  />
                </div>

                <h3 className="stat-label">{item.label}</h3>
                <p className="stat-description">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
