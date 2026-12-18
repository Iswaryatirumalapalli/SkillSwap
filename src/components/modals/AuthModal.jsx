import React, { useState } from 'react';
import { X, Sparkles, Check, Lock, Mail, User, BookOpen, GraduationCap } from 'lucide-react';

export default function AuthModal({ isOpen, initialMode = 'login', onClose, onLoginSuccess }) {
  const [mode, setMode] = useState(initialMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [teachSkill, setTeachSkill] = useState('Python');
  const [learnSkill, setLearnSkill] = useState('UI/UX Design');
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      onLoginSuccess && onLoginSuccess({ name: name || 'Explorer', email });
      onClose();
    }, 1200);
  };

  const handleQuickDemo = () => {
    setEmail('demo.peer@skillswap.network');
    setPassword('neural-peer-2026');
    setName('Demo Innovator');
  };

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-container glass-panel-glow" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          <X size={20} />
        </button>

        {/* Modal Header Tabs */}
        <div className="auth-tab-group">
          <button 
            type="button" 
            className={`auth-tab-btn ${mode === 'login' ? 'active' : ''}`}
            onClick={() => setMode('login')}
          >
            Login
          </button>
          <button 
            type="button" 
            className={`auth-tab-btn ${mode === 'register' ? 'active' : ''}`}
            onClick={() => setMode('register')}
          >
            Create Peer Account
          </button>
        </div>

        {isSuccess ? (
          <div className="auth-success-state">
            <div className="success-circle">
              <Check size={32} />
            </div>
            <h3>Authentication Verified!</h3>
            <p>Welcome to SkillSwap peer network. Synchronizing your skill matrix...</p>
          </div>
        ) : (
          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="auth-heading-box">
              <h3 className="auth-title">
                {mode === 'login' ? 'Welcome Back, Peer' : 'Join the Peer Learning Exchange'}
              </h3>
              <p className="auth-desc">
                {mode === 'login' 
                  ? 'Access your active skill exchanges and mentor sessions.' 
                  : 'Start trading your knowledge with motivated learners worldwide.'}
              </p>
            </div>

            {mode === 'register' && (
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <div className="input-wrap">
                  <User size={16} className="input-icon" />
                  <input 
                    type="text" 
                    className="modal-input" 
                    placeholder="e.g. Alex Rivera" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
              </div>
            )}

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <div className="input-wrap">
                <Mail size={16} className="input-icon" />
                <input 
                  type="email" 
                  className="modal-input" 
                  placeholder="peer@example.com" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <div className="input-wrap">
                <Lock size={16} className="input-icon" />
                <input 
                  type="password" 
                  className="modal-input" 
                  placeholder="••••••••••••" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            {mode === 'register' && (
              <div className="register-skills-row">
                <div className="form-group half">
                  <label className="form-label">Can Teach</label>
                  <div className="input-wrap">
                    <GraduationCap size={16} className="input-icon" />
                    <input 
                      type="text" 
                      className="modal-input" 
                      value={teachSkill}
                      onChange={(e) => setTeachSkill(e.target.value)}
                    />
                  </div>
                </div>
                <div className="form-group half">
                  <label className="form-label">Wants to Learn</label>
                  <div className="input-wrap">
                    <BookOpen size={16} className="input-icon" />
                    <input 
                      type="text" 
                      className="modal-input" 
                      value={learnSkill}
                      onChange={(e) => setLearnSkill(e.target.value)}
                    />
                  </div>
                </div>
              </div>
            )}

            <div className="auth-actions-group">
              <button type="submit" className="btn-primary-glow full-width">
                <span>{mode === 'login' ? 'Sign In to Hub' : 'Create Free Account'}</span>
                <Sparkles size={16} />
              </button>

              <button 
                type="button" 
                className="btn-demo-quickfill"
                onClick={handleQuickDemo}
              >
                Auto-fill Demo Credentials
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
