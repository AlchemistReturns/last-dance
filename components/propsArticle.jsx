import { useState } from "react";
import { CodeBlock, Preview, InfoBox, PageHeader, Summary } from "./shared";

export default function ReactPropsArticle() {
  const handleClick = () => alert("Button clicked! Props can carry functions too.");

  return (
    <div className="article">
      <PageHeader
        badge="React"
        icon="📦"
        title="React Props"
        lead="Props (short for properties) are read-only inputs passed from a parent component to a child. They make components reusable and composable."
      />

      {/* Section 1 — Basic Props */}
      <section className="section">
        <div className="section-header">
          <span className="section-number">1</span>
          <h2>Basic Props</h2>
        </div>
        <p>
          Props are passed like HTML attributes and accessed via the <code>props</code> object
          inside the function. The parent controls what data the child receives.
        </p>

        <CodeBlock label="jsx">
{`function Greeting(props) {
  return <h3>Hello, {props.name}!</h3>;
}

// Usage — parent passes data as attributes
<Greeting name="Abrar" />
<Greeting name="Alex" />`}
        </CodeBlock>

        <Preview>
          <Greeting name="Abrar" />
          <Greeting name="Alex" />
        </Preview>
      </section>

      {/* Section 2 — Destructuring */}
      <section className="section">
        <div className="section-header">
          <span className="section-number">2</span>
          <h2>Destructuring Props</h2>
        </div>
        <p>
          Instead of <code>props.name</code>, you can destructure props directly in the
          function signature for cleaner code. This is the preferred modern pattern.
        </p>

        <CodeBlock label="jsx">
{`function UserCard({ name, age, role }) {
  return (
    <div>
      <h4>{name}</h4>
      <p>Age: {age}</p>
      <p>Role: {role}</p>
    </div>
  );
}

// Usage
<UserCard name="Abrar" age={22} role="Student" />
<UserCard name="Sara"  age={25} role="Developer" />`}
        </CodeBlock>

        <Preview>
          <UserCard name="Abrar" age={22} role="Student" />
          <UserCard name="Sara"  age={25} role="Developer" />
        </Preview>
      </section>

      {/* Section 3 — Default Props */}
      <section className="section">
        <div className="section-header">
          <span className="section-number">3</span>
          <h2>Default Prop Values</h2>
        </div>
        <p>
          You can set fallback values using JavaScript default parameter syntax. If a prop
          is not provided by the parent, the default value is used instead.
        </p>

        <CodeBlock label="jsx">
{`function Badge({ label = "Guest", color = "gray" }) {
  return <span style={{ background: color }}>{label}</span>;
}

// No props passed — uses defaults
<Badge />

// Override one or both
<Badge label="Admin" color="#6366f1" />`}
        </CodeBlock>

        <Preview>
          <BadgeDemo />
        </Preview>

        <InfoBox>
          <strong>Note:</strong> Default parameters are purely JavaScript — no special React API needed.
          They're evaluated when the prop is <code>undefined</code>, but NOT when it's <code>null</code>.
        </InfoBox>
      </section>

      {/* Section 4 — Functions as Props */}
      <section className="section">
        <div className="section-header">
          <span className="section-number">4</span>
          <h2>Functions as Props</h2>
        </div>
        <p>
          Props can be functions. This is the main way a child component can trigger
          behavior in its parent — often called a <em>callback prop</em>. The parent
          defines the logic; the child just calls it.
        </p>

        <CodeBlock label="jsx">
{`function Button({ label, onClick }) {
  return <button onClick={onClick}>{label}</button>;
}

// Parent defines handler, passes it down
function App() {
  const handleClick = () => alert("Clicked!");
  return <Button label="Click Me" onClick={handleClick} />;
}`}
        </CodeBlock>

        <Preview>
          <ButtonDemo label="Click Me" onClick={handleClick} />
        </Preview>
      </section>

      {/* Section 5 — Children Props */}
      <section className="section">
        <div className="section-header">
          <span className="section-number">5</span>
          <h2>Children Props</h2>
        </div>
        <p>
          The special <code>children</code> prop receives whatever JSX is nested
          <em> between</em> the opening and closing tags of a component. This is how
          components like wrappers, modals, and layout boxes work.
        </p>

        <CodeBlock label="jsx">
{`function Card({ children }) {
  return <div className="card">{children}</div>;
}

// Usage — anything inside becomes "children"
<Card>
  <h3>Title</h3>
  <p>Content inside the card</p>
</Card>`}
        </CodeBlock>

        <Preview>
          <CardDemo>
            <h3>Card Title</h3>
            <p>This content is passed as <code>children</code> and rendered inside the wrapper.</p>
          </CardDemo>
        </Preview>
      </section>

      {/* Section 6 — PropTypes */}
      <section className="section">
        <div className="section-header">
          <span className="section-number">6</span>
          <h2>PropTypes — Runtime Type Checking</h2>
        </div>
        <p>
          <code>PropTypes</code> is a library that validates the types of props at runtime
          (in development). It warns you in the console if a wrong type is passed.
        </p>

        <CodeBlock label="jsx">
{`import PropTypes from 'prop-types';

function UserCard({ name, age }) {
  return <p>{name} — {age}</p>;
}

UserCard.propTypes = {
  name: PropTypes.string.isRequired,
  age:  PropTypes.number.isRequired,
};

// This would warn in the console:
<UserCard name={42} age="twenty" />`}
        </CodeBlock>

        <InfoBox>
          <strong>Tip:</strong> In modern projects you may use <strong>TypeScript</strong> instead of
          PropTypes for compile-time safety. Both solve the same problem — just at different stages.
        </InfoBox>
      </section>

      <Summary items={[
        "Props are read-only — a child cannot modify its own props",
        "Passed from parent → child as HTML-style attributes",
        "Can be strings, numbers, arrays, objects, functions, or JSX",
        "Destructure props in the function signature for cleaner code",
        "Use default parameter values as fallbacks",
        "children prop lets you nest JSX inside a component",
        "PropTypes (or TypeScript) validates prop types at runtime/compile-time",
      ]} />
    </div>
  );
}

/* --- Supporting Components --- */

function Greeting({ name }) {
  return <p style={{ color: 'var(--accent-light)', fontWeight: 600 }}>Hello, {name}! 👋</p>;
}

function UserCard({ name, age, role }) {
  return (
    <div style={{
      background: 'var(--bg-elevated)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-sm)',
      padding: '12px 16px',
      marginBottom: '10px',
    }}>
      <h4 style={{ color: 'var(--text-primary)', marginBottom: 4 }}>{name}</h4>
      <p style={{ fontSize: '0.8rem', margin: '2px 0' }}>Age: {age}</p>
      <p style={{ fontSize: '0.8rem', margin: '2px 0' }}>Role: {role}</p>
    </div>
  );
}

function BadgeDemo() {
  return (
    <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
      <Badge />
      <Badge label="Admin" color="#6366f1" />
      <Badge label="Moderator" color="#8b5cf6" />
    </div>
  );
}

function Badge({ label = "Guest", color = "#374151" }) {
  return (
    <span style={{
      background: color,
      padding: '4px 10px',
      borderRadius: '99px',
      fontSize: '0.78rem',
      fontWeight: 600,
      color: 'white',
    }}>
      {label}
    </span>
  );
}

function ButtonDemo({ label, onClick }) {
  return <button onClick={onClick}>{label}</button>;
}

function CardDemo({ children }) {
  return (
    <div style={{
      background: 'var(--bg-elevated)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-sm)',
      padding: '16px',
    }}>
      {children}
    </div>
  );
}