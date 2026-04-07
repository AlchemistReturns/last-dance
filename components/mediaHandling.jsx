import { useState } from "react";
import { CodeBlock, Preview, InfoBox, WarnBox, PageHeader, Summary } from "./shared";

export default function MediaHandlingArticle() {
  return (
    <div className="article">
      <PageHeader
        badge="React"
        icon="🖼️"
        title="Media Handling"
        lead="Uploading and displaying files (images, videos, documents) requires FormData because JSON cannot serialize binary data."
      />

      {/* Section 1 — Problem */}
      <section className="section">
        <div className="section-header">
          <span className="section-number">1</span>
          <h2>Why JSON Fails for Files</h2>
        </div>
        <p>
          JSON is a text format — it cannot represent binary data like image bytes.
          If you try to include a file object in a JSON payload, you'll send
          <code>[object Object]</code> instead of the actual file.
        </p>

        <CodeBlock label="js">
{`// ❌ This will NOT work — file is binary, not a string
const data = {
  title: "My Photo",
  image: file        // file is a File object (binary)
};

fetch("/api/upload", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(data), // ← file becomes "[object File]"
});`}
        </CodeBlock>

        <WarnBox>
          <strong>Do NOT set Content-Type manually</strong> when using FormData.
          The browser automatically sets <code>multipart/form-data</code> with the correct
          boundary string. If you override it, the server won't be able to parse the data.
        </WarnBox>
      </section>

      {/* Section 2 — FormData */}
      <section className="section">
        <div className="section-header">
          <span className="section-number">2</span>
          <h2>Using FormData</h2>
        </div>
        <p>
          <code>FormData</code> is a browser API that constructs a
          <code>multipart/form-data</code> payload — the same format HTML forms use natively.
          It can hold text fields and binary files together.
        </p>

        <CodeBlock label="js">
{`const formData = new FormData();

// Append text fields
formData.append("title", "My Workout");
formData.append("category", "fitness");

// Append a file
formData.append("image", file);   // file = File object from input

// Inspect entries (for debugging)
for (let [key, val] of formData.entries()) {
  console.log(key, val);
}`}
        </CodeBlock>

        <Preview>
          <FormDataExample />
        </Preview>
      </section>

      {/* Section 3 — file input + accept */}
      <section className="section">
        <div className="section-header">
          <span className="section-number">3</span>
          <h2>File Input & the accept Attribute</h2>
        </div>
        <p>
          Use <code>input type="file"</code> to let users select files. The{" "}
          <code>accept</code> attribute restricts which file types the picker shows.
          The selected file is available at <code>e.target.files[0]</code>.
        </p>

        <CodeBlock label="jsx">
{`const [file, setFile] = useState(null);

<input
  type="file"
  accept="image/*"          // only image types
  // accept=".jpg,.png,.webp" // or explicit extensions
  onChange={(e) => setFile(e.target.files[0])}
/>

{file && <p>Selected: {file.name} ({(file.size / 1024).toFixed(1)} KB)</p>}`}
        </CodeBlock>

        <Preview>
          <FileInputExample />
        </Preview>
      </section>

      {/* Section 4 — Submit */}
      <section className="section">
        <div className="section-header">
          <span className="section-number">4</span>
          <h2>Submitting with fetch / axios</h2>
        </div>
        <p>
          Pass the <code>FormData</code> object directly as the request body.
          Do <em>not</em> set <code>Content-Type</code> — the browser sets it automatically.
        </p>

        <CodeBlock label="js">
{`const handleSubmit = async (e) => {
  e.preventDefault();

  const formData = new FormData();
  formData.append("title", title);
  formData.append("file", file);

  // ✅ Using fetch
  const res = await fetch("/api/upload", {
    method: "POST",
    body: formData,
    // ← No Content-Type header! Browser sets it automatically
  });

  // ✅ Using axios
  await axios.post("/api/upload", formData);
  // axios also skips Content-Type automatically for FormData
};`}
        </CodeBlock>

        <Preview>
          <UploadForm />
        </Preview>
      </section>

      {/* Section 5 — URL.createObjectURL */}
      <section className="section">
        <div className="section-header">
          <span className="section-number">5</span>
          <h2>Local Preview with URL.createObjectURL()</h2>
        </div>
        <p>
          Before uploading, you can show a preview using <code>URL.createObjectURL()</code>.
          This creates a temporary local URL pointing to the file in memory —
          no network request needed.
        </p>

        <CodeBlock label="jsx">
{`const [preview, setPreview] = useState(null);

const handleChange = (e) => {
  const file = e.target.files[0];
  if (!file) return;

  // Creates a local blob URL: "blob:http://localhost:5173/..."
  const objectUrl = URL.createObjectURL(file);
  setPreview(objectUrl);

  // ⚠ Clean up to avoid memory leaks
  return () => URL.revokeObjectURL(objectUrl);
};

<input type="file" accept="image/*" onChange={handleChange} />
{preview && <img src={preview} alt="Preview" />}`}
        </CodeBlock>

        <Preview>
          <ImagePreview />
        </Preview>

        <InfoBox>
          <strong>Memory management:</strong> Call <code>URL.revokeObjectURL(url)</code> when
          you no longer need the preview to free the memory held by the blob object.
          In React you can do this in a <code>useEffect</code> cleanup.
        </InfoBox>
      </section>

      {/* Section 6 — Displaying from backend */}
      <section className="section">
        <div className="section-header">
          <span className="section-number">6</span>
          <h2>Displaying Uploaded Media from Backend</h2>
        </div>
        <p>
          After a successful upload, the backend typically returns the URL where the file
          is stored (e.g., a CDN URL or a path served statically). Use that URL directly
          in an <code>&lt;img&gt;</code> tag.
        </p>

        <CodeBlock label="jsx">
{`// After upload response:
const { imageUrl } = await res.json();
// imageUrl = "https://cdn.example.com/uploads/photo.jpg"

// Display it:
<img
  src={imageUrl}
  alt="Uploaded photo"
  style={{ width: "300px", borderRadius: "8px" }}
/>

// Video works the same way:
<video src={videoUrl} controls />`}
        </CodeBlock>
      </section>

      <Summary items={[
        "JSON cannot send binary files — it turns them into strings",
        <>Use <code>FormData</code> to package files + text fields together</>,
        <>The <code>accept</code> attribute on file inputs filters allowed file types</>,
        <>Do NOT manually set <code>Content-Type</code> when sending FormData</>,
        <><code>URL.createObjectURL(file)</code> creates a local preview URL without a network request</>,
        <>Call <code>URL.revokeObjectURL(url)</code> after preview to free memory</>,
        "After upload, display backend-returned URL with img/video tags",
      ]} />
    </div>
  );
}

