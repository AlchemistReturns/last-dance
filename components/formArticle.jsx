import { useState } from "react";
import { CodeBlock, Preview, InfoBox, WarnBox, PageHeader, Summary } from "./shared";

export default function FormSubmissionArticle() {
  return (
    <div className="article">
      <PageHeader
        badge="React"
        icon="📝"
        title="React Form Handling"
        lead="Forms are controlled using state and event handlers in React. The component state is always the single source of truth for form data."
      />

      {/* Controlled vs Uncontrolled */}
      <section className="section">
        <div className="section-header">
          <span className="section-number">⬡</span>
          <h2>Controlled vs Uncontrolled Inputs</h2>
        </div>

        <CodeBlock label="jsx">
{`// ✅ Controlled — React state is the source of truth
const [name, setName] = useState("");
<input value={name} onChange={e => setName(e.target.value)} />

// ⚠ Uncontrolled — the DOM manages its own state
const ref = useRef(null);
<input ref={ref} defaultValue="initial" />
// Read value: ref.current.value`}
        </CodeBlock>

        <InfoBox>
          <strong>Prefer Controlled inputs</strong> for forms where you need validation,
          conditional rendering based on input, or submitting data. Uncontrolled inputs
          are useful for file inputs or when integrating with non-React libraries.
        </InfoBox>
      </section>

      {/* Section 1 */}
      <section className="section">
        <div className="section-header">
          <span className="section-number">1</span>
          <h2>Basic Form Handling</h2>
        </div>
        <ul>
          <li><code>useState</code> → stores input values</li>
          <li><code>onChange</code> → fires on every keystroke, updates state</li>
          <li><code>onSubmit</code> → fires when form is submitted</li>
          <li><code>e.preventDefault()</code> → stops browser from refreshing the page</li>
        </ul>

        <CodeBlock label="jsx">
{`const [name, setName] = useState("");

const handleSubmit = (e) => {
  e.preventDefault(); // ← critical! prevents page reload
  console.log("Submitted:", name);
};

<form onSubmit={handleSubmit}>
  <input
    value={name}
    onChange={(e) => setName(e.target.value)}
    placeholder="Enter name"
  />
  <button type="submit">Submit</button>
</form>`}
        </CodeBlock>

        <Preview>
          <BasicForm />
        </Preview>
      </section>

      {/* Section 2 */}
      <section className="section">
        <div className="section-header">
          <span className="section-number">2</span>
          <h2>Pending / Loading State</h2>
        </div>
        <p>
          Prevents duplicate submissions and gives the user feedback that
          their request is being processed.
        </p>
        <ul>
          <li>Disable the submit button while loading</li>
          <li>Show a "Submitting…" label instead of "Submit"</li>
          <li>Re-enable the button after the async action completes</li>
        </ul>

        <CodeBlock label="jsx">
{`const [loading, setLoading] = useState(false);

const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);
  await sendToServer(data);  // simulate async
  setLoading(false);
};

<button type="submit" disabled={loading}>
  {loading ? "Submitting..." : "Submit"}
</button>`}
        </CodeBlock>

        <Preview>
          <LoadingForm />
        </Preview>
      </section>

      {/* Section 3 */}
      <section className="section">
        <div className="section-header">
          <span className="section-number">3</span>
          <h2>Error Handling</h2>
        </div>
        <p>
          Display backend errors or validation messages using a state variable.
          Always reset the error on a new successful attempt.
        </p>

        <CodeBlock label="jsx">
{`const [error, setError] = useState("");

const handleSubmit = (e) => {
  e.preventDefault();
  if (!name) {
    setError("Name is required");
    return; // stop execution
  }
  setError(""); // clear previous errors
  // proceed with submission
};

{error && <p style={{ color: "red" }}>{error}</p>}`}
        </CodeBlock>

        <Preview>
          <ErrorForm />
        </Preview>
      </section>

      {/* Section 4 */}
      <section className="section">
        <div className="section-header">
          <span className="section-number">4</span>
          <h2>Client-Side Validation</h2>
        </div>
        <p>
          Validate before sending a network request to save server resources
          and give faster feedback.
        </p>
        <InfoBox>
          <strong>Client-side vs server-side:</strong> Always validate on the server too — client
          validation can be bypassed. Client-side is just for UX speed.
        </InfoBox>

        <Preview>
          <ValidationForm />
        </Preview>
      </section>

      {/* Section 5 */}
      <section className="section">
        <div className="section-header">
          <span className="section-number">5</span>
          <h2>Multiple Submission Types</h2>
        </div>
        <p>
          One form can perform different actions depending on which button is clicked.
          The trick is passing a <code>type</code> or <code>status</code> argument
          to the handler, instead of using the form's <code>onSubmit</code>.
        </p>

        <CodeBlock label="jsx">
{`const handleSubmit = (status) => {
  const payload = { title, status }; // "draft" or "publish"
  console.log(payload);
};

// Two buttons — different actions
<button onClick={() => handleSubmit("draft")}>Save Draft</button>
<button onClick={() => handleSubmit("publish")}>Publish</button>`}
        </CodeBlock>

        <Preview>
          <MultiSubmitForm />
        </Preview>
      </section>

      <Summary items={[
        <>Use <code>useState</code> for each controlled input field</>,
        <><code>onChange</code> fires on every keystroke and updates state</>,
        <>Always call <code>e.preventDefault()</code> in <code>onSubmit</code> to prevent page reload</>,
        <>Use a loading state to disable the button during async submissions</>,
        <>Store errors in state and display them inline</>,
        <>Validate on the client for UX, but always re-validate on the server</>,
        <>Multiple buttons can call the same handler with different arguments</>,
        <>Controlled inputs keep React state as the single source of truth</>,
      ]} />
    </div>
  );
}

