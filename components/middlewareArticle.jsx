import { CodeBlock, Preview, InfoBox, WarnBox, PageHeader, Summary } from "./shared";

export default function ExpressMiddlewareArticle() {
  return (
    <div className="article">
      <PageHeader
        badge="Express.js"
        icon="⚙️"
        title="Express Middleware"
        lead="Middleware functions run during the request-response cycle. They have access to req, res, and next — forming a processing pipeline for every HTTP request."
      />

      {/* Section 1 */}
      <section className="section">
        <div className="section-header">
          <span className="section-number">1</span>
          <h2>What is Middleware?</h2>
        </div>
        <p>
          A middleware is just a function with three parameters: <code>req</code>,
          <code>res</code>, and <code>next</code>. It can inspect or modify the request/response,
          or pass control to the next function by calling <code>next()</code>.
        </p>

        <CodeBlock label="js">
{`// The standard middleware signature
(req, res, next) => {
  // req  → the incoming request object
  // res  → the response object (send reply here)
  // next → call to pass to the next middleware
  next();
}`}
        </CodeBlock>

        <InfoBox>
          <strong>Think of it as a pipeline:</strong> Each middleware is a step in an assembly line.
          The request flows through each step sequentially until a response is sent.
        </InfoBox>
      </section>

      {/* Section 2 — Flow */}
      <section className="section">
        <div className="section-header">
          <span className="section-number">2</span>
          <h2>Middleware Execution Flow</h2>
        </div>

        <CodeBlock label="text">
{`Request
  ↓
Middleware 1 (e.g., logger)        → calls next()
  ↓
Middleware 2 (e.g., auth check)    → calls next() or sends 401
  ↓
Route Handler                       → sends response
  ↓
Response`}
        </CodeBlock>

        <WarnBox>
          <strong>If <code>next()</code> is not called</strong> and no response is sent,
          the request will hang — the client will receive no reply and eventually time out.
        </WarnBox>
      </section>

      {/* Section 3 — Application-level */}
      <section className="section">
        <div className="section-header">
          <span className="section-number">3</span>
          <h2>Application-Level Middleware</h2>
        </div>
        <p>
          Registered with <code>app.use()</code> and runs for <strong>every</strong>{" "}
          incoming request. Order matters — middleware is executed in the order it
          is registered.
        </p>

        <CodeBlock label="js">
{`const express = require("express");
const app = express();

// ① Parse JSON bodies first
app.use(express.json());

// ② Logger runs on every request
app.use((req, res, next) => {
  console.log(\`[\${req.method}] \${req.url}\`);
  next(); // pass to next middleware
});

// ③ Route handler
app.get("/", (req, res) => {
  res.send("Home");
});`}
        </CodeBlock>

        <InfoBox>
          <strong>Common application-level middleware:</strong>
          <ul style={{ marginTop: 8 }}>
            <li><code>express.json()</code> — parses JSON request bodies</li>
            <li><code>express.urlencoded()</code> — parses HTML form data</li>
            <li><code>express.static("public")</code> — serves static files</li>
            <li><code>morgan("dev")</code> — HTTP request logger (3rd party)</li>
            <li><code>cors()</code> — enables Cross-Origin Resource Sharing (3rd party)</li>
          </ul>
        </InfoBox>
      </section>

      {/* Section 4 — Route-level */}
      <section className="section">
        <div className="section-header">
          <span className="section-number">4</span>
          <h2>Route-Level Middleware</h2>
        </div>
        <p>
          Applied only to specific routes by passing the middleware function as an
          argument before the route handler.
        </p>

        <CodeBlock label="js">
{`const auth = (req, res, next) => {
  if (!req.headers.authorization) {
    return res.status(401).send("Unauthorized"); // ← end cycle
  }
  next(); // pass if authenticated
};

// Only /dashboard runs the auth check
app.get("/dashboard", auth, (req, res) => {
  res.send("Dashboard — protected");
});

// Chain multiple middleware functions
app.get(
  "/profile",
  auth,
  (req, res, next) => {
    console.log("Second middleware");
    next();
  },
  (req, res) => {
    res.send("Profile");
  }
);`}
        </CodeBlock>
      </section>

      {/* Section 5 — Built-in */}
      <section className="section">
        <div className="section-header">
          <span className="section-number">5</span>
          <h2>Built-in Middleware</h2>
        </div>
        <p>Included in Express — no extra install needed.</p>

        <CodeBlock label="js">
{`app.use(express.json());            // Parse JSON bodies → req.body
app.use(express.urlencoded({ extended: true })); // Parse HTML form data
app.use(express.static("public"));  // Serve files from /public folder`}
        </CodeBlock>
      </section>

      {/* Section 6 — Third-party */}
      <section className="section">
        <div className="section-header">
          <span className="section-number">6</span>
          <h2>Third-Party Middleware</h2>
        </div>
        <p>
          Installed via npm and used with <code>app.use()</code>. These are the most
          commonly seen in real projects:
        </p>

        <CodeBlock label="js">
{`const cors    = require("cors");
const morgan  = require("morgan");
const multer  = require("multer");

// cors — allow cross-origin requests (e.g., from React frontend)
app.use(cors({
  origin: "http://localhost:5173", // your React dev server
}));

// morgan — log every HTTP request to the console
app.use(morgan("dev"));
// Example output: GET /api/users 200 12ms

// multer — handle multipart/form-data (file uploads)
const upload = multer({ dest: "uploads/" });

app.post("/upload", upload.single("image"), (req, res) => {
  console.log(req.file);    // file info (name, size, path)
  console.log(req.body);    // text fields from the same form
  res.json({ message: "Uploaded!" });
});`}
        </CodeBlock>

        <InfoBox>
          <strong>multer</strong> is the standard solution for file uploads in Express.
          It parses <code>multipart/form-data</code> requests (sent by FormData in React)
          and makes the file available at <code>req.file</code> (single) or
          <code>req.files</code> (multiple).
        </InfoBox>
      </section>

      {/* Section 7 — Error Middleware */}
      <section className="section">
        <div className="section-header">
          <span className="section-number">7</span>
          <h2>Error Handling Middleware</h2>
        </div>
        <p>
          Error middleware has exactly <strong>4 parameters</strong>{" "}
          <code>(err, req, res, next)</code>. Express identifies it by the arity.
          It must be defined <strong>after</strong> all routes.
        </p>

        <CodeBlock label="js">
{`// Trigger error middleware by calling next(err)
app.get("/error", (req, res, next) => {
  const err = new Error("Something went wrong");
  err.status = 500;
  next(err); // ← skip to error middleware
});

// ⬇ Must be defined AFTER all routes
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    message: err.message,
  });
});`}
        </CodeBlock>

        <WarnBox>
          <strong>All 4 params are required</strong> — even if you don't use <code>next</code>.
          If you write <code>(err, req, res)</code>, Express won't treat it as error middleware.
        </WarnBox>
      </section>

      {/* Section 8 — Complete Example */}
      <section className="section">
        <div className="section-header">
          <span className="section-number">8</span>
          <h2>Complete Example</h2>
        </div>

        <CodeBlock label="server.js">
{`const express = require("express");
const cors    = require("cors");
const morgan  = require("morgan");
const multer  = require("multer");

const app    = express();
const upload = multer({ dest: "uploads/" });

// ─── Application-level middleware ───────────────────────
app.use(cors());
app.use(morgan("dev"));
app.use(express.json());

// ─── Route-level auth middleware ─────────────────────────
const auth = (req, res, next) => {
  if (!req.headers.authorization) return res.status(401).send("Unauthorized");
  next();
};

// ─── Protected route ─────────────────────────────────────
app.get("/dashboard", auth, (req, res) => {
  res.json({ message: "Welcome to the dashboard" });
});

// ─── File upload route ───────────────────────────────────
app.post("/upload", upload.single("image"), (req, res) => {
  res.json({ file: req.file.originalname });
});

// ─── Error handler (must be last) ────────────────────────
app.use((err, req, res, next) => {
  res.status(500).json({ error: err.message });
});

app.listen(3000, () => console.log("Server on port 3000"));`}
        </CodeBlock>
      </section>

      <Summary items={[
        "Middleware = function(req, res, next) that runs in the request pipeline",
        <>Always call <code>next()</code> or send a response, never leave both undone</>,
        <><code>app.use()</code> registers global middleware; runs on every request</>,
        "Route-level middleware is passed as extra arguments before the route handler",
        <>Built-in: <code>express.json()</code>, <code>express.static()</code></>,
        <>Third-party: <code>cors</code> (CORS), <code>morgan</code> (logging), <code>multer</code> (file uploads)</>,
        "Error middleware needs exactly 4 params and must be defined after all routes",
        <>Pass an error to error middleware with <code>next(err)</code></>,
      ]} />
    </div>
  );
}