/* --- Examples --- */

function FormDataExample() {
  const [file, setFile] = useState(null);
  const [entries, setEntries] = useState([]);

  const buildFormData = () => {
    if (!file) return;
    const fd = new FormData();
    fd.append("title", "My Upload");
    fd.append("file", file);
    setEntries([...fd.entries()].map(([k, v]) => ({ k, v: v instanceof File ? v.name : v })));
  };

  return (
    <div>
      <input type="file" onChange={e => setFile(e.target.files[0])} accept="image/*" />
      <button onClick={buildFormData} style={{ marginTop: 8 }}>Build FormData</button>
      {entries.length > 0 && (
        <div style={{ marginTop: 10, fontSize: '0.8rem' }}>
          <p style={{ marginBottom: 6 }}>FormData entries:</p>
          {entries.map(({ k, v }) => (
            <p key={k} style={{ fontFamily: 'monospace', fontSize: '0.78rem' }}>
              <span style={{ color: 'var(--accent-light)' }}>{k}</span>: {v}
            </p>
          ))}
        </div>
      )}
    </div>
  );
}

function FileInputExample() {
  const [file, setFile] = useState(null);

  return (
    <div>
      <input
        type="file"
        accept="image/*"
        onChange={e => setFile(e.target.files[0])}
      />
      {file && (
        <p style={{ fontSize: '0.82rem', marginTop: 8 }}>
          📄 <strong>{file.name}</strong> — {(file.size / 1024).toFixed(1)} KB — {file.type}
        </p>
      )}
    </div>
  );
}

function UploadForm() {
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!file) { setStatus("⚠ Please select a file first"); return; }
    const formData = new FormData();
    formData.append("file", file);
    setStatus("✓ FormData ready — would send to server now");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input type="file" onChange={e => setFile(e.target.files[0])} />
      <button type="submit">Upload</button>
      {status && (
        <p style={{
          marginTop: 8,
          fontSize: '0.82rem',
          color: status.startsWith("✓") ? '#28c840' : '#fbbf24'
        }}>
          {status}
        </p>
      )}
    </form>
  );
}

function ImagePreview() {
  const [image, setImage] = useState(null);

  const handleChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImage(URL.createObjectURL(file));
  };

  return (
    <div>
      <input type="file" accept="image/*" onChange={handleChange} />
      {image && (
        <img
          src={image}
          alt="Local preview"
          style={{
            width: "180px",
            height: "120px",
            objectFit: "cover",
            marginTop: "12px",
            borderRadius: "var(--radius-sm)",
            border: "1px solid var(--border)",
            display: "block",
          }}
        />
      )}
    </div>
  );
}