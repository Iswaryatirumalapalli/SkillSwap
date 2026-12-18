import React, { useState } from 'react';
import { X, Sparkles, Check, ArrowRight, UserCheck, Zap, Star } from 'lucide-react';
import { POPULAR_SKILLS, MOCK_SWAP_PAIRS } from '../../data/skills';

export default function MatchFinderModal({ isOpen, onClose }) {
  const [selectedTeach, setSelectedTeach] = useState('Python');
  const [selectedLearn, setSelectedLearn] = useState('UI/UX Design');
  const [activeTab, setActiveTab] = useState('wizard'); // 'wizard' | 'peers'
  const [requestSent, setRequestSent] = useState(null);

  if (!isOpen) return null;

  // Real-time calculated compatibility heuristic
  const calculateScore = () => {
    if (selectedTeach === selectedLearn) return 60;
    const combined = selectedTeach + selectedLearn;
    let hash = 0;
    for (let i = 0; i < combined.length; i++) {
      hash = (hash << 5) - hash + combined.charCodeAt(i);
      hash |= 0;
    }
    return 91 + (Math.abs(hash) % 8); // 91% to 98%
  };

  const currentScore = calculateScore();

  const handleSendRequest = (peerId) => {
    setRequestSent(peerId);
    setTimeout(() => {
      setRequestSent(null);
    }, 2000);
  };

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-container match-finder-modal glass-panel-glow" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          <X size={20} />
        </button>

        <div className="match-finder-header">
          <div className="badge-futuristic">
            <span className="badge-pulse-dot" />
            <span>NEURAL PEER MATCHER</span>
          </div>
          <h2 className="match-finder-title">Find Your Perfect Peer Match</h2>
          <p className="match-finder-desc">
            Pair your teaching expertise with learning goals to calculate instantaneous match affinity.
          </p>
        </div>

        {/* Dynamic Skill Matcher Selectors */}
        <div className="finder-selectors-grid">
          {/* Selector 1: What I Teach */}
          <div className="finder-col">
            <label className="finder-label">
              <span className="finder-label-badge teach">TEACH</span>
              <span>I can share knowledge in:</span>
            </label>
            <div className="finder-skills-options">
              {POPULAR_SKILLS.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  className={`finder-skill-pill ${selectedTeach === s.name ? 'active-teach' : ''}`}
                  onClick={() => setSelectedTeach(s.name)}
                >
                  <span>{s.icon}</span>
                  <span>{s.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Central Compatibility Affinity */}
          <div className="finder-center-result">
            <div className="finder-affinity-ring">
              <span className="ring-percent">{currentScore}%</span>
              <span className="ring-sub">AFFINITY</span>
            </div>
            <div className="finder-exchange-arrows">
              <span>{selectedTeach}</span>
              <ArrowRight size={16} className="arrows-icon" />
              <span>{selectedLearn}</span>
            </div>
          </div>

          {/* Selector 2: What I Want to Learn */}
          <div className="finder-col">
            <label className="finder-label">
              <span className="finder-label-badge learn">LEARN</span>
              <span>I want to learn:</span>
            </label>
            <div className="finder-skills-options">
              {POPULAR_SKILLS.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  className={`finder-skill-pill ${selectedLearn === s.name ? 'active-learn' : ''}`}
                  onClick={() => setSelectedLearn(s.name)}
                >
                  <span>{s.icon}</span>
                  <span>{s.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Live Suggested Peers */}
        <div className="finder-suggested-peers">
          <h4 className="peers-section-title">
            <UserCheck size={16} className="text-cyan-highlight" />
            <span>Top Available Peer Matches Right Now</span>
          </h4>

          <div className="peers-cards-list">
            {MOCK_SWAP_PAIRS.map((peer) => (
              <div key={peer.id} className="peer-card-mini glass-panel">
                <img src={peer.avatar} alt={peer.user} className="peer-mini-avatar" />
                <div className="peer-mini-info">
                  <div className="peer-name-row">
                    <strong>{peer.user}</strong>
                    <span className="peer-timezone">{peer.timezone}</span>
                  </div>
                  <div className="peer-skills-exchange-tag">
                    <span className="teach-snippet">Teaches: {peer.teaches}</span>
                    <span className="divider">•</span>
                    <span className="learn-snippet">Wants: {peer.wants}</span>
                  </div>
                </div>

                <div className="peer-action-col">
                  <div className="peer-score-chip">
                    <Zap size={12} />
                    <span>{peer.matchScore}%</span>
                  </div>
                  <button 
                    type="button" 
                    className={`btn-connect-peer ${requestSent === peer.id ? 'sent' : ''}`}
                    onClick={() => handleSendRequest(peer.id)}
                  >
                    {requestSent === peer.id ? (
                      <>
                        <Check size={13} />
                        <span>Connected</span>
                      </>
                    ) : (
                      <span>Propose Swap</span>
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