/* --- Example Components --- */

function BasicForm() {
  const [name, setName] = useState("");
  const [submitted, setSubmitted] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(name);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter your name"
      />
      <button type="submit">Submit</button>
      {submitted && (
        <p style={{ marginTop: 8, color: 'var(--accent-light)' }}>
          ✓ Submitted: <strong>{submitted}</strong>
        </p>
      )}
    </form>
  );
}

function LoadingForm() {
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setDone(false);
    setTimeout(() => {
      setLoading(false);
      setDone(true);
    }, 1500);
  };

  return (
    <form onSubmit={handleSubmit}>
      <button type="submit" disabled={loading}>
        {loading ? "Submitting…" : "Submit"}
      </button>
      {done && <p style={{ marginTop: 8, color: '#28c840' }}>✓ Submitted successfully!</p>}
    </form>
  );
}

function ErrorForm() {
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Name is required");
      return;
    }
    setError("");
    alert("Submitted: " + name);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter name"
        style={{ borderColor: error ? '#ef4444' : undefined }}
      />
      <button type="submit">Submit</button>
      {error && (
        <p style={{ color: '#ef4444', marginTop: 8, fontSize: '0.82rem' }}>
          ⚠ {error}
        </p>
      )}
    </form>
  );
}

function ValidationForm() {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.includes("@") || !email.includes(".")) {
      setMsg("❌ Invalid email address");
      return;
    }
    setMsg("✓ Valid email submitted!");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter email"
        style={{ borderColor: msg.startsWith("❌") ? '#ef4444' : undefined }}
      />
      <button type="submit">Validate</button>
      {msg && (
        <p style={{
          marginTop: 8,
          fontSize: '0.82rem',
          color: msg.startsWith("✓") ? '#28c840' : '#ef4444'
        }}>
          {msg}
        </p>
      )}
    </form>
  );
}

function MultiSubmitForm() {
  const [title, setTitle] = useState("");
  const [result, setResult] = useState(null);

  const handleSubmit = (status) => {
    setResult({ title: title || "(empty)", status });
  };

  return (
    <div>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Post title"
      />
      <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
        <button
          onClick={() => handleSubmit("draft")}
          style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)', color: 'var(--text-secondary)' }}
        >
          Save Draft
        </button>
        <button onClick={() => handleSubmit("publish")}>
          Publish
        </button>
      </div>
      {result && (
        <div style={{
          marginTop: 12,
          padding: '10px 14px',
          background: 'var(--bg-elevated)',
          borderRadius: 'var(--radius-sm)',
          border: '1px solid var(--border)',
          fontSize: '0.82rem',
        }}>
          <p>Title: <strong style={{ color: 'var(--text-primary)' }}>{result.title}</strong></p>
          <p>Status: <strong style={{ color: result.status === 'publish' ? '#28c840' : 'var(--accent-light)' }}>
            {result.status}
          </strong></p>
        </div>
      )}
    </div>
  );
}