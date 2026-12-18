import React, { useState, useEffect } from 'react';
import AtmosphericBackground from '../components/AtmosphericBackground';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Stats from '../components/Stats';
import HowItWorks from '../components/HowItWorks';
import SkillCarousel from '../components/SkillCarousel';
import SkillMatch from '../components/SkillMatch';
import CommunityPreview from '../components/CommunityPreview';
import FinalCTA from '../components/FinalCTA';
import Footer from '../components/Footer';

// Modals
import AuthModal from '../components/modals/AuthModal';
import SkillDetailModal from '../components/modals/SkillDetailModal';
import MatchFinderModal from '../components/modals/MatchFinderModal';
import SearchModal from '../components/modals/SearchModal';
import '../components/modals/Modals.css';

// Helper to get initial theme with localStorage and system fallback
const getInitialTheme = () => {
  if (typeof window !== 'undefined') {
    const saved = localStorage.getItem('skillswap-theme');
    if (saved === 'light' || saved === 'dark') return saved;
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
      return 'light';
    }
  }
  return 'dark';
};

export default function Home() {
  const [theme, setTheme] = useState(getInitialTheme);

  // Sync theme with document attributes & localStorage
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.body.setAttribute('data-theme', theme);
    document.documentElement.style.colorScheme = theme;
    try {
      localStorage.setItem('skillswap-theme', theme);
    } catch (e) {
      // storage unavailable safeguard
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  // Modal states
  const [authModal, setAuthModal] = useState({ open: false, mode: 'login' });
  const [selectedSkillId, setSelectedSkillId] = useState(null);
  const [matchFinderOpen, setMatchFinderOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  // Keyboard shortcut Ctrl+K / Cmd+K for search
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  const handleOpenAuth = (mode = 'login') => {
    setAuthModal({ open: true, mode });
  };

  const handleCloseAuth = () => {
    setAuthModal({ open: false, mode: 'login' });
  };

  const handleLoginSuccess = (user) => {
    showToast(`Welcome back, ${user.name}! Your peer matrix is active.`);
  };

  const handleExploreSkills = () => {
    const el = document.getElementById('skills-carousel');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleFindMatch = () => {
    setMatchFinderOpen(true);
  };

  const handleSelectSkill = (skillId) => {
    setSelectedSkillId(skillId);
  };

  const handleOpenCommunity = () => {
    showToast('Connecting to global peer Discord & GitHub study guilds...');
  };

  return (
    <div className="home-wrapper">
      {/* 3D Atmospheric Depth & Particle Canvas */}
      <AtmosphericBackground theme={theme} />

      {/* Floating Glass Navbar */}
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenAuth={handleOpenAuth}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenMatchFinder={() => setMatchFinderOpen(true)}
      />

      {/* Main Page Content */}
      <main id="main-content">
        {/* 1. Hero Section with 3D Skill Universe */}
        <Hero
          onExploreSkills={handleExploreSkills}
          onFindMatch={handleFindMatch}
          onSelectSkill={handleSelectSkill}
        />

        {/* 2. Trust & Statistics Section */}
        <Stats />

        {/* 3. How SkillSwap Works (3D Tilt Cards) */}
        <HowItWorks />

        {/* 4. Popular Skills 3D Panoramic Circular Carousel */}
        <SkillCarousel onSelectSkill={handleSelectSkill} />

        {/* 5. Smart Skill Match (Riya Sharma & Iswarya Neural Algorithm) */}
        <SkillMatch onFindMatch={handleFindMatch} />

        {/* 6. Community Real-time Activity Preview */}
        <CommunityPreview onOpenCommunity={handleOpenCommunity} />

        {/* 7. Final Atmospheric CTA */}
        <FinalCTA onStartSwapping={() => handleOpenAuth('register')} />
      </main>

      {/* Footer */}
      <Footer onOpenSearch={() => setSearchOpen(true)} />

      {/* Global Interactive Modals */}
      <AuthModal
        isOpen={authModal.open}
        initialMode={authModal.mode}
        onClose={handleCloseAuth}
        onLoginSuccess={handleLoginSuccess}
      />

      <SkillDetailModal
        skillId={selectedSkillId}
        onClose={() => setSelectedSkillId(null)}
        onOpenMatchWithSkill={(skillName) => {
          setSelectedSkillId(null);
          setMatchFinderOpen(true);
        }}
      />

      <MatchFinderModal
        isOpen={matchFinderOpen}
        onClose={() => setMatchFinderOpen(false)}
      />

      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectSkill={(skillId) => setSelectedSkillId(skillId)}
      />

      {/* Toast Notification */}
      {toastMessage && (
        <div className="global-toast-notification glass-panel-glow" role="status">
          <span className="toast-dot" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
