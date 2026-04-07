import { useState } from "react";
import { PageHeader } from "./shared";

/* ─── Question Data ─────────────────────────────────────── */

const TOPICS = ["All", "Hooks", "Props", "Routing", "Forms", "Media", "Middleware", "Mixed", "Quick"];

const TOPIC_META = {
  Hooks:      { icon: "🪝", color: "#8b5cf6" },
  Props:      { icon: "📦", color: "#6366f1" },
  Routing:    { icon: "🔀", color: "#3b82f6" },
  Forms:      { icon: "📝", color: "#06b6d4" },
  Media:      { icon: "🖼️", color: "#10b981" },
  Middleware: { icon: "⚙️", color: "#f59e0b" },
  Mixed:      { icon: "🔗", color: "#ec4899" },
  Quick:      { icon: "⚡", color: "#94a3b8" },
};

const QUESTIONS = [
  // ── Hooks ──────────────────────────────────────────────────
  {
    id: 1, topic: "Hooks",
    q: "You are building a fitness tracker app. When a user opens the Dashboard page, the app needs to fetch their workout history from the server and display it. The data should reload whenever the user selects a different month from a dropdown.",
    hint: "Which hook(s) would you use? Write a code skeleton showing how you would handle the fetch, the loading state, and the re-fetch when the month changes.",
    answer: "Use `useState` for storing data and loading state, and `useEffect` with the selected month in the dependency array to trigger the fetch.\n```jsx\nconst [data, setData] = useState(null);\nconst [loading, setLoading] = useState(true);\n\nuseEffect(() => {\n  setLoading(true);\n  fetch(`/api/workouts?month=${selectedMonth}`)\n    .then(res => res.json())\n    .then(data => {\n      setData(data);\n      setLoading(false);\n    });\n}, [selectedMonth]);\n```"
  },
  {
    id: 2, topic: "Hooks",
    q: "A teammate writes the following code and complains that the counter never updates correctly:\n\nconst [count, setCount] = useState(0);\n\nfunction handleTripleClick() {\n  setCount(count + 1);\n  setCount(count + 1);\n  setCount(count + 1);\n}",
    hint: "Explain why this bug occurs. How do you fix it? Write the corrected version.",
    answer: "React batches state updates. `setCount(count + 1)` uses the `count` value from the current render, so all three calls do the exact same thing: `setCount(0 + 1)`. To fix this, use the functional updater form which provides the most up-to-date state.\n```jsx\nfunction handleTripleClick() {\n  setCount(prevCount => prevCount + 1);\n  setCount(prevCount => prevCount + 1);\n  setCount(prevCount => prevCount + 1);\n}\n```"
  },
  {
    id: 3, topic: "Hooks",
    q: "You're building a search bar. You want to focus the input field automatically when the page loads, without causing any re-renders.",
    hint: "Which hook is appropriate? Why would useState be the wrong choice here? Write the code.",
    answer: "`useRef` is appropriate because it holds a mutable reference to the DOM node and updating it does not trigger a re-render. `useState` would trigger an unnecessary re-render when setting the element reference.\n```jsx\nconst inputRef = useRef(null);\n\nuseEffect(() => {\n  inputRef.current?.focus();\n}, []);\n\nreturn <input ref={inputRef} />;\n```"
  },
  {
    id: 4, topic: "Hooks",
    q: "Your app has a theme toggle (dark/light). The currently selected theme must be accessible in the Navbar, Sidebar, and several deeply nested Card components — without passing it as a prop through every level.",
    hint: "Which hook solves this? Show the full setup: creating the context, providing the value, and consuming it inside a child component.",
    answer: "`useContext` solves prop drilling.\n```jsx\n// 1. Create Context\nconst ThemeContext = createContext('light');\n\n// 2. Provider\nfunction App() {\n  return (\n    <ThemeContext.Provider value='dark'>\n      <Navbar />\n    </ThemeContext.Provider>\n  );\n}\n\n// 3. Consumer\nfunction Navbar() {\n  const theme = useContext(ThemeContext);\n  return <nav className={`bg-${theme}`}>...</nav>;\n}\n```"
  },
  {
    id: 5, topic: "Hooks",
    q: "You have an expensive function that filters and sorts a list of 10,000 products. This runs inside a component that also has a search text input that re-renders on every keystroke. The filter depends only on a category state, not the search text.",
    hint: "Identify the performance problem. Which hook fixes it? Write the before and after code.",
    answer: "The performance problem is that the expensive filtering runs on every keystroke, freezing the UI. `useMemo` fixes this by caching the filtered list until `category` or `products` changes.\n```jsx\n// Before\nconst filteredProducts = expensiveFilter(products, category);\n\n// After\nconst filteredProducts = useMemo(() => {\n  return expensiveFilter(products, category);\n}, [products, category]);\n```"
  },
  {
    id: 6, topic: "Hooks",
    q: "A component receives an onSave callback prop from its parent. A junior dev wraps it in useCallback. The senior dev says it's unnecessary here.",
    hint: "Under what condition is useCallback actually useful? When is it overkill?",
    answer: "`useCallback` is ONLY useful if passing the callback to a child component wrapped in `React.memo`, or if the callback is used in a `useEffect` dependency array in a child. If the child is a standard component (like a built-in `<button>` or un-memoized component), it's overkill because the child will re-render anyway regardless of whether the function reference changed."
  },
  {
    id: 7, topic: "Hooks",
    q: "Match each scenario to the correct hook:\n• Store whether a modal is open or closed\n• Run code when a component is removed from the DOM\n• Access a text input's DOM node directly\n• Share the logged-in user across the entire app\n• Cache the result of a costly sort function\n• Prevent a callback from being recreated every render",
    hint: "Hooks to consider: useState, useEffect, useRef, useContext, useMemo, useCallback",
    answer: "• Store whether a modal is open: `useState`\n• Run code when removed from DOM: `useEffect` (cleanup function)\n• Access DOM node directly: `useRef`\n• Share logged-in user: `useContext`\n• Cache costly sort: `useMemo`\n• Prevent callback recreation: `useCallback`"
  },

  // ── Props ──────────────────────────────────────────────────
  {
    id: 8, topic: "Props",
    q: "You're building a UI component library. Your Button component must work in all these ways:\n\n<Button label=\"Submit\" />\n<Button label=\"Cancel\" variant=\"secondary\" />\n<Button label=\"Delete\" variant=\"danger\" onClick={handleDelete} />",
    hint: "Write the Button component using destructured props with default values. What happens if onClick is not passed and the user clicks the button?",
    answer: "```jsx\nfunction Button({ label, variant = 'primary', onClick }) {\n  return (\n    <button className={`btn-${variant}`} onClick={onClick}>\n      {label}\n    </button>\n  );\n}\n```\nIf `onClick` is not passed, it defaults to `undefined`. When clicked, React safely ignores it and nothing happens."
  },
  {
    id: 9, topic: "Props",
    q: "A ProductCard component is receiving 12 props from its parent across 3 intermediate components that don't use any of them — they just pass them down.",
    hint: "What problem is this called? What is the recommended React solution? Write a code example showing the problem and the fix.",
    answer: "This is called **prop drilling**. The solution is Context API (or state management libraries like Redux/Zustand), or sometimes component composition.\n```jsx\n// Problem: Prop Drilling\n<List data={data} /> // List passes data to ListItem, ListItem passes data to Card\n\n// Fix: Context API\nconst DataContext = createContext(null);\n\n// Parent Provider\n<DataContext.Provider value={data}>\n  <List />\n</DataContext.Provider>\n\n// Child Consumer\nfunction Card() {\n  const data = useContext(DataContext);\n}\n```"
  },
  {
    id: 10, topic: "Props",
    q: "Your colleague writes:\n\nfunction Child({ data }) {\n  data.name = 'Modified'; // directly mutating the prop\n  return <p>{data.name}</p>;\n}",
    hint: "Why is this wrong? What can go wrong at runtime? What is the correct approach?",
    answer: "Props are **strictly read-only** in React. Mutating a prop violates React's unidirectional data flow. It won't trigger a re-render in the child or parent, leading to out-of-sync UI, and might crash if the object is frozen (like in strict mode).\n\nThe correct approach is to either pass a setter function via props to update the parent's state, or make a local copy using `useState` if the child needs to edit it independently."
  },
  {
    id: 11, topic: "Props",
    q: "You need a Layout component that wraps any page with a header and footer, and renders whatever page content is placed inside it:\n\n<Layout>\n  <DashboardPage />\n</Layout>",
    hint: "Write the Layout component. Which special prop makes this work?",
    answer: "The special prop is `children`.\n```jsx\nfunction Layout({ children }) {\n  return (\n    <div className=\"layout-wrapper\">\n      <Header />\n      <main className=\"content\">\n        {children}\n      </main>\n      <Footer />\n    </div>\n  );\n}\n```"
  },

  // ── Routing ────────────────────────────────────────────────
  {
    id: 12, topic: "Routing",
    q: "A user is on the /checkout page and completes their order. After the API responds successfully, they should be sent to /order-confirmation — and pressing the browser Back button should NOT return them to /checkout.",
    hint: "Which hook and which navigation option achieves this? Write the relevant code.",
    answer: "Use `useNavigate` with the `{ replace: true }` option. This replaces the current history entry instead of pushing a new one, preventing the user from returning to checkout via the back button.\n```jsx\nimport { useNavigate } from 'react-router-dom';\n\nfunction Checkout() {\n  const navigate = useNavigate();\n  \n  const handleComplete = async () => {\n    await submitOrder();\n    navigate('/order-confirmation', { replace: true });\n  };\n}\n```"
  },
  {
    id: 13, topic: "Routing",
    q: "You're building a blog. The URL /post/42 should render a PostDetail component that fetches post #42 from the API.",
    hint: "Write the Route definition and the component, including how to extract 42 from the URL.",
    answer: "Use URL parameters with `:` in the route, and `useParams` hook to extract the ID.\n```jsx\n// App.jsx (Route definition)\n<Route path=\"/post/:id\" element={<PostDetail />} />\n\n// PostDetail.jsx\nimport { useParams } from 'react-router-dom';\n\nfunction PostDetail() {\n  const { id } = useParams(); // id is \"42\"\n  \n  useEffect(() => {\n    fetch(`/api/posts/${id}`);\n  }, [id]);\n}\n```"
  },
  {
    id: 14, topic: "Routing",
    q: "Your app has a navigation bar with links to Home, About, and Contact. The currently active link should appear bold and purple; all others should appear grey.",
    hint: "Write the nav using the appropriate React Router component. Why is plain <Link> insufficient here?",
    answer: "Use `<NavLink>`, which automatically evaluates whether its route is currently active. `<Link>` does not provide this awareness directly without writing custom matching logic.\n```jsx\nimport { NavLink } from 'react-router-dom';\n\nfunction Nav() {\n  const navStyle = ({ isActive }) => ({\n    fontWeight: isActive ? 'bold' : 'normal',\n    color: isActive ? 'purple' : 'grey'\n  });\n\n  return (\n    <nav>\n      <NavLink to=\"/\" style={navStyle}>Home</NavLink>\n      <NavLink to=\"/about\" style={navStyle}>About</NavLink>\n      <NavLink to=\"/contact\" style={navStyle}>Contact</NavLink>\n    </nav>\n  );\n}\n```"
  },
  {
    id: 15, topic: "Routing",
    q: "A user directly types http://yourdomain.com/profile into the browser. The page shows a blank screen instead of the Profile component.",
    hint: "What is the likely cause? What are two possible fixes — one frontend, one server-side?",
    answer: "The cause is that the browser makes a GET request to the server for `/profile`, but the server has no route matching that (since it's a client-side React route). It returns a 404.\n\n**Server-side Fix:** Configure the server (Express, NGINX, etc.) to always serve `index.html` for any unknown route, so React Router can take over.\n\n**Frontend Fix:** Change `BrowserRouter` to `HashRouter`, turning URLs into `/#/profile`. The server only sees `/` and serves the app, ignoring the hash."
  },
  {
    id: 16, topic: "Routing",
    q: "Explain the difference between these three route definitions:\n\n<Route path=\"/user\" element={<User />} />\n<Route path=\"/user/:id\" element={<UserDetail />} />\n<Route path=\"*\" element={<NotFound />} />",
    hint: "For each one, give a URL that would match it, and one that would not.",
    answer: "1. `<Route path=\"/user\">` - Matches exactly `/user`. Matches `/user`, but typically NOT `/user/123` (unless nested routes are configured).\n2. `<Route path=\"/user/:id\">` - Dynamic parameter route. Matches `/user/42` or `/user/abc`. Does NOT match `/user` or `/user/42/settings`.\n3. `<Route path=\"*\">` - Wildcard / Catch-all route. Matches literally anything that wasn't matched prior to it in the `<Routes>` order. Common for 404s. Matches `/asdfghjkl`, does NOT match valid preceding routes."
  },

  // ── Forms ──────────────────────────────────────────────────
  {
    id: 17, topic: "Forms",
    q: "A friend is building a gym management system where a trainer can create a member profile. The form has: member name, email, membership type (dropdown), start date, and a profile photo.",
    hint: "Write the complete React frontend code for this form, including: controlled inputs for text/select fields, file input for the photo, a loading state during submission, and error display.",
    answer: "```jsx\nfunction AddMemberForm() {\n  const [name, setName] = useState('');\n  const [email, setEmail] = useState('');\n  const [type, setType] = useState('Standard');\n  const [date, setDate] = useState('');\n  const [photo, setPhoto] = useState(null);\n  const [loading, setLoading] = useState(false);\n  const [error, setError] = useState('');\n\n  const handleSubmit = async (e) => {\n    e.preventDefault();\n    if (!name || !email) return setError('Missing fields');\n    \n    setLoading(true);\n    setError('');\n    try {\n      const fd = new FormData();\n      fd.append('name', name);\n      fd.append('email', email);\n      fd.append('type', type);\n      fd.append('date', date);\n      if (photo) fd.append('photo', photo);\n\n      await fetch('/api/members', { method: 'POST', body: fd });\n    } catch (err) {\n      setError(err.message);\n    } finally {\n      setLoading(false);\n    }\n  };\n\n  return (\n    <form onSubmit={handleSubmit}>\n      <input value={name} onChange={e => setName(e.target.value)} />\n      <input value={email} type=\"email\" onChange={e => setEmail(e.target.value)} />\n      <select value={type} onChange={e => setType(e.target.value)}>\n        <option>Standard</option>\n        <option>Premium</option>\n      </select>\n      <input type=\"date\" value={date} onChange={e => setDate(e.target.value)} />\n      <input type=\"file\" onChange={e => setPhoto(e.target.files[0])} accept=\"image/*\" />\n      \n      {error && <p className=\"error\">{error}</p>}\n      <button type=\"submit\" disabled={loading}>\n        {loading ? 'Saving...' : 'Add Member'}\n      </button>\n    </form>\n  );\n}\n```"
  },
  {
    id: 18, topic: "Forms",
    q: "A user fills in a registration form and clicks Submit 5 times because the page didn't respond. Your API ends up creating 5 duplicate accounts.",
    hint: "How do you prevent this at the frontend level? Write the code pattern.",
    answer: "You prevent duplicate requests by disabling the Submit button (or returning early from the handler) using a `loading` state.\n```jsx\nconst [loading, setLoading] = useState(false);\n\nconst handleSubmit = async (e) => {\n  e.preventDefault();\n  if (loading) return; // Prevent double-fire\n\n  setLoading(true);\n  try {\n    await submitData();\n  } finally {\n    setLoading(false);\n  }\n};\n\nreturn (\n  <button type=\"submit\" disabled={loading}>\n    {loading ? 'Submitting...' : 'Submit'}\n  </button>\n);\n```"
  },
  {
    id: 19, topic: "Forms",
    q: "What is the difference between a controlled and an uncontrolled input in React?",
    hint: "Give a code example of each. In which situation would you prefer uncontrolled inputs?",
    answer: "Controlled inputs use React state as the single source of truth, while uncontrolled inputs rely on the DOM to store their state.\n\n```jsx\n// Controlled\nconst [val, setVal] = useState('');\n<input value={val} onChange={e => setVal(e.target.value)} />\n\n// Uncontrolled\nconst inputRef = useRef();\n<input ref={inputRef} defaultValue=\"Initial\" />\n```\n\nYou MUST use uncontrolled inputs for `<input type=\"file\">` (as its value can only be set by a user, not programmatically). They're also sometimes used for integrating with legacy third-party DOM libraries."
  },
  {
    id: 20, topic: "Forms",
    q: "A form has a \"Save Draft\" button and a \"Publish\" button. Both send the same data to the same endpoint, but with a different status field (\"draft\" or \"published\").",
    hint: "Without using two separate onSubmit handlers, how do you handle this? Write the code.",
    answer: "You attach onClick handlers directly to the buttons passing the dynamic status argument, rather than relying on the single form validation trigger.\n```jsx\nconst handleSubmit = async (status) => {\n  // e.preventDefault() isn't strictly needed if buttons are type=\"button\"\n  const payload = { title, status };\n  await fetch('/api/posts', { method: 'POST', body: JSON.stringify(payload) });\n};\n\nreturn (\n  <form>\n    <input value={title} onChange={e => setTitle(e.target.value)} />\n    \n    {/* Use type=\"button\" to prevent default form submission */}\n    <button type=\"button\" onClick={() => handleSubmit('draft')}>\n      Save Draft\n    </button>\n    <button type=\"button\" onClick={() => handleSubmit('published')}>\n      Publish\n    </button>\n  </form>\n);\n```"
  },
  {
    id: 21, topic: "Forms",
    q: "You're validating a password field. The rules are: minimum 8 characters, at least one number. The error message should appear as the user types, not only on submit.",
    hint: "Write the input component with inline, real-time validation feedback.",
    answer: "Validate exactly inside the onChange handler (or in a useEffect depending on `password`).\n```jsx\nfunction PasswordInput() {\n  const [password, setPassword] = useState('');\n  const [error, setError] = useState('');\n\n  const validateAndSet = (val) => {\n    setPassword(val);\n    if (val.length < 8) {\n      setError('Minimum 8 characters');\n    } else if (!/\\d/.test(val)) {\n      setError('Must contain a number');\n    } else {\n      setError('');\n    }\n  };\n\n  return (\n    <div>\n      <input \n        type=\"password\" \n        value={password} \n        onChange={e => validateAndSet(e.target.value)} \n      />\n      {error && <p className=\"error-msg\">{error}</p>}\n    </div>\n  );\n}\n```"
  },

  // ── Media ──────────────────────────────────────────────────
  {
    id: 22, topic: "Media",
    q: "You're building an Instagram-like app. Users can select a photo, see a preview before uploading, then submit it with a caption.",
    hint: "Write the frontend React code. Must include: file input with accept, local preview with URL.createObjectURL, a caption text field, and the FormData submission logic.",
    answer: "```jsx\nfunction ImageUpload() {\n  const [file, setFile] = useState(null);\n  const [caption, setCaption] = useState(\"\");\n\n  const handleFile = (e) => {\n    const selected = e.target.files[0];\n    if (selected) setFile(selected);\n  };\n\n  const handleSubmit = async (e) => {\n    e.preventDefault();\n    const fd = new FormData();\n    fd.append(\"caption\", caption);\n    fd.append(\"photo\", file);\n    \n    await fetch('/api/post', { method: 'POST', body: fd });\n  };\n\n  return (\n    <form onSubmit={handleSubmit}>\n      <input type=\"file\" accept=\"image/*\" onChange={handleFile} />\n      {file && <img src={URL.createObjectURL(file)} alt=\"Preview\" width=\"200\" />}\n      <input value={caption} onChange={e => setCaption(e.target.value)} placeholder=\"Caption\" />\n      <button type=\"submit\" disabled={!file}>Post</button>\n    </form>\n  );\n}\n```"
  },
  {
    id: 23, topic: "Media",
    q: "A developer writes this and wonders why the server receives no file:\n\nawait fetch('/api/upload', {\n  method: 'POST',\n  headers: { 'Content-Type': 'application/json' },\n  body: JSON.stringify({ file: selectedFile, title: 'photo' }),\n});",
    hint: "Identify the two bugs. Write the corrected version.",
    answer: "**Bug 1:** Binary file objects cannot be serialized properly into JSON via `JSON.stringify()`. \n**Bug 2:** To send a file, the body needs to be a `FormData` object, AND the `Content-Type` header MUST be omitted so the browser can automatically set `multipart/form-data` with its auto-generated boundary.\n\n```js\n// Corrected:\nconst formData = new FormData();\nformData.append('title', 'photo');\nformData.append('file', selectedFile);\n\nawait fetch('/api/upload', {\n  method: 'POST',\n  body: formData,\n});\n```"
  },
  {
    id: 24, topic: "Media",
    q: "What is FormData? Why is it needed for file uploads when you're already comfortable using JSON.stringify?",
    hint: "Give a concrete analogy and show how to append multiple fields (text + file) to a FormData object.",
    answer: "`FormData` is a web API that constructs a payload simulating an HTML `<form type=\"multipart/form-data\">`. \n\nWe need it because `JSON` is purely a text format. If you try to JSON stringify an image binary, it just turns into `'{}'` or `'[object File]'` (discarding the raw bytes). `FormData` wraps the chunks of binary along with text fields tightly.\n\n```js\nconst fd = new FormData();\nfd.append('username', 'abrar');\nfd.append('avatar', imageFileObject);\n```"
  },
  {
    id: 25, topic: "Media",
    q: "After a user uploads a profile picture, your React component should display the new image immediately — before the page refreshes.",
    hint: "Explain two ways to do this. Which is better UX and why?",
    answer: "1. **Local Preview (Optimistic/Instant):** Use `URL.createObjectURL(file)` to grab the binary data off the user's hard drive and preview it instantly in the browser before the upload even finishes. \n2. **Server-Returned URL:** Wait for the API to upload, and return the final CDN URL (`https://.../img.jpg`), then set that URL as the `src` state.\n\n**Best UX?** A combination: use **Local Preview** for the illusion of instant feedback while uploading, then swap the `src` to the final Server URL quietly once the upload completes successfully."
  },

  // ── Middleware ─────────────────────────────────────────────
  {
    id: 26, topic: "Middleware",
    q: "You are building a REST API for a university portal. Every request to /admin/* routes must verify that the user is an administrator. Every request to /api/* must log the method, URL, and timestamp. All requests must parse JSON bodies.",
    hint: "Design the middleware stack for this server. Write the app.use() calls in the correct order and explain why order matters.",
    answer: "Order matters because requests traverse middleware top-to-bottom.\n```js\n// 1. App-level body parser (needed by everything)\napp.use(express.json());\n\n// 2. Logging for /api/*\napp.use('/api', (req, res, next) => {\n  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);\n  next();\n});\n\n// 3. Auth Check for /admin/*\napp.use('/admin', (req, res, next) => {\n  if (req.user?.role !== 'admin') return res.status(403).send('Forbidden');\n  next();\n});\n\n// 4. Routes go here...\n```"
  },
  {
    id: 27, topic: "Middleware",
    q: "A student writes:\n\napp.get('/data', (req, res, next) => {\n  const result = riskyOperation();\n  res.json(result);\n});\n\napp.use((err, req, res) => {  // ← bug here\n  res.status(500).json({ error: err.message });\n});",
    hint: "Find both bugs. What rule have they broken? Write the fixed version.",
    answer: "**Bug 1:** The error handler signature is wrong. Express identifies error handlers strictly via arity of 4. `(err, req, res)` acts like a normal middleware with weird argument names. It MUST be `(err, req, res, next)`.\n**Bug 2:** `riskyOperation()` is synchronous. If it throws naturally, Express 4 won't catch it unless wrapped in try/catch or sent to `next(err)`.\n\n```js\napp.get('/data', (req, res, next) => {\n  try {\n    const result = riskyOperation();\n    res.json(result);\n  } catch (err) {\n    next(err);\n  }\n});\n\napp.use((err, req, res, next) => {\n  res.status(500).json({ error: err.message });\n});\n```"
  },
  {
    id: 28, topic: "Middleware",
    q: "What is the difference between application-level and route-level middleware?",
    hint: "Using an authentication scenario, write an example of each. When would you choose one over the other?",
    answer: "**Application-level** binds to `app.use()`. It runs on every single route that follows it. Good for global things like body parsing or logging.\n**Route-level** binds directly into specific HTTP verb handlers like `app.get()`. Good for route-specific things like role checks.\n\n```js\n// Global Auth (App-Level) - Check EVERYTHING.\napp.use(verifyToken);\n\n// Route-Level Auth - Check ONLY this route.\napp.get('/secret', verifyToken, (req, res) => {\n  res.send('Secret data');\n});\n```"
  },
  {
    id: 29, topic: "Middleware",
    q: "You're adding file upload support to an Express backend using multer. A React frontend sends a FormData object with a title text field and an avatar file.",
    hint: "Write the full Express route that receives this request. How do you access the text field? How do you access the file?",
    answer: "```js\nconst multer = require('multer');\nconst upload = multer({ dest: 'uploads/' });\n\n// We use upload.single('avatar') to process the file.\napp.post('/profile', upload.single('avatar'), (req, res) => {\n  // Access text fields via req.body\n  const title = req.body.title;\n  \n  // Access the file info via req.file\n  const uploadedFile = req.file;\n  \n  res.json({ message: 'Success', filename: uploadedFile.filename });\n});\n```"
  },
  {
    id: 30, topic: "Middleware",
    q: "Trace through this Express code and describe exactly what happens for a GET /dashboard request with no Authorization header:\n\napp.use((req, res, next) => {\n  console.log('A:', req.method);\n  next();\n});\n\nconst auth = (req, res, next) => {\n  if (!req.headers.authorization) return res.status(401).send('Unauthorized');\n  next();\n};\n\napp.get('/dashboard', auth, (req, res) => {\n  res.send('Welcome!');\n});",
    hint: "List each middleware/handler that executes, in order, and what it does. What does the client receive?",
    answer: "1. **`app.use` (Global logger):** Executes first. Prints `A: GET` to the console. Calls `next()`.\n2. **`auth` (Route middleware for /dashboard):** Executes second. It checks `req.headers.authorization`. Since it is missing, the condition is true.\n3. **Return from `auth`:** The function correctly exits early and sends a `401 Unauthorized` HTTP response.\n4. **Final Result:** The client receives a `401 Unauthorized` text. The final `(req, res)` handler with 'Welcome!' never executes. The error middleware at the bottom (if present) never executes because no one called `next(err)`."
  },
  {
    id: 31, topic: "Middleware",
    q: "Explain what happens if a middleware function:\n(a) calls next() — what executes next?\n(b) calls next(err) — what executes next?\n(c) calls neither next() nor sends a response — what happens to the client?",
    hint: "Focus on the request lifecycle and what the client ultimately receives in each case.",
    answer: "(a) Passing `next()` jumps to the next normal matching middleware or route handler in the execution chain.\n(b) Passing `next(err)` bypasses ALL normal middleware/routes down the file and jumps strictly to the nearest Error-Handling Middleware (the one with 4 parameters).\n(c) If you call neither `next()` nor `res.send/json()`, the request **hangs forever**. The browser spinning wheel will continue until a network timeout occurs."
  },

  // ── Mixed ──────────────────────────────────────────────────
  {
    id: 32, topic: "Mixed",
    q: "A user uploads a profile photo (file + username) and after a successful upload, the app should navigate them to /profile/:id where id comes from the server response.",
    hint: "Write the complete frontend flow: FormData construction → fetch/axios call → reading the response → programmatic navigation.",
    answer: "```jsx\nimport { useNavigate } from 'react-router-dom';\nimport { useState } from 'react';\n\nfunction ProfileSetup() {\n  const [username, setUsername] = useState('');\n  const [file, setFile] = useState(null);\n  const navigate = useNavigate();\n\n  const handleSubmit = async (e) => {\n    e.preventDefault();\n    const fd = new FormData();\n    fd.append('username', username);\n    fd.append('photo', file);\n\n    const res = await fetch('/api/profiles', { method: 'POST', body: fd });\n    const data = await res.json();\n    \n    // Using useNavigate to extract the ID returned by API, \n    // and dynamically redirect.\n    navigate(`/profile/${data.newProfileId}`);\n  };\n\n  return (<form...>);\n}\n```"
  },
  {
    id: 33, topic: "Mixed",
    q: "You have a UserProfile component. It needs to:\n1. Fetch user data on mount from /api/user/:id\n2. Show a loading spinner while fetching\n3. Display an error message if the fetch fails\n4. Let the user update their profile photo (file upload preview + submit)",
    hint: "Outline which hooks you'd use for each of these requirements and why.",
    answer: "1. `useParams` inside the component to extract the `:id` from the URL string.\n2. `useEffect` to trigger the actual `fetch()` request on component mount. Put the `id` in its dependency array.\n3. Multiple `useState` hooks to track state: `const [loading, setLoading]`, `const [error, setError]`, and `const [data, setData]` for the API results.\n4. Additional `useState` hooks for the file: `const [file, setFile]` to keep track of the chosen photo, and potentially `URL.createObjectURL` logic to preview."
  },
  {
    id: 34, topic: "Mixed",
    q: "Your boss asks: \"Why does our React app show a blank page when I directly visit /settings on the production server?\"",
    hint: "Explain the root cause (client-side routing vs server routing) and describe the fix needed on the server side.",
    answer: "The root cause is a mismatch between Server-Side logic (Express) and Client-Side logic (React Router). \nWhen routing via clicking a Link internally, React Router catches the event and modifies the DOM instantly—the server never knows.\nHowever, directly refreshing or visiting `/settings` sends a GET request to the Express server for `/settings` specifically. If Express hasn't been configured, it replies 404.\n\n**Fix:** Use a catch-all route exactly at the bottom of your Express server:\n```js\napp.get('*', (req, res) => {\n  res.sendFile(path.join(__dirname, 'client/dist/index.html'));\n});\n```"
  },
  {
    id: 35, topic: "Mixed",
    q: "A junior developer suggests storing the auth token in useState so it persists across the app. A senior dev says this is wrong.",
    hint: "Why is useState wrong for this? Where should the token be stored and how should it be shared across components?",
    answer: "`useState` memory is volatile and scoped ONLY to the current component hierarchy. Even if passed way up using Context, refreshing the webpage instantly obliterates the `useState` value entirely.\n\n**Where should it be stored?**\nIt should be stored in long-term browser storage such as `localStorage` (if it's a non-critical token) or an `HTTPOnly Cookie` (standard secure approach).\n\n**Sharing across components:**\nThe best pattern is an Auth `useContext` that wraps the whole app. It initializes its value by first reading from `localStorage`, and updates the context safely."
  },

  // ── Quick ──────────────────────────────────────────────────
  { id: 36, topic: "Quick", q: "Why must e.preventDefault() be called in a form's onSubmit handler?", hint: "Think about the default browser behavior for form submissions.", answer: "Because HTML forms naturally send a synchronous GET or POST request to the server, resulting in a full-page reload. `e.preventDefault()` halts this, giving control to React to extract values and send async API requests without a reload." },
  { id: 37, topic: "Quick", q: "What is the difference between useCallback and useMemo? When would you use each?", hint: "One memoizes a function, the other memoizes a value.", answer: "`useCallback(fn, deps)` is strictly used for caching function definitions, meaning the reference address of the function isn't destroyed on rerender. `useMemo(() => value, deps)` is used to cache actual results (large numbers, filtered array maps)." },
  { id: 38, topic: "Quick", q: "Why can't you send a file using Content-Type: application/json?", hint: "Think about what JSON is and what binary data is.", answer: "JSON represents objects literally via string notations. File objects are huge binary byte buffers that lose all identity and data if forced into a string serialization like `JSON.stringify`." },
  { id: 39, topic: "Quick", q: "What is the purpose of next() in Express middleware? What is the purpose of next(err)?", hint: "One continues normal flow, the other skips to error-handling middleware.", answer: "`next()` passes the pipeline directly to the next matching route or middleware successfully. `next(err)` acts like an exception throw—abandoning normal logic and jumping instantly down to the 4-arity Error Handler." },
  { id: 40, topic: "Quick", q: "Name three built-in Express middleware functions and describe what each does.", hint: "They all come from the express package itself — no npm install needed.", answer: "1. `express.json()` evaluates request bodies to see if they are JSON, then parses and attaches it to `req.body`.\n2. `express.urlencoded()` evaluates form submissions (like `x-www-form-urlencoded`).\n3. `express.static('public')` turns a physical directory folder into an exposed static file server." },
  { id: 41, topic: "Quick", q: "What happens if you define your error-handling middleware before your routes?", hint: "Think about how Express processes middleware in order.", answer: "It will be ignored. If an error is thrown in a route downstream, it's too late for the error handler at the top of the file to catch it. Error handlers must always be placed at the absolute bottom of `server.js`." },
  { id: 42, topic: "Quick", q: "What does the * path in <Route path=\"*\" element={<NotFound />} /> match?", hint: "When does React Router reach this route?", answer: "It acts as a literal Catch-all regex pattern. It checks if the current URL matches ANY other explicit `<Route>` defined before it. If absolutely nothing matches, this triggers (acting as the 404 page)." },
  { id: 43, topic: "Quick", q: "When does useEffect run? How does the dependency array change its behavior?", hint: "There are three distinct behaviors depending on the array.", answer: "It triggers strictly after React has confirmed DOM paint operations. \nWithout Array: Triggers literally every single render.\nEmpty Array `[]`: Triggers only ONCE on mount.\nPopulated Array `[deps]`: Triggers on mount, and then subsequently ONLY if `deps` references undergo mutations." },
  { id: 44, topic: "Quick", q: "What is 'prop drilling' and why is it considered a problem?", hint: "Think about maintainability and intermediate components that don't use the props.", answer: "Prop drilling is when variables are passed across multiple layers of child components down to a grandchild—but the intermediate components don't actually use the data. This heavily worsens code maintainability." },
  { id: 45, topic: "Quick", q: "Why do you NOT need to set Content-Type: multipart/form-data manually when sending FormData with fetch?", hint: "The browser needs to include something the server depends on in that header.", answer: "If you force `Content-Type: multipart/form-data`, you lack the automatically generated 'boundary string' (e.g., `----WebKitFormBoundary...`). Mutler expects this boundary string to slice the data bytes back together accurately." },
];

