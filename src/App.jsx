import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Greet from '../components/greet';
import Nav from '../components/nav';
import ReactPropsArticle from '../components/propsArticle';
import ReactRoutingArticle from '../components/routingArticle';
import ReactHooksArticle from '../components/hooksArticle';
import RenderingListsArticle from '../components/renderingListsArticle';
import FormSubmissionArticle from '../components/formArticle';
import MediaHandlingArticle from '../components/mediaHandling';
import ExpressMiddlewareArticle from '../components/middlewareArticle';
import QuestionsPage from '../components/questionsPage';
import LastMinutePrepArticle from '../components/lastMinutePrepArticle';

/*
 BrowserRouter — stores current location, keeps UI in sync with URL.
 Routes       — scans child Route elements and renders the first match.
 Route        — maps a path to a component element.
 Link         — client-side navigation without full page reload.
*/

function App() {
  return (
    <BrowserRouter>
      <div className="app-layout">
        <Nav />
        <main className="main-content">
          <Routes>
            <Route path="/"          element={<Greet />} />
            <Route path="/props"     element={<ReactPropsArticle />} />
            <Route path="/routing"   element={<ReactRoutingArticle />} />
            <Route path="/hooks"     element={<ReactHooksArticle />} />
            <Route path="/lists"     element={<RenderingListsArticle />} />
            <Route path="/form"      element={<FormSubmissionArticle />} />
            <Route path="/media"     element={<MediaHandlingArticle />} />
            <Route path="/middleware" element={<ExpressMiddlewareArticle />} />
            <Route path="/questions"   element={<QuestionsPage />} />
            <Route path="/lastminute" element={<LastMinutePrepArticle />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;