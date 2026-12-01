import { useEffect } from 'react'
import Navbar from './components/Navbar'
import { BrowserRouter as Router, Route, Routes, useLocation } from 'react-router-dom'; 
import { Navigate } from 'react-router-dom';
import './App.css'
import Home from './pages/Home'
import Work from './pages/Work'
import Ephemeral from './pages/Ephemeral';
import Colby from './pages/Colby';
import ClubHockey from './pages/ClubHockey'
import Dragons from './pages/Dragons';
import Freelance from './pages/Freelance'
import Morrow from './pages/Morrow';
import StudioColby from './pages/StudioColby';
import About from './pages/About';
import { AnimatePresence } from 'framer-motion';
import ScrollToTop from './ScrollToTop';

// Pages with a plain light background: body gets 'plain-page', which sets the background,
// navbar and footer colors (index.css, Navbar.css, About.css). The fluid canvas lives in Home.jsx.
const PLAIN_PAGES = ['/about', '/projects'];

// Swapped once the old page has finished exiting (under the curtain), not on URL change,
// so the leaving page keeps its background during the transition.
function syncPlainPage() {
  document.body.classList.toggle('plain-page', PLAIN_PAGES.includes(window.location.pathname));
}

function AnimatedRoutes() {
  const location = useLocation();
  useEffect(() => { syncPlainPage(); }, []); // first load has no exit to wait for

  return (
    <AnimatePresence mode="wait" onExitComplete={syncPlainPage}>
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Navigate to="/" replace />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Work />} />
        <Route path="/projects/ephemeral" element={<Ephemeral />} />
        <Route path="/projects/colby" element={<Colby />} />
        <Route path="/projects/club-hockey" element={<ClubHockey />} />
        <Route path="/projects/dragons" element={<Dragons />} />
        <Route path="/projects/freelance" element={<Freelance />} />
        <Route path="/projects/morrow" element={<Morrow />} />
        <Route path="/projects/studio-colby" element={<StudioColby />} />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  return (
    <div className="App">
      <Router>
        <ScrollToTop />
        <Navbar />
        <AnimatedRoutes />
      </Router>
    </div>
  )
}

export default App;