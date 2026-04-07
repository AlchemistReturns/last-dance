# WebPrep — Exam Question Bank
### Scenario-Based Questions · React & Express

---

## 🪝 React Hooks

**Q1.** You are building a fitness tracker app. When a user opens the **Dashboard** page, the app needs to fetch their workout history from the server and display it. The data should reload whenever the user selects a different month from a dropdown.
> Which hook(s) would you use? Write a code skeleton showing how you would handle the fetch, the loading state, and the re-fetch when the month changes.

---

**Q2.** A teammate writes the following code and complains that the counter never updates correctly:
```js
const [count, setCount] = useState(0);

function handleTripleClick() {
  setCount(count + 1);
  setCount(count + 1);
  setCount(count + 1);
}
```
> Explain why this bug occurs. How do you fix it? Write the corrected version.

---

**Q3.** You're building a search bar. You want to **focus** the input field automatically when the page loads, without causing any re-renders. 
> Which hook is appropriate? Why would `useState` be the wrong choice here? Write the code.

---

**Q4.** Your app has a theme toggle (dark/light). The currently selected theme must be accessible in the `Navbar`, `Sidebar`, and several deeply nested `Card` components — without passing it as a prop through every level.
> Which hook solves this? Show the full setup: creating the context, providing the value, and consuming it inside a child component.

---

**Q5.** You have an expensive function that filters and sorts a list of 10,000 products. This runs inside a component that also has a search text input that re-renders the component on every keystroke. The filter depends only on a `category` state, not the search text.
> Identify the performance problem. Which hook fixes it? Write the before and after code.

---

**Q6.** A component receives an `onSave` callback prop from its parent. A junior dev wraps it in `useCallback`. The senior dev says it's unnecessary here.
> Under what condition is `useCallback` actually useful? When is it overkill?

---

**Q7.** Match each scenario to the correct hook:

| Scenario | Hook |
|---|---|
| Store whether a modal is open or closed | ? |
| Run code when a component is removed from the DOM | ? |
| Access a text input's DOM node directly | ? |
| Share the logged-in user across the entire app | ? |
| Cache the result of a costly sort function | ? |
| Prevent a callback from being recreated every render | ? |

---

## 📦 React Props

**Q8.** You're building a UI component library. Your `Button` component must work in all these ways:
```jsx
<Button label="Submit" />                    // default: primary style
<Button label="Cancel" variant="secondary" />
<Button label="Delete" variant="danger" onClick={handleDelete} />
```
> Write the `Button` component using destructured props with default values. What happens if `onClick` is not passed and the user clicks the button?

---

**Q9.** A `ProductCard` component is receiving 12 props from its parent across 3 intermediate components that don't use any of them — they just pass them down.
> What problem is this called? What is the recommended React solution? Write a code example showing the problem and the fix.

---

**Q10.** Your colleague writes:
```jsx
function Child({ data }) {
  data.name = "Modified"; // directly mutating the prop
  return <p>{data.name}</p>;
}
```
> Why is this wrong? What can go wrong at runtime? What is the correct approach?

---

**Q11.** You need a `Layout` component that wraps any page with a header and footer, and renders whatever page content is placed inside it.
```jsx
<Layout>
  <DashboardPage />
</Layout>
```
> Write the `Layout` component. Which special prop makes this work?

---

## 🔀 React Routing

**Q12.** A user is on the `/checkout` page and completes their order. After the API responds successfully, they should be sent to `/order-confirmation` — and pressing the browser **Back** button should **not** return them to `/checkout`.
> Which hook and which navigation option achieves this? Write the relevant code.

---

**Q13.** You're building a blog. The URL `/post/42` should render a `PostDetail` component that fetches post #42 from the API.
> Write the Route definition and the component, including how to extract `42` from the URL.

---

**Q14.** Your app has a navigation bar with links to Home, About, and Contact. The currently active link should appear **bold and purple**; all others should appear grey.
> Write the nav using the appropriate React Router component. Why is plain `<Link>` insufficient here?

---

**Q15.** A user directly types `http://yourdomain.com/profile` into the browser. The page shows a blank screen instead of the Profile component.
> What is the likely cause? What are two possible fixes (one frontend, one server-side)?

---

**Q16.** Explain the difference between:
- `<Route path="/user" element={<User />} />`
- `<Route path="/user/:id" element={<UserDetail />} />`
- `<Route path="*" element={<NotFound />} />`

> For each one, give a URL that would match it and one that would not.

---

## 📝 Form Handling

**Q17.** A friend is building a **gym management system** where a trainer can create a member profile. The form has: member name, email, membership type (dropdown), start date, and a profile photo.
> Write the complete React frontend code for this form, including: controlled inputs for text/select fields, file input for the photo, a loading state during submission, and error display.

---

**Q18.** A user fills in a registration form and clicks Submit 5 times because the page didn't respond. Your API ends up creating 5 accounts.
> How do you prevent this at the frontend level? Write the code pattern.

---

**Q19.** What is the difference between a **controlled** and an **uncontrolled** input in React?
> Give a code example of each. In which situation would you prefer uncontrolled inputs?

---

