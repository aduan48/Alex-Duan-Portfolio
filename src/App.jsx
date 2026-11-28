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
import About from './pages/About';
import { AnimatePresence } from 'framer-motion';
import ScrollToTop from './ScrollToTop';

import FluidCanvas from './components/FluidCanvas';

// Pages that use a plain light background instead of the fluid canvas
const PLAIN_PAGES = ['/about', '/projects'];

function BackgroundCanvas() {
  const { pathname } = useLocation();
  const plain = PLAIN_PAGES.includes(pathname);
  useEffect(() => {
    document.body.classList.toggle('plain-page', plain);
  }, [plain]);
  return plain ? null : <FluidCanvas className="gradient-canvas" />;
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
        <BackgroundCanvas />
        <Navbar />
        <AnimatedRoutes />
      </Router>
    </div>
  )
}

export default App;