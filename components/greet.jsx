import { Link } from 'react-router-dom';

const topics = [
  {
    to: '/props',
    icon: '📦',
    title: 'React Props',
    desc: 'Pass data between components with read-only props.',
  },
  {
    to: '/routing',
    icon: '🔀',
    title: 'React Routing',
    desc: 'Client-side navigation with React Router v6.',
  },
  {
    to: '/hooks',
    icon: '🪝',
    title: 'React Hooks',
    desc: 'useState, useEffect, useContext, useRef, useCallback, useMemo.',
  },
  {
    to: '/form',
    icon: '📝',
    title: 'Form Handling',
    desc: 'Controlled inputs, validation, loading states, and multi-submit.',
  },
  {
    to: '/media',
    icon: '🖼️',
    title: 'Media Handling',
    desc: 'File uploads with FormData, preview, and binary data.',
  },
  {
    to: '/middleware',
    icon: '⚙️',
    title: 'Express Middleware',
    desc: 'req/res/next pipeline, route guards, error handlers, multer.',
  },
];

function Greet() {
  return (
    <div className="hero">
      <div className="hero-badge">
        <span>⚡</span>
        Exam Review — 2026
      </div>

      <h1 className="hero-title">
        Master Web Dev<br />Before Your Exam
      </h1>

      <p className="hero-sub">
        Clean, focused notes with live interactive examples covering
        React and Express fundamentals. No fluff, just what matters.
      </p>

      <div className="topic-grid">
        {topics.map(({ to, icon, title, desc }) => (
          <Link key={to} to={to} className="topic-card">
            <span className="topic-card-icon">{icon}</span>
            <div className="topic-card-title">{title}</div>
            <div className="topic-card-desc">{desc}</div>
          </Link>
        ))}
      </div>

      <div className="hero-stats">
        <div className="hero-stat">
          <div className="hero-stat-num">6</div>
          <div className="hero-stat-label">Topics</div>
        </div>
        <div className="hero-stat">
          <div className="hero-stat-num">30+</div>
          <div className="hero-stat-label">Concepts</div>
        </div>
        <div className="hero-stat">
          <div className="hero-stat-num">15+</div>
          <div className="hero-stat-label">Live Examples</div>
        </div>
      </div>
    </div>
  );
}

export default Greet;