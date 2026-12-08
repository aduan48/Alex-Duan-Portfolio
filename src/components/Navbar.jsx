import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import '../styles/Navbar.css';
import resume from '../assets/Alexander Duan Resume.pdf';

function Navbar() {
  const [openLinks, setOpenLinks] = useState(true);
  const location = useLocation();
  // Project pages have their own top bar
  const isHidden = /^\/(coding|design)\/./.test(location.pathname);

  const toggleNavbar = () => {
    setOpenLinks(!openLinks);
  };

  return (
    <div className={`navbar ${!openLinks ? 'menu-closed' : ''} ${isHidden ? 'hidden-nav' : ''} ${location.pathname === '/' ? 'nav-bottom' : ''}`}>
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
        
        <NavLink to="/about"> ABOUT </NavLink>
        
        <NavLink to="/coding"> CODING </NavLink>
        <NavLink to="/design"> GRAPHIC DESIGN </NavLink>
        <a href="mailto:ajduan29@colby.edu"> CONTACT </a>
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