import React, { useState, useRef, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Users, Star, ArrowUpRight, Sparkles } from 'lucide-react';
import { POPULAR_SKILLS } from '../data/skills';
import './SkillCarousel.css';

export default function SkillCarousel({ onSelectSkill }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const totalItems = POPULAR_SKILLS.length;
  const containerRef = useRef(null);

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % totalItems);
  }, [totalItems]);

  const prevSlide = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + totalItems) % totalItems);
  }, [totalItems]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') prevSlide();
      if (e.key === 'ArrowRight') nextSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [prevSlide, nextSlide]);

  // Touch and Drag handlers
  const handleDragStart = (clientX) => {
    setIsDragging(true);
    setStartX(clientX);
    setDragOffset(0);
  };

  const handleDragMove = (clientX) => {
    if (!isDragging) return;
    const diff = clientX - startX;
    setDragOffset(diff);
  };

  const handleDragEnd = () => {
    if (!isDragging) return;
    setIsDragging(false);
    if (dragOffset < -45) {
      nextSlide();
    } else if (dragOffset > 45) {
      prevSlide();
    }
    setDragOffset(0);
  };

  // Wheel handling with debounce
  const lastWheelTime = useRef(0);
  const handleWheel = (e) => {
    const now = performance.now();
    if (now - lastWheelTime.current < 400) return;
    if (Math.abs(e.deltaX) > 25 || Math.abs(e.deltaY) > 40) {
      if (e.deltaX > 0 || e.deltaY > 0) {
        nextSlide();
      } else {
        prevSlide();
      }
      lastWheelTime.current = now;
    }
  };

  return (
    <section className="skills-carousel-section" id="skills-carousel" aria-label="Popular Skills 3D Carousel">
      <div className="carousel-section-container">
        {/* Header */}
        <div className="carousel-header">
          <div className="badge-futuristic">
            <span className="badge-pulse-dot" />
            <span>NEURAL REPOSITORY</span>
          </div>
          <h2 className="carousel-title">
            Popular Skills in <span className="text-gradient-cyan">Orbit</span>
          </h2>
          <p className="carousel-subtitle">
            Explore high-demand peer exchange domains. Select a card to inspect syllabus and active exchange pairings.
          </p>
        </div>

        {/* 3D Panoramic Stage */}
        <div 
          className="carousel-3d-stage"
          ref={containerRef}
          onMouseDown={(e) => handleDragStart(e.clientX)}
          onMouseMove={(e) => handleDragMove(e.clientX)}
          onMouseUp={handleDragEnd}
          onMouseLeave={handleDragEnd}
          onTouchStart={(e) => handleDragStart(e.touches[0].clientX)}
          onTouchMove={(e) => handleDragMove(e.touches[0].clientX)}
          onTouchEnd={handleDragEnd}
          onWheel={handleWheel}
        >
          <div className="carousel-track-3d">
            {POPULAR_SKILLS.map((skill, index) => {
              // Calculate offset relative to activeIndex
              let offset = (index - activeIndex + totalItems) % totalItems;
              if (offset > totalItems / 2) {
                offset -= totalItems;
              }

              const isCenter = offset === 0;
              const absOffset = Math.abs(offset);
              const isVisible = absOffset <= 2;

              // 3D Circular Transform Math
              const rotateY = -offset * 26;
              const translateX = offset * 260 + (isDragging ? dragOffset * 0.4 : 0);
              const translateZ = isCenter ? 90 : -absOffset * 85;
              const scale = isCenter ? 1.05 : Math.max(0.72, 1 - absOffset * 0.16);
              const opacity = isCenter ? 1 : Math.max(0, 0.7 - absOffset * 0.25);
              const zIndex = 30 - absOffset * 10;

              return (
                <div
                  key={skill.id}
                  className={`skill-carousel-card ${isCenter ? 'card-center-active' : ''} ${!isVisible ? 'card-hidden' : ''}`}
                  style={{
                    transform: `translate3d(${translateX}px, 0, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                    opacity: isVisible ? opacity : 0,
                    zIndex: zIndex,
                    pointerEvents: isVisible ? 'auto' : 'none'
                  }}
                  onClick={() => {
                    if (!isCenter) {
                      setActiveIndex(index);
                    }
                  }}
                >
                  <div className="card-glass-surface">
                    {/* Glowing Accent Corner */}
                    <div className="card-accent-glow" style={{ background: skill.badgeColor }} />

                    {/* Card Top Meta */}
                    <div className="card-top-row">
                      <span className="card-category-tag">{skill.category}</span>
                      <div className="card-rating-chip">
                        <Star size={12} className="star-icon" />
                        <span>{skill.rating}</span>
                      </div>
                    </div>

                    {/* Skill Icon & Title */}
                    <div className="card-skill-identity">
                      <span className="card-skill-emoji">{skill.icon}</span>
                      <div>
                        <h3 className="card-skill-name">{skill.name}</h3>
                        <span className="card-level-tag">{skill.level}</span>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="card-description">{skill.description}</p>

                    {/* Topics Pill List */}
                    <div className="card-topics-list">
                      {skill.topics.slice(0, 3).map((topic, tIdx) => (
                        <span key={tIdx} className="topic-pill">{topic}</span>
                      ))}
                    </div>

                    {/* Learners & Action Footer */}
                    <div className="card-footer-row">
                      <div className="card-learners-count">
                        <Users size={14} className="learners-icon" />
                        <span>{skill.learners} Learners</span>
                      </div>

                      <button
                        type="button"
                        className="card-explore-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectSkill(skill.id);
                        }}
                        aria-label={`Explore ${skill.name}`}
                      >
                        <span>Explore</span>
                        <ArrowUpRight size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Carousel Controls */}
        <div className="carousel-nav-controls">
          <button 
            type="button" 
            className="carousel-arrow-btn arrow-prev" 
            onClick={prevSlide}
            aria-label="Previous skill"
          >
            <ChevronLeft size={20} />
          </button>

          {/* Dots Indicator */}
          <div className="carousel-dots-list">
            {POPULAR_SKILLS.map((skill, idx) => (
              <button
                key={skill.id}
                type="button"
                className={`carousel-dot ${idx === activeIndex ? 'active' : ''}`}
                onClick={() => setActiveIndex(idx)}
                aria-label={`Go to skill ${skill.name}`}
              />
            ))}
          </div>

          <button 
            type="button" 
            className="carousel-arrow-btn arrow-next" 
            onClick={nextSlide}
            aria-label="Next skill"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
