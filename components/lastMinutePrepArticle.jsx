import { CodeBlock, InfoBox, WarnBox, PageHeader, Summary } from "./shared";

export default function LastMinutePrepArticle() {
  return (
    <div className="article">
      <PageHeader
        badge="Exam Prep"
        icon="🚀"
        title="Last Minute Prep"
        lead="Real code scaffolds for the five most common exam challenges — Axios setup, Express boilerplate, multi-image upload (front + back), JWT authentication, and custom React hooks. Study the patterns, not just the syntax."
      />

      {/* ─── 1. Axios Setup ──────────────────────────────────── */}
      <section className="section">
        <div className="section-header">
          <span className="section-number">1</span>
          <h2>Axios Instance Setup</h2>
        </div>
        <p>
          Instead of importing <code>axios</code> directly everywhere, create a
          pre-configured <strong>instance</strong> with a shared <code>baseURL</code> and
          default headers. This means you never repeat the base URL in every call — just
          call <code>api.get("/workouts")</code> and the base is already there.
        </p>

        <CodeBlock label="api.js">
{`import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:3001/api/workouts",
    headers: {
        "Content-Type": "application/json",
    },
});

export default api;`}
        </CodeBlock>

        <InfoBox>
          <strong>Why an instance?</strong> Centralises config changes — if your backend
          port changes, you update it in one place. You can also attach interceptors
          (e.g., auto-attach an auth token to every request) on the instance rather than
          each individual call.
        </InfoBox>

        <p>
          Use it anywhere in your React app by importing the instance:
        </p>

        <CodeBlock label="anyComponent.jsx">
{`import api from "./api";

// GET  → api.get("/")         hits GET http://localhost:3001/api/workouts/
// POST → api.post("/", body)  hits POST http://localhost:3001/api/workouts/
const res = await api.get("/");
console.log(res.data);`}
        </CodeBlock>
      </section>

      {/* ─── 2. Basic Express Configuration ─────────────────── */}
      <section className="section">
        <div className="section-header">
          <span className="section-number">2</span>
          <h2>Basic Express Configuration</h2>
        </div>
        <p>
          Every Express server follows the same skeleton: create the app, mount
          middleware in order, then start listening. The order of{" "}
          <code>app.use()</code> calls matters — middleware runs top-to-bottom.
        </p>

        <CodeBlock label="server.js">
{`const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

// 1️⃣  Parse JSON bodies — must come first so req.body is available
app.use(express.json());

// 2️⃣  CORS — allow the React dev server to reach this API
app.use(
    cors({
        origin: "http://localhost:1234", // React dev server
        methods: ["GET", "POST", "PATCH", "DELETE"],
        credentials: true,
    }),
);

// 3️⃣  Logging middleware — runs on every request
app.use((req, res, next) => {
    console.log(\`\${req.method} request for \${req.url}\`);
    next(); // ← must call next() or the request hangs
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(\`Server is running on http://localhost:\${PORT}\`);
});`}
        </CodeBlock>

        <InfoBox>
          <strong>Key rules to remember:</strong>
          <ul style={{ marginTop: 8 }}>
            <li>
              <code>express.json()</code> must be registered <em>before</em> any route
              that reads <code>req.body</code>.
            </li>
            <li>
              <code>cors()</code> must be registered before your routes, otherwise
              pre-flight OPTIONS requests fail.
            </li>
            <li>
              Every custom middleware <strong>must</strong> call <code>next()</code> or
              send a response — doing neither leaves the request hanging.
            </li>
          </ul>
        </InfoBox>

        <WarnBox>
          Store secrets like <code>PORT</code>, DB connection strings, and API keys in a{" "}
          <code>.env</code> file and access them via <code>process.env.*</code>. Never
          hard-code them.
        </WarnBox>
      </section>

      {/* ─── 3. Multiple Image Upload ────────────────────────── */}
      <section className="section">
        <div className="section-header">
          <span className="section-number">3</span>
          <h2>Multiple Image Upload</h2>
        </div>
        <p>
          Image uploads require coordination between the frontend (building a{" "}
          <code>FormData</code> payload) and the backend (parsing it with{" "}
          <strong>multer</strong> and storing files via <strong>Cloudinary</strong>).
        </p>

        {/* 3.1 Frontend */}
        <div className="section-header" style={{ marginTop: "1.5rem" }}>
          <span className="section-number" style={{ fontSize: "0.85rem" }}>3.1</span>
          <h2 style={{ fontSize: "1.1rem" }}>Frontend — React Component</h2>
        </div>
        <p>
          Use <strong>controlled state</strong> for text fields and a separate state
          variable for the file(s). On submit, build a <code>FormData</code> object —
          this is the only way to send files over HTTP. Set{" "}
          <code>encType="multipart/form-data"</code> on the form tag.
          Notice <code>multiple</code> on the file input allows selecting several files.
        </p>

        <CodeBlock label="FileUpload.jsx">
{`function FileUpload() {
    const [formData, setFormData] = useState({ name: "", gender: "" });
    const [image, setImage] = useState(null);

    // Generic controlled-input handler using computed property name
    const handleChange = (e) => {
        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    const handleImageChange = (e) => {
        console.log("Selected file:", e.target.files[0]);
        setImage(e.target.files[0]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const data = new FormData(); // ← native browser API

            data.append("name", formData.name);
            data.append("gender", formData.gender);

            // Append each selected file under the same field name "images"
            for (let i = 0; i < files.length; i++) {
                data.append("images", files[i]); // note: use "data", not "formData"
            }

            await api.post("/upload", data);

            alert("Form submitted");
            setFormData({ name: "" });
            setImage(null);
        } catch (err) {
            console.error(err.response?.data?.error || "Something went wrong");
        }
    };

    return (
        <form onSubmit={handleSubmit} encType="multipart/form-data">
            <input name="name" placeholder="name"
                value={formData.name} onChange={handleChange} />

            <select name="difficulty" value={formData.difficulty} onChange={handleChange}>
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Very Hard</option>
            </select>

            {/* multiple → lets the user pick several files at once */}
            <input type="file" name="image" accept="image/*"
                onChange={handleImageChange} multiple />

            <button type="submit">Upload data</button>
        </form>
    );
}`}
        </CodeBlock>

        <WarnBox>
          <strong>Common mistake:</strong> Inside <code>handleSubmit</code> the{" "}
          variable holding the <code>FormData</code> object is named <code>data</code>,
          not <code>formData</code> (which is the React state). Appending to{" "}
          <code>formData</code> by accident overwrites your state instead of building
          the payload.
        </WarnBox>

        {/* 3.2 Backend */}
        <div className="section-header" style={{ marginTop: "1.5rem" }}>
          <span className="section-number" style={{ fontSize: "0.85rem" }}>3.2</span>
          <h2 style={{ fontSize: "1.1rem" }}>Backend — Multer + Cloudinary</h2>
        </div>
        <p>
          <strong>multer</strong> parses the incoming <code>multipart/form-data</code>{" "}
          request. <strong>multer-storage-cloudinary</strong> replaces the default
          disk/memory storage with one that automatically streams each file to your
          Cloudinary account. After the upload, Cloudinary's URL is available at{" "}
          <code>file.path</code>.
        </p>

        <CodeBlock label="server.js (upload route)">
{`const cloudinary = require("cloudinary").v2;
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const multer = require("multer");

// 1️⃣  Configure Cloudinary credentials (from .env)
cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.CLOUD_API_KEY,
    api_secret: process.env.CLOUD_API_SECRET,
});

// 2️⃣  Create a Cloudinary-backed storage engine
const storage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: "multi-image-uploads",
        allowedFormats: ["jpeg", "png", "jpg", "gif", "webp"],
    },
});

// 3️⃣  Create the multer instance — limits each file to 5 MB
const upload = multer({
    storage: storage,
    limits: { fileSize: 5 * 1024 * 1024 },
});

// 4️⃣  Route — upload.array("images", 10) allows up to 10 files
app.post("/upload", upload.array("images", 10), (req, res) => {
    try {
        if (!req.files || req.files.length === 0) {
            return res.status(400).json({ message: "No images uploaded" });
        }

        // multer-storage-cloudinary stores the public URL in file.path
        const imageUrls = req.files.map((file) => file.path);

        res.status(200).json({
            message: "Images uploaded successfully",
            urls: imageUrls,
        });
    } catch (error) {
        console.error("Error during upload:", error);
        res.status(500).json({
            message: "Error uploading images",
            error: error.message,
        });
    }
});`}
        </CodeBlock>

        <InfoBox>
          <strong>upload.single vs upload.array</strong>
          <ul style={{ marginTop: 8 }}>
            <li><code>upload.single("image")</code> — one file → <code>req.file</code></li>
            <li><code>upload.array("images", 10)</code> — up to 10 files → <code>req.files</code> (array)</li>
            <li><code>upload.fields([...])</code> — multiple named fields each with their own files</li>
          </ul>
          The string <code>"images"</code> must match the field name used in{" "}
          <code>data.append("images", file)</code> on the frontend.
        </InfoBox>
      </section>

      {/* ─── 4. JWT Authentication ───────────────────────────── */}
      <section className="section">
        <div className="section-header">
          <span className="section-number">4</span>
          <h2>Authentication with JWT</h2>
        </div>
        <p>
          JWT (JSON Web Token) is a compact, self-contained way to transmit identity
          claims between client and server. The server signs a token on login — the
          client stores it and sends it with every protected request. The server just
          verifies the signature; no session store needed.
        </p>

        <CodeBlock label="auth.js">
{`const jwt = require("jsonwebtoken")
const SECRET_KEY = "super_secret_key" // ← use process.env.JWT_SECRET in real projects

// ── Token utilities ──────────────────────────────────────────────

function generateToken(user) {
  return jwt.sign(
    { id: user.id, email: user.email }, // payload — data embedded in the token
    SECRET_KEY,
    { expiresIn: "1h" }                 // token expires after 1 hour
  )
}

function verifyToken(token) {
  return jwt.verify(token, SECRET_KEY)  // throws if invalid or expired
}

// ── Login handler ────────────────────────────────────────────────

async function login(req, res) {
  const { email, password } = req.body
  const user = await User.findOne({ email })

  if (!user || !(bcrypt.compare(password, user.password))) {
    return res.status(401).json({ message: "Invalid credentials" })
  }

  const token = generateToken(user)
  res.json({
    token: token,   // client stores this (localStorage or httpOnly cookie)
    userId: user.id
  })
}

// ── Auth middleware ──────────────────────────────────────────────
// Expects header:  Authorization: Bearer <token>

function authMiddleware(req, res, next) {
  const header = req.headers["authorization"]
  if (!header) return res.status(403).send("No token")

  const token = header.split(" ")[1] // "Bearer <token>" → take index 1

  try {
    const decoded = verifyToken(token) // throws if bad
    req.user = decoded                 // attach payload to request
    next()                             // proceed to route handler
  } catch {
    return res.status(401).send("Invalid token")
  }
}

// ── Protected route ──────────────────────────────────────────────

app.get("/profile", authMiddleware, (req, res) => {
  res.json({
    message: "Protected route",
    user: req.user   // the decoded JWT payload: { id, email, iat, exp }
  })
})`}
        </CodeBlock>

        <InfoBox>
          <strong>JWT flow in 4 steps:</strong>
          <ol style={{ marginTop: 8 }}>
            <li>Client sends credentials → server validates them.</li>
            <li>Server signs a token with a secret key and returns it.</li>
            <li>Client stores the token and attaches it to future requests via the <code>Authorization: Bearer &lt;token&gt;</code> header.</li>
            <li>Server verifies the signature on every request — no DB lookup needed.</li>
          </ol>
        </InfoBox>

        <WarnBox>
          <strong>Never store the JWT secret in source code.</strong> Use{" "}
          <code>process.env.JWT_SECRET</code> and load it from a <code>.env</code> file.
          A compromised secret lets anyone forge tokens.
        </WarnBox>
      </section>

      {/* ─── 5. Custom Hooks ─────────────────────────────────── */}
      <section className="section">
        <div className="section-header">
          <span className="section-number">5</span>
          <h2>Custom Hooks in React</h2>
        </div>
        <p>
          A custom hook is just a <strong>regular JavaScript function</strong> whose name
          starts with <code>use</code> that calls one or more built-in React hooks
          internally. It lets you extract repetitive stateful logic out of components and
          reuse it anywhere — no HOCs, no render props.
        </p>

        <CodeBlock label="useCounter.js">
{`function useCounter(initialValue = 0) {
  const [count, setCount] = useState(initialValue);

  // Encapsulate the update logic — consumers never manipulate setCount directly
  const increment = () => setCount(prevCount => prevCount + 1);
  const decrement = () => setCount(prevCount => prevCount - 1);
  const reset     = () => setCount(initialValue);

  // Return as an object so the caller can destructure by name
  return { count, increment, decrement, reset };
}`}
        </CodeBlock>

        <p>
          Consuming the hook is clean — just destructure what you need:
        </p>

        <CodeBlock label="CounterComponent.jsx">
{`function CounterComponent() {
  // Start count at 10; get back the value and all three actions
  const { count, increment, decrement, reset } = useCounter(10);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={increment}>Increment</button>
      <button onClick={decrement}>Decrement</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}`}
        </CodeBlock>

        <InfoBox>
          <strong>Rules of hooks (apply to custom hooks too):</strong>
          <ul style={{ marginTop: 8 }}>
            <li>Only call hooks at the <strong>top level</strong> — not inside loops, conditions, or nested functions.</li>
            <li>Only call hooks from <strong>React function components</strong> or other custom hooks.</li>
            <li>The <code>use</code> prefix is mandatory — React uses it to enforce the rules above.</li>
          </ul>
        </InfoBox>

        <InfoBox>
          <strong>Return shape — object vs array:</strong>
          <ul style={{ marginTop: 8 }}>
            <li>
              <strong>Object</strong> <code>{"{ count, increment }"}</code> — callers
              destructure by <em>name</em>. Great when there are many return values or
              you only need some of them.
            </li>
            <li>
              <strong>Array</strong> <code>[count, setCount]</code> — callers can rename
              freely, like <code>useState</code> does. Useful for simple pairs.
            </li>
          </ul>
        </InfoBox>
      </section>

      <Summary items={[
        <>Create an <code>axios.create()</code> instance to share <code>baseURL</code> and headers across the app</>,
        <>Express middleware order matters — <code>express.json()</code> before routes, <code>cors()</code> before routes, error handler last</>,
        <>Frontend uploads use <code>new FormData()</code> + <code>data.append()</code>; backend uses <code>multer</code> to parse the payload</>,
        <><code>upload.single()</code> → <code>req.file</code> | <code>upload.array()</code> → <code>req.files</code>; field name must match frontend</>,
        <>JWT: server signs token on login → client sends it as <code>Authorization: Bearer &lt;token&gt;</code> → server verifies signature</>,
        <>Auth middleware extracts the token from the header, verifies it, and attaches the decoded payload to <code>req.user</code></>,
        <>Custom hooks are plain functions starting with <code>use</code> that contain hook calls — extract and reuse stateful logic across components</>,
        <>Return an object from custom hooks when exposing multiple values; callers can destructure only what they need</>,
      ]} />
    </div>
  );
}