**Q20.** A form has a "Save Draft" button and a "Publish" button. Both send the same data to the same endpoint, but with a different `status` field (`"draft"` or `"published"`).
> Without using two separate `onSubmit` handlers, how do you handle this? Write the code.

---

**Q21.** You're validating a password field. The rules are: minimum 8 characters, at least one number. The error message should appear **as the user types**, not only on submit.
> Write the input component with inline, real-time validation feedback.

---

## 🖼️ Media Handling

**Q22.** Your friend is building an **Instagram-like** app. Users can select a photo, see a preview before uploading, and then submit it with a caption. Write the frontend React code for this feature.
> Your answer must include: file input with `accept`, local preview with `URL.createObjectURL`, a caption text field, and the FormData submission logic.

---

**Q23.** A developer writes this and wonders why the server receives no file:
```js
await fetch("/api/upload", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ file: selectedFile, title: "photo" }),
});
```
> Identify two bugs. Write the corrected version.

---

**Q24.** What is `FormData`? Why is it needed for file uploads when you're already comfortable using `JSON.stringify`?
> Give a concrete analogy and show how to append multiple fields (text + file) to a FormData object.

---

**Q25.** After a user uploads a profile picture, your React component should display the new image immediately — before the page refreshes.
> Explain two ways to do this. Which is better UX and why?

---

## ⚙️ Express Middleware

**Q26.** You are building a REST API for a university portal. Every request to `/admin/*` routes must verify that the user is an administrator. Every request to `/api/*` must log the method, URL, and timestamp. All requests must parse JSON bodies.
> Design the middleware stack for this server. Write the `app.use()` calls in the correct order and explain why order matters.

---

**Q27.** A student writes:
```js
app.get("/data", (req, res, next) => {
  const result = riskyOperation();
  res.json(result);
});

app.use((err, req, res) => {         // ← bug here
  res.status(500).json({ error: err.message });
});
```
> Find both bugs. What rule have they broken? Write the fixed version.

---

**Q28.** What is the difference between **application-level** and **route-level** middleware?
> Using an authentication scenario, write an example of each. When would you choose one over the other?

---

**Q29.** You're adding file upload support to an Express backend using `multer`. A React frontend sends a `FormData` object with a `title` text field and an `avatar` file.
> Write the full Express route that receives this request. How do you access the text field? How do you access the file?

---

**Q30.** Trace through this Express code and describe exactly what happens for a `GET /dashboard` request with **no Authorization header**:
```js
app.use((req, res, next) => {
  console.log("A:", req.method);
  next();
});

const auth = (req, res, next) => {
  if (!req.headers.authorization) return res.status(401).send("Unauthorized");
  next();
};

app.get("/dashboard", auth, (req, res) => {
  res.send("Welcome!");
});

app.use((err, req, res, next) => {
  res.status(500).send("Error");
});
```
> List each middleware/handler that executes, in order, and what it does. What does the client receive?

---

**Q31.** Explain what happens if a middleware function:
- (a) calls `next()` — what executes next?
- (b) calls `next(err)` — what executes next?
- (c) calls neither `next()` nor sends a response — what happens to the client?

---

## 🔀 Cross-Topic / Mixed Scenarios

**Q32.** A user uploads a profile photo (file + username) and after a successful upload, the app should navigate them to `/profile/:id` where `id` comes from the server response.
> Write the complete frontend flow: FormData construction → fetch/axios call → reading the response → programmatic navigation.

---

**Q33.** You have a `UserProfile` component. It needs to:
1. Fetch user data on mount from `/api/user/:id`
2. Show a loading spinner while fetching
3. Display an error message if the fetch fails
4. Let the user update their profile photo (file upload preview + submit)
> Outline which hooks you'd use for each of these requirements and why.

---

**Q34.** Your boss asks: "Why does our React app show a blank page when I directly visit `/settings` on the production server?"
> Explain the root cause (client-side routing vs server routing) and describe the fix needed on the server side.

---

**Q35.** A junior developer suggests storing the auth token in `useState` so it persists across the app. A senior dev says this is wrong.
> Why is `useState` wrong for this? Where should the token be stored and how should it be shared across components?

---

## 💡 Quick Concept Checks (Short Answer)

**Q36.** Why must `e.preventDefault()` be called in a form's `onSubmit` handler?

**Q37.** What is the difference between `useCallback` and `useMemo`? When would you use each?

**Q38.** Why can't you send a file using `Content-Type: application/json`?

**Q39.** What is the purpose of `next()` in Express middleware? What is the purpose of `next(err)`?

**Q40.** Name three built-in Express middleware functions and describe what each does.

**Q41.** What happens if you define your error-handling middleware before your routes?

**Q42.** What does the `*` path in `<Route path="*" element={<NotFound />} />` match?

**Q43.** When does `useEffect` run? How does the dependency array change its behavior?

**Q44.** What is "prop drilling" and why is it considered a problem?

**Q45.** Why do you NOT need to set `Content-Type: multipart/form-data` manually when sending FormData with `fetch`?

---

> **Tip:** For code-writing questions, always include: imports, state declarations, the JSX, and any handler functions. A partial answer with correct structure scores better than a complete answer with wrong logic.
