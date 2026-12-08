import transition from '../transitionGallery';
import Hero from '../components/Hero';
// Still imported: other pages use its shared classes (.btn-primary etc.)
import '../styles/Home.css';

// Minimal home: just the ribbon hero; the navbar sits along the bottom (Navbar.css, .nav-bottom)
function Home() {
  return (
    <div className='Home'>
      <Hero />
    </div>
  );
}

export default transition(Home);
