import React, { useState, useEffect } from 'react';
import { Sparkles, Compass, Menu, X, ArrowUpRight, Search, Zap } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import './Navbar.css';

export default function Navbar({ onOpenAuth, onOpenSearch, onOpenMatchFinder, theme, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className={`navbar-wrapper ${scrolled ? 'scrolled' : ''}`}>
      <nav className="navbar-container" aria-label="Main Navigation">
        {/* Brand Logo */}
        <a href="#hero" className="navbar-brand" onClick={(e) => { e.preventDefault(); scrollToSection('hero'); }}>
          <div className="brand-icon-wrapper">
            <span className="brand-icon-gem">
              <Zap className="brand-svg-icon" size={20} />
            </span>
            <div className="brand-glow-halo" />
          </div>
          <div className="brand-text-group">
            <span className="brand-title">
              SKILL<span className="brand-highlight">SWAP</span>
            </span>
            <span className="brand-tagline">PEER HUB</span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <div className="nav-links-desktop">
          <button 
            type="button" 
            className="nav-link" 
            onClick={() => scrollToSection('hero')}
          >
            Home
          </button>
          <button 
            type="button" 
            className="nav-link" 
            onClick={() => scrollToSection('skills-carousel')}
          >
            Explore Skills
          </button>
          <button 
            type="button" 
            className="nav-link" 
            onClick={() => scrollToSection('how-it-works')}
          >
            How It Works
          </button>
          <button 
            type="button" 
            className="nav-link" 
            onClick={() => scrollToSection('smart-match')}
          >
            Smart Match
          </button>
          <button 
            type="button" 
            className="nav-link" 
            onClick={() => scrollToSection('community')}
          >
            Community
          </button>
        </div>

        {/* Right Action Items */}
        <div className="nav-actions-desktop">
          <button 
            type="button"
            className="search-trigger-btn"
            onClick={onOpenSearch}
            title="Search skills (Ctrl + K)"
            aria-label="Search skills"
          >
            <Search size={16} />
            <span className="search-text">Search...</span>
            <kbd className="search-kbd">⌘K</kbd>
          </button>

          <ThemeToggle theme={theme} onToggle={onToggleTheme} />

          <button 
            type="button" 
            className="nav-btn-login"
            onClick={() => onOpenAuth('login')}
          >
            Login
          </button>

          <button 
            type="button" 
            className="btn-primary-glow nav-btn-cta"
            onClick={() => onOpenAuth('register')}
          >
            <span>Get Started</span>
            <Sparkles size={16} className="btn-icon-sparkle" />
          </button>
        </div>

        {/* Mobile Controls (Theme Toggle + Hamburger Button) */}
        <div className="mobile-header-controls">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} className="mobile-header-toggle" />
          <button
            type="button"
            className="mobile-toggle-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      <div className={`mobile-menu-drawer ${mobileMenuOpen ? 'open' : ''}`}>
        <div className="mobile-drawer-content">
          <div className="mobile-nav-links">
            <button 
              type="button" 
              className="mobile-nav-link"
              onClick={() => scrollToSection('hero')}
            >
              Home
            </button>
            <button 
              type="button" 
              className="mobile-nav-link"
              onClick={() => scrollToSection('skills-carousel')}
            >
              Explore Skills
            </button>
            <button 
              type="button" 
              className="mobile-nav-link"
              onClick={() => scrollToSection('how-it-works')}
            >
              How It Works
            </button>
            <button 
              type="button" 
              className="mobile-nav-link"
              onClick={() => scrollToSection('smart-match')}
            >
              Smart Match
            </button>
            <button 
              type="button" 
              className="mobile-nav-link"
              onClick={() => scrollToSection('community')}
            >
              Community
            </button>
          </div>

          <div className="mobile-drawer-actions">
            <div className="mobile-theme-row">
              <span className="mobile-theme-label">Theme Mode</span>
              <ThemeToggle theme={theme} onToggle={onToggleTheme} />
            </div>

            <button 
              type="button"
              className="mobile-search-btn"
              onClick={() => { setMobileMenuOpen(false); onOpenSearch(); }}
            >
              <Search size={18} />
              <span>Search Skills</span>
            </button>
            <button 
              type="button" 
              className="btn-secondary-glass full-width"
              onClick={() => { setMobileMenuOpen(false); onOpenAuth('login'); }}
            >
              Login
            </button>
            <button 
              type="button" 
              className="btn-primary-glow full-width"
              onClick={() => { setMobileMenuOpen(false); onOpenAuth('register'); }}
            >
              Get Started
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
