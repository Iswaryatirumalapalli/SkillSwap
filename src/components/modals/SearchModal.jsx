import React, { useState, useEffect, useRef } from 'react';
import { Search, X, Star, Users, ArrowUpRight, Sparkles } from 'lucide-react';
import { POPULAR_SKILLS } from '../../data/skills';

export default function SearchModal({ isOpen, onClose, onSelectSkill }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        if (inputRef.current) inputRef.current.focus();
      }, 50);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const filteredSkills = POPULAR_SKILLS.filter((s) => {
    const q = query.toLowerCase();
    return (
      s.name.toLowerCase().includes(q) ||
      s.category.toLowerCase().includes(q) ||
      s.description.toLowerCase().includes(q) ||
      s.topics.some((t) => t.toLowerCase().includes(q))
    );
  });

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-container search-modal glass-panel-glow" onClick={(e) => e.stopPropagation()}>
        <div className="search-input-header">
          <Search size={20} className="search-lead-icon" />
          <input
            ref={inputRef}
            type="text"
            className="search-field-large"
            placeholder="Search skills, domains, frameworks (e.g. Python, UI/UX, AI, React)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {query && (
            <button type="button" className="search-clear-btn" onClick={() => setQuery('')}>
              <X size={16} />
            </button>
          )}
          <button type="button" className="modal-close-icon-btn" onClick={onClose} aria-label="Close search">
            <kbd className="esc-kbd">ESC</kbd>
          </button>
        </div>

        {/* Search Results */}
        <div className="search-results-list">
          {filteredSkills.length === 0 ? (
            <div className="no-results-box">
              <p>No skills matching "{query}"</p>
              <span>Try searching for Python, React, UI/UX, or Figma</span>
            </div>
          ) : (
            filteredSkills.map((skill) => (
              <div
                key={skill.id}
                className="search-result-item"
                onClick={() => {
                  onSelectSkill(skill.id);
                  onClose();
                }}
              >
                <div className="result-left">
                  <span className="result-emoji">{skill.icon}</span>
                  <div>
                    <div className="result-title-row">
                      <strong className="result-name">{skill.name}</strong>
                      <span className="result-category">{skill.category}</span>
                    </div>
                    <p className="result-desc">{skill.description}</p>
                  </div>
                </div>

                <div className="result-right">
                  <span className="result-learners">{skill.learners} learners</span>
                  <div className="result-action-pill">
                    <span>Inspect</span>
                    <ArrowUpRight size={14} />
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
