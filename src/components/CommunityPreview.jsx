import React, { useState } from 'react';
import { ArrowRight, MessageSquare, Radio, Users, Sparkles, CheckCircle2, Heart } from 'lucide-react';
import { COMMUNITY_EVENTS } from '../data/skills';
import './CommunityPreview.css';

export default function CommunityPreview({ onOpenCommunity }) {
  const [filterTab, setFilterTab] = useState('all');

  const filteredEvents = filterTab === 'all' 
    ? COMMUNITY_EVENTS 
    : filterTab === 'sessions'
    ? COMMUNITY_EVENTS.filter(e => e.category.includes('Session') || e.category.includes('Pairing'))
    : COMMUNITY_EVENTS.filter(e => e.category.includes('Guild') || e.category.includes('Milestone'));

  return (
    <section className="community-section" id="community" aria-label="SkillSwap Community Feed">
      <div className="community-container">
        {/* Header */}
        <div className="community-header">
          <div className="badge-futuristic">
            <span className="badge-pulse-dot" />
            <span>REAL-TIME PULSE</span>
          </div>
          <h2 className="community-title">
            Learn Together. <span className="text-gradient-cyan">Grow Together.</span>
          </h2>
          <p className="community-subtitle">
            See the live rhythm of knowledge sharing happening across time zones right now.
          </p>

          {/* Filter Pills */}
          <div className="community-filter-tabs">
            <button 
              type="button" 
              className={`filter-pill ${filterTab === 'all' ? 'active' : ''}`}
              onClick={() => setFilterTab('all')}
            >
              All Activity
            </button>
            <button 
              type="button" 
              className={`filter-pill ${filterTab === 'sessions' ? 'active' : ''}`}
              onClick={() => setFilterTab('sessions')}
            >
              Live Swaps
            </button>
            <button 
              type="button" 
              className={`filter-pill ${filterTab === 'guilds' ? 'active' : ''}`}
              onClick={() => setFilterTab('guilds')}
            >
              Guilds & Milestones
            </button>
          </div>
        </div>

        {/* Live Feed Cards Grid */}
        <div className="community-cards-grid">
          {filteredEvents.map((event, idx) => (
            <div 
              key={event.id} 
              className="community-event-card glass-panel"
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              <div className="event-card-header">
                <div className="event-avatar-group">
                  <img 
                    src={event.avatar} 
                    alt="Community peer" 
                    className="event-avatar"
                  />
                  <div className="event-live-indicator" />
                </div>
                <div className="event-meta">
                  <span className="event-category-badge">{event.category}</span>
                  <span className="event-timestamp">{event.time}</span>
                </div>
              </div>

              <p className="event-text">{event.text}</p>

              <div className="event-card-footer">
                <div className="event-tag-box">
                  <Sparkles size={12} className="tag-sparkle" />
                  <span>{event.tag}</span>
                </div>
                <button type="button" className="event-cheer-btn" aria-label="Cheer swap event">
                  <Heart size={14} />
                  <span>Cheer</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Footer CTA */}
        <div className="community-cta-box">
          <button 
            type="button" 
            className="btn-secondary-glass community-explore-btn"
            onClick={onOpenCommunity}
          >
            <span>Explore Community</span>
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
