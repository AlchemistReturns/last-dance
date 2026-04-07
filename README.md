# WebPrep 🎯

A sleek, modern, single-page application built with React and Vite, designed as a comprehensive study guide and exam review platform for core Web Development topics (React & Express.js). 

WebPrep features a clean, professional "SaaS-style" dark mode aesthetic, offering focused notes, live interactive examples, and a robust scenario-based question bank to test your knowledge.

## Features ✨

* **High-Performance Architecture**: Built on Vite + React for lightning-fast HMR and optimized builds.
* **SaaS Design System**: A unified, custom dark-mode aesthetic with glass-morphism elements, custom typography (Inter + JetBrains Mono), and responsive sidebar navigation.
* **Live Interactive Demos**: Concepts aren't just explained; they are demonstrated with working, interactive React components inline.
* **Comprehensive Topic Coverage**:
  * **React Props**: Default props, PropTypes, and prop drilling.
  * **React Routing**: React Router v6, URL parameters, `NavLink`, and programmatic navigation.
  * **React Hooks**: Deep dives into `useState`, `useEffect`, `useRef`, `useContext`, and `useMemo`.
  * **Form Handling**: Controlled vs. uncontrolled inputs, validation, and submission states.
  * **Media Handling**: `FormData`, file inputs, `URL.createObjectURL` for previews, and binary uploads.
  * **Express Middleware**: The req/res pipeline, route guards, error handlers, and third-party middleware (`cors`, `morgan`, `multer`).
* **Interactive Question Bank**: 45 scenario-based exam questions with expandable, detailed answers and code snippets formatted with a custom markdown-style renderer.

## Project Structure 📁

```text
├── index.html              # Entry point with Google Fonts configuration
├── package.json            # Dependencies and scripts (React Router, Vite)
├── src/
│   ├── main.jsx            # React root mount
│   ├── App.jsx             # Main layout wrapper and Route definitions
│   └── index.css           # Global CSS and Design System tokens
├── components/             # All React components
│   ├── nav.jsx             # Responsive sidebar navigation
│   ├── shared.jsx          # Reusable UI components (PageHeader, CodeBlock, etc.)
│   ├── greet.jsx           # Hero landing page
│   ├── propsArticle.jsx    # Props documentation
│   ├── routingArticle.jsx  # Routing documentation
│   ├── hooksArticle.jsx    # Hooks documentation
│   ├── formArticle.jsx     # Forms documentation
│   ├── mediaHandling.jsx   # Media & File uploads documentation
│   ├── middlewareArticle.jsx # Express middleware documentation
│   └── questionsPage.jsx   # Topic-filtered Question Bank
```

## Getting Started 🚀

### Prerequisites
* Node.js (v18+ recommended)
* npm or yarn

### Installation
1. Clone this repository (or download the source).
2. Open your terminal in the project directory.
3. Install dependencies:
   ```bash
   npm install
   ```

### Running Locally
To launch the Vite development server:
```bash
npm run dev
```
The app will be available at `http://localhost:5173`.

## UI Components Library 🎨

The UI is built using a custom minimal component library defined in `components/shared.jsx`, ensuring consistency across all pages:
* `<PageHeader>`: Standardized page titles with custom icons and lead text.
* `<CodeBlock>`: Syntax-highlighted code snippets with macOS-style window headers.
* `<Preview>`: Sandboxed containers for rendering live, interactive functional examples.
* `<InfoBox>` & `<WarnBox>`: Highlighted callouts for tips and critical warnings.
* `<Summary>`: Bulleted recap section at the end of every topic article.

---
*Good luck with your exam!*
