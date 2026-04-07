import { useState, useEffect, useRef, useContext, useCallback, useMemo, createContext } from "react";
import { CodeBlock, Preview, InfoBox, WarnBox, PageHeader, Summary } from "./shared";

export default function ReactHooksArticle() {
  return (
    <div className="article">
      <PageHeader
        badge="React"
        icon="🪝"
        title="React Hooks"
        lead='Hooks let functional components "remember things" (state) and "do things" (side effects) — without needing class components.'
      />

      {/* Rules */}
      <section className="section">
        <div className="section-header">
          <span className="section-number">⚠</span>
          <h2>Rules of Hooks</h2>
        </div>
        <WarnBox>
          <strong>Only call hooks:</strong>
          <ul style={{ marginTop: 8 }}>
            <li>Inside <strong>function components</strong> (not class components, not plain functions)</li>
            <li>At the <strong>top level</strong> — never inside loops, conditions, or nested functions</li>
          </ul>
          These rules ensure React can correctly track hook state across renders.
        </WarnBox>
      </section>

      {/* useState */}
      <section className="section">
        <div className="section-header">
          <span className="section-number">1</span>
          <h2>useState — Store State</h2>
        </div>
        <p>
          Adds local state to a functional component. Returns a tuple of the current
          value and a setter function. Calling the setter triggers a re-render.
        </p>

        <CodeBlock label="jsx">
{`const [count, setCount] = useState(0);
// count = current value
// setCount = updater function

// Update using new value directly:
setCount(5);

// Update using previous value (safer for async):
setCount(prev => prev + 1);`}
        </CodeBlock>

        <Preview>
          <CounterExample />
        </Preview>

        <InfoBox>
          <strong>State is asynchronous:</strong> React batches state updates. Don't read
          the state variable right after calling the setter — you'll see the old value.
          Use the functional updater form <code>{`setCount(prev => prev + 1)`}</code> for
          updates that depend on the previous state.
        </InfoBox>
      </section>

      {/* useEffect */}
      <section className="section">
        <div className="section-header">
          <span className="section-number">2</span>
          <h2>useEffect — Side Effects</h2>
        </div>
        <p>
          Runs code in response to renders. Used for fetching data, subscribing to events,
          or syncing with external systems (DOM, timers, localStorage, etc.).
        </p>

        <CodeBlock label="jsx">
{`// Runs ONCE after first render (empty dependency array)
useEffect(() => {
  console.log("Component mounted");
  return () => console.log("Cleanup on unmount");
}, []);

// Runs after every render where "value" changed
useEffect(() => {
  document.title = \`Count: \${value}\`;
}, [value]);

// Runs after EVERY render (no dependency array)
useEffect(() => {
  console.log("Re-rendered");
});`}
        </CodeBlock>

        <Preview>
          <EffectExample />
        </Preview>

        <InfoBox>
          <strong>Dependency array rules:</strong> Include every reactive value (state,
          props) the effect reads. Missing deps cause stale closures; extra deps cause
          unnecessary re-runs.
        </InfoBox>
      </section>

      {/* useContext */}
      <section className="section">
        <div className="section-header">
          <span className="section-number">3</span>
          <h2>useContext — Global Data Without Prop Drilling</h2>
        </div>
        <p>
          <code>useContext</code> reads from the nearest matching <code>Context.Provider</code>
          above in the tree. Avoids manually passing props through every intermediate component.
        </p>

        <CodeBlock label="jsx">
{`// 1. Create the context
const ThemeContext = createContext("light");

// 2. Provide a value
function App() {
  return (
    <ThemeContext.Provider value="dark">
      <Page />
    </ThemeContext.Provider>
  );
}

// 3. Consume anywhere in the tree (no props needed)
function DeepChild() {
  const theme = useContext(ThemeContext);
  return <p>Current theme: {theme}</p>;
}`}
        </CodeBlock>

        <Preview>
          <UserProvider>
            <UserComponent />
          </UserProvider>
        </Preview>

        <InfoBox>
          <strong>Use cases:</strong> Logged-in user, theme (dark/light), locale, feature flags.
          For large apps, consider combining context with <code>useReducer</code> for more
          complex state management.
        </InfoBox>
      </section>

      {/* useRef */}
      <section className="section">
        <div className="section-header">
          <span className="section-number">4</span>
          <h2>useRef — Persistent Values Without Re-render</h2>
        </div>
        <p>
          <code>useRef</code> returns a mutable object <code>{`{ current: value }`}</code> that
          persists across renders. Updating <code>ref.current</code> does <em>not</em> trigger
          a re-render.
        </p>

        <CodeBlock label="jsx">
{`// 1. Storing a DOM element reference
const inputRef = useRef(null);

function focusInput() {
  inputRef.current.focus(); // directly manipulate the DOM
}

<input ref={inputRef} />
<button onClick={focusInput}>Focus</button>

// 2. Storing a value without re-render (e.g., timer ID)
const timerRef = useRef(null);
timerRef.current = setTimeout(() => { /* ... */ }, 1000);
clearTimeout(timerRef.current);`}
        </CodeBlock>

        <Preview>
          <RefExample />
        </Preview>
      </section>

      {/* useCallback */}
      <section className="section">
        <div className="section-header">
          <span className="section-number">5</span>
          <h2>useCallback — Memoize Functions</h2>
        </div>
        <p>
          Returns a memoized version of a function. The function is only recreated when
          the dependencies change. Useful when passing callbacks to child components
          wrapped in <code>React.memo</code>.
        </p>

        <CodeBlock label="jsx">
{`const increment = useCallback(() => {
  setCount(c => c + 1);
}, []); // recreated only if dependencies change

// Without useCallback, a new function reference is
// created on every render — causing React.memo children
// to re-render unnecessarily.`}
        </CodeBlock>

        <Preview>
          <CallbackExample />
        </Preview>
      </section>

      {/* useMemo */}
      <section className="section">
        <div className="section-header">
          <span className="section-number">6</span>
          <h2>useMemo — Memoize Computed Values</h2>
        </div>
        <p>
          Like <code>useCallback</code> but for <em>values</em> rather than functions.
          The computation only re-runs when the dependencies change. Use it to avoid
          expensive recalculations on every render.
        </p>

        <CodeBlock label="jsx">
{`const expensiveResult = useMemo(() => {
  return items.filter(i => i.active).map(i => i.value * 2);
}, [items]); // only recomputes when "items" changes

// Without useMemo this computation runs on every render,
// even when items hasn't changed.`}
        </CodeBlock>

        <Preview>
          <MemoExample />
        </Preview>

        <InfoBox>
          <strong>useCallback vs useMemo:</strong><br />
          <code>useCallback(fn, deps)</code> → memoizes the <em>function itself</em><br />
          <code>useMemo(() =&gt; fn(), deps)</code> → memoizes the <em>return value</em> of a function
        </InfoBox>
      </section>

      <Summary items={[
        <><code>useState</code> — local state; triggers re-render on update</>,
        <><code>useEffect</code> — side effects; runs after render, optionally on dep changes</>,
        <><code>useContext</code> — read context value without prop drilling</>,
        <><code>useRef</code> — persistent mutable value that doesn't trigger re-render; also for DOM refs</>,
        <><code>useCallback</code> — memoize a function reference to avoid unnecessary re-renders</>,
        <><code>useMemo</code> — memoize an expensive computed value</>,
        "Call all hooks at the top level of the component, never conditionally",
      ]} />
    </div>
  );
}

