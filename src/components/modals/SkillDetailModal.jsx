import React, { useState } from 'react';
import { X, Star, Users, ArrowRightLeft, CheckCircle2, Sparkles, Send } from 'lucide-react';
import { POPULAR_SKILLS } from '../../data/skills';

export default function SkillDetailModal({ skillId, onClose, onOpenMatchWithSkill }) {
  const [swapRequested, setSwapRequested] = useState(false);

  if (!skillId) return null;

  const skill = POPULAR_SKILLS.find((s) => s.id === skillId) || POPULAR_SKILLS[0];

  const handleRequestSwap = () => {
    setSwapRequested(true);
    setTimeout(() => {
      setSwapRequested(false);
      onClose();
    }, 1500);
  };

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-container skill-detail-modal glass-panel-glow" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          <X size={20} />
        </button>

        {/* Modal Top Hero */}
        <div className="skill-modal-header">
          <div className="skill-modal-icon-wrap">
            <span className="skill-modal-emoji">{skill.icon}</span>
          </div>

          <div className="skill-modal-title-meta">
            <div className="skill-modal-badges">
              <span className="badge-futuristic">{skill.category}</span>
              <span className="skill-level-pill">{skill.level}</span>
            </div>
            <h2 className="skill-modal-name">{skill.name}</h2>
            <div className="skill-modal-stats-row">
              <div className="stat-chip">
                <Star size={13} className="star-icon" />
                <span>{skill.rating} Satisfaction</span>
              </div>
              <div className="stat-chip">
                <Users size={13} className="users-icon" />
                <span>{skill.learners} Active Learners</span>
              </div>
              <div className="stat-chip">
                <ArrowRightLeft size={13} className="swap-icon" />
                <span>{skill.exchangesActive} Live Sessions</span>
              </div>
            </div>
          </div>
        </div>

        {/* Content Body */}
        <div className="skill-modal-body">
          <div className="skill-modal-section">
            <h4 className="modal-section-title">Domain Overview</h4>
            <p className="modal-desc-text">{skill.description}</p>
          </div>

          <div className="skill-modal-section">
            <h4 className="modal-section-title">Core Syllabi & Peer Milestones</h4>
            <div className="skill-topics-grid">
              {skill.topics.map((t, idx) => (
                <div key={idx} className="topic-item">
                  <CheckCircle2 size={15} className="topic-check" />
                  <span>{t}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="skill-modal-section">
            <h4 className="modal-section-title">Top Peer Exchanges</h4>
            <div className="exchange-affinity-card">
              <Sparkles size={16} className="affinity-sparkle" />
              <div>
                <strong>High Demand Trade:</strong> Most frequently swapped for{' '}
                <span className="text-cyan-highlight">{skill.popularExchangeWith}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="skill-modal-footer">
          {swapRequested ? (
            <div className="request-confirmed-banner">
              <CheckCircle2 size={18} />
              <span>Swap request broadcasted to active {skill.name} peers!</span>
            </div>
          ) : (
            <div className="skill-modal-actions">
              <button 
                type="button" 
                className="btn-primary-glow"
                onClick={handleRequestSwap}
              >
                <Send size={16} />
                <span>Request {skill.name} Peer Session</span>
              </button>
              <button 
                type="button" 
                className="btn-secondary-glass"
                onClick={() => {
                  onClose();
                  onOpenMatchWithSkill && onOpenMatchWithSkill(skill.name);
                }}
              >
                <span>Find Matches for {skill.name}</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
