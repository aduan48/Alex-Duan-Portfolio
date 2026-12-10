import Navbar from './components/Navbar'
import { BrowserRouter as Router, Route, Routes, useLocation } from 'react-router-dom'; 
import { Navigate, useParams } from 'react-router-dom';
import './App.css'
import Home from './pages/Home'
import Ephemeral from './pages/Ephemeral';
import Colby from './pages/Colby';
import ClubHockey from './pages/ClubHockey'
import Dragons from './pages/Dragons';
import Freelance from './pages/Freelance'
import ClubHockeyDesign from './pages/ClubHockeyDesign';
import Morrow from './pages/Morrow';
import StudioColby from './pages/StudioColby';
import MajorGuide from './pages/MajorGuide';
import About from './pages/About';
import Design from './pages/Design';
import Coding from './pages/Coding';
import { AnimatePresence } from 'framer-motion';
import ScrollToTop from './ScrollToTop';
import Cursor from './components/Cursor';

// Project pages used to live at /projects/<name>; links already shared (résumé, sitemap) still work
const OLD_PROJECT_URLS = {
  morrow: '/coding/morrow', 'studio-colby': '/coding/studio-colby', dragons: '/coding/dragons',
  'club-hockey': '/coding/club-hockey', colby: '/design/colby', ephemeral: '/design/ephemeral',
  freelance: '/design/freelance', 'club-hockey-design': '/design/club-hockey',
};
function OldProjectRedirect() {
  const { name } = useParams();
  return <Navigate to={OLD_PROJECT_URLS[name] ?? '/'} replace />;
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Navigate to="/" replace />} />
        <Route path="/about" element={<About />} />
        <Route path="/coding" element={<Coding />} />
        <Route path="/design" element={<Design />} />
        <Route path="/projects/:name" element={<OldProjectRedirect />} />
        <Route path="/design/ephemeral" element={<Ephemeral />} />
        <Route path="/design/colby" element={<Colby />} />
        <Route path="/coding/club-hockey" element={<ClubHockey />} />
        <Route path="/coding/dragons" element={<Dragons />} />
        <Route path="/design/freelance" element={<Freelance />} />
        <Route path="/design/club-hockey" element={<ClubHockeyDesign />} />
        <Route path="/coding/morrow" element={<Morrow />} />
        <Route path="/coding/studio-colby" element={<StudioColby />} />
        <Route path="/coding/major-guide" element={<MajorGuide />} />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  return (
    <div className="App">
      <Router>
        <ScrollToTop />
        <Cursor />
        <Navbar />
        <AnimatedRoutes />
      </Router>
    </div>
  )
}

export default App;