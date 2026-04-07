/* Shared UI components for all article pages */

/**
 * CodeBlock — renders a styled code snippet with macOS-style header
 * @param {string} label - optional filename/language label
 * @param {string} children - the code string
 */
export function CodeBlock({ children, label = "jsx" }) {
  return (
    <div className="code-block">
      <div className="code-block-header">
        <div className="code-block-dots">
          <span className="code-dot code-dot-red" />
          <span className="code-dot code-dot-yellow" />
          <span className="code-dot code-dot-green" />
        </div>
        <span className="code-block-label">{label}</span>
      </div>
      <pre>
        <code>{children}</code>
      </pre>
    </div>
  );
}

/**
 * Preview — a "Live Preview" container for interactive demos
 */
export function Preview({ children, label = "Live Preview" }) {
  return (
    <div className="preview-box">
      <div className="preview-box-header">{label}</div>
      <div className="preview-box-body">{children}</div>
    </div>
  );
}

/**
 * InfoBox — an accent-colored note box
 */
export function InfoBox({ children }) {
  return <div className="info-box">{children}</div>;
}

/**
 * WarnBox — a warning/caution note box
 */
export function WarnBox({ children }) {
  return <div className="warn-box">{children}</div>;
}

/**
 * SectionHeader — numbered section heading
 */
export function SectionHeader({ num, children }) {
  return (
    <div className="section-header">
      {num && <span className="section-number">{num}</span>}
      <h2>{children}</h2>
    </div>
  );
}

/**
 * PageHeader — top of each article
 */
export function PageHeader({ badge, title, lead, icon }) {
  return (
    <div className="page-header">
      {badge && (
        <div className="page-badge">
          {icon && <span>{icon}</span>}
          {badge}
        </div>
      )}
      <h1 className="page-title">{title}</h1>
      <p className="page-lead">{lead}</p>
    </div>
  );
}

/**
 * Summary — a styled summary box
 */
export function Summary({ items }) {
  return (
    <div className="summary-section section">
      <h2>Quick Summary</h2>
      <ul>
        {items.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
