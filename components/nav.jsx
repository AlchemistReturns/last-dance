import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const navItems = [
  { to: '/',           label: 'Home',       icon: '🏠' },
  { to: '/props',      label: 'Props',      icon: '📦' },
  { to: '/routing',    label: 'Routing',    icon: '🔀' },
  { to: '/hooks',      label: 'Hooks',      icon: '🪝' },
  { to: '/lists',      label: 'Lists',      icon: '📋' },
  { to: '/form',       label: 'Forms',      icon: '📝' },
  { to: '/media',      label: 'Media',      icon: '🖼️' },
  { to: '/middleware', label: 'Middleware',  icon: '⚙️' },
  { to: '/questions',  label: 'Questions',  icon: '🎯', divider: true },
  { to: '/lastminute', label: 'Last Minute', icon: '🚀' },
];

function Nav() {
  const { pathname } = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div className="mobile-header">
        <Link to="/" className="sidebar-brand" onClick={() => setIsOpen(false)}>
          <div className="sidebar-brand-icon">⚡</div>
          <div className="sidebar-brand-text">WebPrep</div>
        </Link>
        <button className="hamburger" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle Menu">
          {isOpen ? '✕' : '☰'}
        </button>
      </div>

      {isOpen && (
        <div className="sidebar-overlay" onClick={() => setIsOpen(false)} />
      )}

      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <Link to="/" className="sidebar-brand" onClick={() => setIsOpen(false)}>
          <div className="sidebar-brand-icon">⚡</div>
          <div>
            <div className="sidebar-brand-text">WebPrep</div>
            <div className="sidebar-brand-sub">Exam Review</div>
          </div>
        </Link>

        <span className="sidebar-section-label">Topics</span>

        <nav className="nav-links">
          {navItems.map(({ to, label, icon, divider }) => (
            <div key={to}>
              {divider && (
                <div style={{
                  height: 1,
                  background: 'var(--border)',
                  margin: '8px 0',
                }} />
              )}
              <Link
                to={to}
                onClick={() => setIsOpen(false)}
                className={`nav-link${pathname === to ? ' active' : ''}`}
              >
                <span className="nav-link-icon">{icon}</span>
                {label}
              </Link>
            </div>
          ))}
        </nav>

        <div className="sidebar-footer">
          React + Express · Exam Prep
        </div>
      </aside>
    </>
  );
}

export default Nav;
