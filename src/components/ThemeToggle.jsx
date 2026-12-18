import React from 'react';
import { Sun, Moon } from 'lucide-react';
import './ThemeToggle.css';

export default function ThemeToggle({ theme, onToggle, className = '' }) {
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      className={`theme-toggle-control ${isDark ? 'is-dark' : 'is-light'} ${className}`}
      onClick={onToggle}
      role="switch"
      aria-checked={isDark}
      aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
    >
      <div className="theme-toggle-track">
        {/* Glow halo behind toggle */}
        <span className="theme-toggle-halo" />

        {/* Sliding & rotating icon thumb */}
        <div className="theme-toggle-thumb">
          {isDark ? (
            <Moon size={14} className="theme-toggle-icon moon-icon" />
          ) : (
            <Sun size={14} className="theme-toggle-icon sun-icon" />
          )}
        </div>

        {/* Subtle background icons in track */}
        <span className="track-icon-sun" aria-hidden="true">
          <Sun size={11} />
        </span>
        <span className="track-icon-moon" aria-hidden="true">
          <Moon size={11} />
        </span>
      </div>
    </button>
  );
}
