import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { CodeBlock, Preview, InfoBox, WarnBox, PageHeader, Summary } from "./shared";

export default function ReactRoutingArticle() {
  return (
    <div className="article">
      <PageHeader
        badge="React Router v6"
        icon="🔀"
        title="React Routing"
        lead="React Router enables navigation between views in a single-page application without full page reloads, by syncing the UI to the URL client-side."
      />

      {/* Section 1 */}
      <section className="section">
        <div className="section-header">
          <span className="section-number">1</span>
          <h2>BrowserRouter</h2>
        </div>
        <p>
          <code>BrowserRouter</code> wraps your entire app and provides the routing context.
          It uses the browser's History API to keep the URL and UI in sync.
          You should only use it <strong>once</strong> at the root level.
        </p>

        <CodeBlock label="jsx">
{`import { BrowserRouter } from "react-router-dom";

// Wrap your root component
<BrowserRouter>
  <App />
</BrowserRouter>`}
        </CodeBlock>

        <InfoBox>
          <strong>How it works:</strong> BrowserRouter listens for URL changes using the History API
          and re-renders the matched route — all without a network request.
        </InfoBox>
      </section>

      {/* Section 2 */}
      <section className="section">
        <div className="section-header">
          <span className="section-number">2</span>
          <h2>Routes and Route</h2>
        </div>
        <p>
          <code>Routes</code> is a container that looks at all its child <code>Route</code> elements
          and renders the first one whose <code>path</code> matches the current URL.
        </p>

        <CodeBlock label="jsx">
{`import { Routes, Route } from "react-router-dom";

<Routes>
  <Route path="/"      element={<Home />} />
  <Route path="/about" element={<About />} />
  <Route path="*"      element={<NotFound />} />
</Routes>`}
        </CodeBlock>

        <Preview label="Route Mapping">
          <ul style={{ fontSize: '0.85rem' }}>
            <li><code>/</code> → renders <code>&lt;Home /&gt;</code></li>
            <li><code>/about</code> → renders <code>&lt;About /&gt;</code></li>
            <li><code>*</code> (wildcard) → renders <code>&lt;NotFound /&gt;</code> for unknown paths</li>
          </ul>
        </Preview>
      </section>

      {/* Section 3 */}
      <section className="section">
        <div className="section-header">
          <span className="section-number">3</span>
          <h2>Link — Client-Side Navigation</h2>
        </div>
        <p>
          <code>Link</code> is a replacement for the HTML <code>&lt;a&gt;</code> tag.
          It prevents a full page reload and updates the URL using the History API instead.
        </p>

        <CodeBlock label="jsx">
{`import { Link } from "react-router-dom";

// ✅ Use Link — no page reload
<Link to="/about">Go to About</Link>

// ❌ Avoid plain <a> tag — causes full reload
<a href="/about">Go to About</a>`}
        </CodeBlock>
      </section>

      {/* Section 4 — NavLink */}
      <section className="section">
        <div className="section-header">
          <span className="section-number">4</span>
          <h2>NavLink — Active State Styling</h2>
        </div>
        <p>
          <code>NavLink</code> is like <code>Link</code> but it adds an <code>active</code> class
          automatically when the URL matches. Perfect for navigation bars.
        </p>

        <CodeBlock label="jsx">
{`import { NavLink } from "react-router-dom";

<NavLink
  to="/about"
  style={({ isActive }) => ({
    color: isActive ? "#6366f1" : "gray",
    fontWeight: isActive ? "bold" : "normal",
  })}
>
  About
</NavLink>`}
        </CodeBlock>

        <InfoBox>
          <strong>style as a function:</strong> NavLink passes an object <code>{`{ isActive, isPending }`}</code>
          to the style/className prop, so you can conditionally apply styles without extra logic.
        </InfoBox>
      </section>

      {/* Section 5 — URL Params */}
      <section className="section">
        <div className="section-header">
          <span className="section-number">5</span>
          <h2>URL Parameters</h2>
        </div>
        <p>
          Dynamic segments in a route path are defined with a colon prefix (e.g., <code>:id</code>).
          You read them inside the component using the <code>useParams</code> hook.
        </p>

        <CodeBlock label="jsx">
{`import { useParams } from "react-router-dom";

// Route definition
<Route path="/user/:id" element={<UserPage />} />

// Inside UserPage
function UserPage() {
  const { id } = useParams();
  return <p>Viewing user: {id}</p>;
}

// URL /user/42 → id = "42"`}
        </CodeBlock>

        <Preview label="URL Param Demo">
          <ParamDemo />
        </Preview>
      </section>

      {/* Section 6 — useNavigate */}
      <section className="section">
        <div className="section-header">
          <span className="section-number">6</span>
          <h2>useNavigate — Programmatic Navigation</h2>
        </div>
        <p>
          Sometimes you need to navigate programmatically — for example, after a form
          submits successfully. Use the <code>useNavigate</code> hook for this.
        </p>

        <CodeBlock label="jsx">
{`import { useNavigate } from "react-router-dom";

function LoginForm() {
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    await login(); // some async action
    navigate("/dashboard"); // redirect after success
  };

  // Navigate back in history
  // navigate(-1);
}`}
        </CodeBlock>

        <InfoBox>
          <strong>navigate(-1)</strong> is equivalent to pressing the browser's Back button.
          You can also pass a second argument <code>{`{ replace: true }`}</code> to replace
          the history entry instead of pushing a new one.
        </InfoBox>
      </section>

      {/* Section 7 — Full App */}
      <section className="section">
        <div className="section-header">
          <span className="section-number">7</span>
          <h2>Putting It All Together</h2>
        </div>

        <CodeBlock label="App.jsx">
{`import { BrowserRouter, Routes, Route, NavLink, useNavigate } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <nav>
        <NavLink to="/"    style={({ isActive }) => isActive ? { color: "violet" } : {}}>Home</NavLink>
        <NavLink to="/about" style={({ isActive }) => isActive ? { color: "violet" } : {}}>About</NavLink>
      </nav>

      <Routes>
        <Route path="/"        element={<Home />} />
        <Route path="/about"   element={<About />} />
        <Route path="/user/:id" element={<UserPage />} />
        <Route path="*"        element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}`}
        </CodeBlock>
      </section>

      <Summary items={[
        <><code>BrowserRouter</code> — wraps app once at root, provides routing context</>,
        <><code>Routes</code> — renders the first matching child Route</>,
        <><code>Route</code> — maps a path to a component element</>,
        <><code>Link</code> — navigates without page reload</>,
        <><code>NavLink</code> — like Link but adds active class/style automatically</>,
        <><code>useParams</code> — reads dynamic URL segments like <code>:id</code></>,
        <><code>useNavigate</code> — programmatic navigation (e.g. after form submit)</>,
        <><code>path="*"</code> — wildcard for 404 / Not Found pages</>,
      ]} />
    </div>
  );
}

/* --- Demo Components --- */

function ParamDemo() {
  const [userId, setUserId] = useState("42");
  return (
    <div>
      <p style={{ marginBottom: 10, fontSize: '0.85rem' }}>
        Simulates <code>/user/:id</code> — try changing the ID:
      </p>
      <input
        type="text"
        value={userId}
        onChange={e => setUserId(e.target.value)}
        placeholder="Enter user ID"
        style={{ width: 160 }}
      />
      <p style={{ marginTop: 8 }}>
        → Viewing user: <strong style={{ color: 'var(--accent-light)' }}>{userId || '...'}</strong>
      </p>
    </div>
  );
}