/* --- Demo Components --- */

function CounterExample() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <p>Count: <strong style={{ color: 'var(--accent-light)', fontSize: '1.1rem' }}>{count}</strong></p>
      <button onClick={() => setCount(c => c + 1)}>Increment</button>
      <button onClick={() => setCount(0)} style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)', color: 'var(--text-secondary)' }}>Reset</button>
    </div>
  );
}

function EffectExample() {
  const [value, setValue] = useState(0);
  const [log, setLog] = useState("Nothing yet — click Change");

  useEffect(() => {
    if (value > 0) setLog(`Effect ran ✓ — value changed to ${value}`);
  }, [value]);

  return (
    <div>
      <p>Value: <strong style={{ color: 'var(--accent-light)' }}>{value}</strong></p>
      <p style={{ fontSize: '0.78rem', marginBottom: 10 }}>{log}</p>
      <button onClick={() => setValue(v => v + 1)}>Change value</button>
    </div>
  );
}

const UserContext = createContext();
function UserProvider({ children }) {
  return <UserContext.Provider value="Abrar (from context)">{children}</UserContext.Provider>;
}
function UserComponent() {
  const user = useContext(UserContext);
  return <p>Logged in as: <strong style={{ color: 'var(--accent-light)' }}>{user}</strong></p>;
}

function RefExample() {
  const inputRef = useRef(null);
  const countRef = useRef(0);
  const [msg, setMsg] = useState("Ref count: 0 (no re-render)");

  return (
    <div>
      <input ref={inputRef} placeholder="Click button to focus me" style={{ marginBottom: 10 }} />
      <button onClick={() => inputRef.current?.focus()}>Focus Input via Ref</button>
      <button
        onClick={() => {
          countRef.current += 1;
          setMsg(`Ref count: ${countRef.current} (updated without re-render triggering)`);
        }}
        style={{ marginTop: 8 }}
      >
        Increment Ref
      </button>
      <p style={{ fontSize: '0.78rem', marginTop: 8 }}>{msg}</p>
    </div>
  );
}

function CallbackExample() {
  const [count, setCount] = useState(0);
  const [renders, setRenders] = useState(0);

  const increment = useCallback(() => {
    setCount(c => c + 1);
  }, []);

  return (
    <div>
      <p>Count: <strong style={{ color: 'var(--accent-light)' }}>{count}</strong></p>
      <p style={{ fontSize: '0.78rem' }}>The <code>increment</code> function reference is stable — it won't change across renders.</p>
      <button onClick={increment}>Increment (memoized)</button>
    </div>
  );
}

function MemoExample() {
  const [count, setCount] = useState(0);
  const [input, setInput] = useState("");

  const doubled = useMemo(() => {
    return count * 2;
  }, [count]);

  return (
    <div>
      <p>Count: <strong style={{ color: 'var(--accent-light)' }}>{count}</strong> — Doubled (memo): <strong style={{ color: '#8b5cf6' }}>{doubled}</strong></p>
      <input value={input} onChange={e => setInput(e.target.value)} placeholder="Type here (won't recompute doubled)" />
      <button onClick={() => setCount(c => c + 1)} style={{ marginTop: 8 }}>Increment count</button>
    </div>
  );
}