/* ─── Component ─────────────────────────────────────────── */

export default function QuestionsPage() {
  const [activeTopic, setActiveTopic] = useState("All");
  const [expandedCards, setExpandedCards] = useState({});

  const filtered = activeTopic === "All"
    ? QUESTIONS
    : QUESTIONS.filter(q => q.topic === activeTopic);

  const toggleCard = (id) =>
    setExpandedCards(prev => ({ ...prev, [id]: !prev[id] }));

  // Helper to render basic markdown-ish text (backticks -> code blocks)
  const renderTextAndCode = (text) => {
    if (!text) return null;
    const parts = text.split("```");
    return parts.map((part, i) => {
      if (i % 2 === 1) {
        // Code block
        let code = part.trim();
        let lang = "";
        if (code.startsWith("jsx")) { lang = "jsx"; code = code.replace(/^jsx\n?/, ""); }
        else if (code.startsWith("js")) { lang = "js"; code = code.replace(/^js\n?/, ""); }
        
        return (
          <div key={i} className="code-block" style={{ marginTop: 12, marginBottom: 12 }}>
            {lang && (
              <div className="code-block-header">
                <div className="code-block-dots">
                  <span className="code-dot code-dot-red" />
                  <span className="code-dot code-dot-yellow" />
                  <span className="code-dot code-dot-green" />
                </div>
                <span className="code-block-label">{lang}</span>
              </div>
            )}
            <pre style={{ margin: 0 }}><code>{code}</code></pre>
          </div>
        );
      }
      // Text block: deal with newlines and bold natively somewhat
      // Using dangerouslySetInnerHTML for a naive bold replacement to keep it simple, 
      // or just split by \n.
      const lines = part.split("\n");
      return (
        <span key={i}>
          {lines.map((line, li) => {
             // quick bold trick
             const boldParts = line.split("**");
             const formattedLine = boldParts.map((bp, bi) => bi % 2 === 1 ? <strong key={bi} style={{color: 'var(--text-primary)'}}>{bp}</strong> : bp);
             return (
               <span key={li}>
                 {formattedLine}
                 {li < lines.length - 1 && <br />}
               </span>
             );
          })}
        </span>
      );
    });
  }

  return (
    <div className="article" style={{ maxWidth: 860 }}>
      <PageHeader
        badge="Exam Prep"
        icon="🎯"
        title="Exam Question Bank"
        lead="45 scenario-based questions covering all topics. Click a question to reveal the hint and answer. Great for self-testing before your exam."
      />

      {/* Stats bar */}
      <div style={statsBar}>
        {Object.entries(TOPIC_META).map(([topic, { icon, color }]) => {
          const count = QUESTIONS.filter(q => q.topic === topic).length;
          return (
            <div key={topic} style={statChip}>
              <span>{icon}</span>
              <span style={{ color, fontWeight: 600, fontSize: '0.78rem' }}>{count}</span>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{topic}</span>
            </div>
          );
        })}
      </div>

      {/* Topic filter chips */}
      <div style={filterRow}>
        {TOPICS.map(t => (
          <button
            key={t}
            onClick={() => setActiveTopic(t)}
            style={{
              ...filterBtn,
              background: activeTopic === t ? 'var(--accent)' : 'var(--bg-card)',
              borderColor: activeTopic === t ? 'var(--accent)' : 'var(--border)',
              color: activeTopic === t ? '#fff' : 'var(--text-secondary)',
            }}
          >
            {TOPIC_META[t]?.icon && <span>{TOPIC_META[t].icon} </span>}
            {t}
            {t !== "All" && (
              <span style={countBadge}>
                {QUESTIONS.filter(q => q.topic === t).length}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Question count */}
      <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: 16 }}>
        Showing {filtered.length} question{filtered.length !== 1 ? "s" : ""}
        {activeTopic !== "All" ? ` in ${activeTopic}` : ""}
      </p>

      {/* Questions */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {filtered.map(({ id, topic, q, hint, answer }) => {
          const meta = TOPIC_META[topic];
          const isOpen = expandedCards[id];
          return (
            <div key={id} style={card(isOpen)}>
              {/* Header row */}
              <div style={cardHeader} onClick={() => toggleCard(id)}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14, flex: 1 }}>
                  {/* Number badge */}
                  <span style={numBadge}>{id}</span>

                  <div style={{ flex: 1 }}>
                    {/* Topic tag */}
                    <span style={{ ...topicTag, color: meta.color, borderColor: meta.color + '44', background: meta.color + '14' }}>
                      {meta.icon} {topic}
                    </span>
                    {/* Question text */}
                    <p style={questionText}>{q}</p>
                  </div>
                </div>

                {/* Expand button */}
                <span style={chevron(isOpen)}>›</span>
              </div>

              {/* Reveal panel */}
              {isOpen && (
                <div style={expandedPanel}>
                  
                  {/* Hint */}
                  <div style={hintSection}>
                   <p style={sectionLabel('var(--text-muted)')}>💡 Hint / What to cover</p>
                   <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{hint}</p>
                  </div>

                  {/* Answer */}
                  {answer && (
                    <div style={answerSection}>
                     <p style={sectionLabel('var(--accent-light)')}>✅ Detailed Answer</p>
                     <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                       {renderTextAndCode(answer)}
                     </div>
                    </div>
                  )}

                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Tip footer */}
      <div style={tipBox}>
        <strong style={{ color: 'var(--accent-light)' }}>Exam Tip:</strong> For code-writing questions,
        always include imports, state declarations, JSX, and handler functions. A partial answer with
        correct structure scores better than a complete answer with wrong logic.
      </div>
    </div>
  );
}

/* ─── Styles ─────────────────────────────────────────────── */

const statsBar = {
  display: 'flex',
  flexWrap: 'wrap',
  gap: 10,
  marginBottom: 24,
  padding: '16px 20px',
  background: 'var(--bg-card)',
  border: '1px solid var(--border)',
  borderRadius: 'var(--radius-md)',
};

const statChip = {
  display: 'flex',
  alignItems: 'center',
  gap: 5,
};

const filterRow = {
  display: 'flex',
  flexWrap: 'wrap',
  gap: 8,
  marginBottom: 20,
};

const filterBtn = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: 4,
  padding: '6px 12px',
  border: '1px solid',
  borderRadius: '99px',
  fontSize: '0.78rem',
  fontWeight: 600,
  cursor: 'pointer',
  fontFamily: 'inherit',
  transition: 'all 0.15s ease',
};

const countBadge = {
  marginLeft: 4,
  fontSize: '0.65rem',
  opacity: 0.7,
};

const card = (isOpen) => ({
  border: `1px solid ${isOpen ? 'var(--border-accent)' : 'var(--border)'}`,
  borderRadius: 'var(--radius-md)',
  background: isOpen ? 'rgba(99,102,241,0.04)' : 'var(--bg-card)',
  overflow: 'hidden',
  transition: 'border-color 0.2s ease, background 0.2s ease',
});

const cardHeader = {
  display: 'flex',
  alignItems: 'flex-start',
  gap: 12,
  padding: '16px 18px',
  cursor: 'pointer',
  userSelect: 'none',
};

const numBadge = {
  flexShrink: 0,
  width: 26,
  height: 26,
  borderRadius: 'var(--radius-sm)',
  background: 'var(--accent-glow)',
  color: 'var(--accent-light)',
  border: '1px solid var(--border-accent)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: '0.7rem',
  fontWeight: 700,
  marginTop: 2,
};

const topicTag = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: 4,
  fontSize: '0.65rem',
  fontWeight: 700,
  letterSpacing: '0.06em',
  textTransform: 'uppercase',
  padding: '2px 8px',
  borderRadius: '99px',
  border: '1px solid',
  marginBottom: 8,
};

const questionText = {
  fontSize: '0.9rem',
  color: 'var(--text-primary)',
  lineHeight: 1.65,
  whiteSpace: 'pre-wrap',
  fontFamily: "'Inter', sans-serif",
};

const chevron = (isOpen) => ({
  fontSize: '1.3rem',
  color: 'var(--text-muted)',
  transform: isOpen ? 'rotate(90deg)' : 'rotate(0deg)',
  transition: 'transform 0.2s ease',
  flexShrink: 0,
  marginTop: 2,
  lineHeight: 1,
});

const expandedPanel = {
  borderTop: '1px solid var(--border-accent)',
  background: 'var(--bg-card)', 
};

const hintSection = {
  padding: '14px 18px',
  borderBottom: '1px dashed var(--border)',
};

const answerSection = {
  padding: '14px 18px 20px',
  background: 'var(--accent-glow)',
};

const sectionLabel = (color) => ({
  fontSize: '0.72rem', 
  fontWeight: 700, 
  color: color, 
  textTransform: 'uppercase', 
  letterSpacing: '0.08em', 
  marginBottom: 8
});

const tipBox = {
  marginTop: 40,
  padding: '16px 20px',
  borderLeft: '3px solid var(--accent)',
  background: 'var(--accent-glow)',
  borderRadius: 'var(--radius-md)',
  fontSize: '0.875rem',
  color: 'var(--text-secondary)',
  lineHeight: 1.7,
};
