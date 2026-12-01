import React, { useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import '../styles/Navbar.css';
import resume from '../assets/Alexander Duan Resume.pdf';

function Navbar() {
  const [openLinks, setOpenLinks] = useState(true);
  const location = useLocation();
  const navigate = useNavigate();
  const isHidden = location.pathname === '/projects/ephemeral' || location.pathname === '/projects/colby' || location.pathname === '/projects/club-hockey' || location.pathname === '/projects/dragons' || location.pathname === '/projects/freelance' || location.pathname === '/projects/morrow' || location.pathname === '/projects/studio-colby';

  const toggleNavbar = () => {
    setOpenLinks(!openLinks);
  };

  // --- SCROLL TO CONTACT LOGIC ---
  const handleContactClick = (e) => {
    e.preventDefault(); 

    if (location.pathname === '/home' || location.pathname === '/') {
      const contactSection = document.getElementById('contact-section');
      contactSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      navigate('/', { state: { scrollToContact: true } });
    }
  };

  return (
    <div className={`navbar ${!openLinks ? 'menu-closed' : ''} ${isHidden ? 'hidden-nav' : ''}`}>
      <div className='leftSide'> 
        <Link to="/home"> PORTFOLIO </Link>
      </div>
      
      <div className='center' id={openLinks ? "open" : "close"}>
        <NavLink
          to="/"
          end
          // Already on Home the URL doesn't change, so ScrollToTop won't fire; scroll here instead
          onClick={() => { if (location.pathname === '/') window.scrollTo({ top: 0, behavior: 'smooth' }); }}
        > HOME </NavLink>
        
        {/* CHANGED: Swapped <Link> to an <a> tag with the custom click handler */}
        <NavLink to="/about"> ABOUT </NavLink>
        
        <NavLink to="/projects"> PROJECTS </NavLink>
        <a href="#contact" onClick={handleContactClick}> CONTACT </a>
        <a href={resume} target="_blank" rel="noopener noreferrer"> RESUME </a>
      </div>
      
      <div className='rightSide'> 
        <button onClick={toggleNavbar} className="toggle-btn">
          {openLinks ? '{HIDE}' : '{EXPAND}'}
        </button>
      </div>
    </div>
  );
}

export default Navbar;