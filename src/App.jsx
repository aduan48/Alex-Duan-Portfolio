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

function PlainPageClass() {
  const { pathname } = useLocation();
  const plain = PLAIN_PAGES.includes(pathname);
  useEffect(() => {
    document.body.classList.toggle('plain-page', plain);
  }, [plain]);
  return null;
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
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
        <div className="orientation-blocker">
        <h1>ALEX DUAN PORTFOLIO</h1>
        <p>Please view this content on a horizontal screen.</p>
      </div>

      <Router>
        <ScrollToTop />
        <PlainPageClass />
        <Navbar />
        <AnimatedRoutes />
      </Router>
    </div>
  )
}

export default App;