import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Link, useLocation } from 'react-router-dom';
import transition from '../transitionGallery';
import Footer from '../components/Footer';
import Contact from '../components/Contact';
import dragonsHomepageDemo from '../dragons_website/homepage_demo.mp4';
import clubHockeyHomepageDemo from '../colby_website/homepage_demo.mp4'
import soccerPreview from '../colby_portfolio/soccer_preview.mp4'
import '../styles/Home.css';
// the build makes a 440px copy for the hero (vite-imagetools)
import heroPhoto from '../assets/headshot.jpg?w=440';
import DesignPeek from '../components/DesignPeek'
import FluidCanvas from '../components/FluidCanvas';

const projects = [
  {
    slug: '/projects/dragons',
    type: 'web', // 'web' = website (blue), 'design' = graphic design (plum-brown); see index.css
    tag: 'Integrated Platform',
    title: 'East Coast Dragons',
    desc: 'Full-stack web app and brand identity built for a hockey tournament business. Streamlined registration pipelines to scale community to 200+ athletes.',
    tech: ['React', 'Registration Pipeline', 'Brand Strategy'],
    video: dragonsHomepageDemo,
  },
  {
    slug: '/projects/colby',
    type: 'design',
    tag: 'Digital Brand',
    title: "Colby Men's Soccer",
    desc: 'Architected a high-energy digital brand presence and interactive frontend to engage fans, recruit athletes, and keep parents updated.',
    tech: ['UI/UX Design', 'Front-End Development', 'Media Strategy'],
    video: soccerPreview,
  },
  {
    slug: '/projects/club-hockey',
    type: 'web',
    tag: 'Club Operations',
    title: 'Colby Club Hockey',
    desc: "Modernized the program's web presence with clean layout architecture, simplifying schedule tracking and roster management.",
    tech: ['React', 'Responsive Design', 'Branding'],
    video: clubHockeyHomepageDemo,
  },
];

function Home() {
  const heroRef = useRef(null);
  const featuredRef = useRef(null);
  const contactRef = useRef(null);
  const previewRef = useRef(null);
  const xTo = useRef(null);
  const yTo = useRef(null);
  const [activeVideo, setActiveVideo] = useState(null);
  const location = useLocation();

  const videoRefs = useRef({});

const handleMouseEnter = (video) => {
  setActiveVideo(video);
  gsap.to(previewRef.current, { opacity: 1, scale: 1, duration: 0.4, ease: 'power3.out' });
  Object.entries(videoRefs.current).forEach(([src, el]) => {
    if (!el) return;
    if (src === video) el.play().catch(() => {});
    else el.pause();
  });
};


  useEffect(() => {
    const hero = heroRef.current;
    gsap.fromTo(
      hero,
      { y: '30px', opacity: 0 },
      { y: '0%', opacity: 1, duration: 1.2, ease: 'power4.out', delay: 0.2 }
    );
    return () => {
      gsap.to(hero, { y: '-50%', opacity: 0, duration: 0.8, ease: 'power4.in' });
    };
  }, []);

  // Navbar switches to dark text once the hero has scrolled out from under it (65px = navbar height)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => document.body.classList.toggle('nav-on-light', !entry.isIntersecting),
      { rootMargin: `0px 0px -${window.innerHeight - 65}px 0px` }
    );
    observer.observe(heroRef.current);
    return () => {
      observer.disconnect();
      document.body.classList.remove('nav-on-light');
    };
  }, []);

  // Set up smooth cursor-follow tweens once
  useEffect(() => {
    gsap.set(previewRef.current, { xPercent: 0, yPercent: -100 });
    xTo.current = gsap.quickTo(previewRef.current, 'x', { duration: 0.5, ease: 'power3' });
    yTo.current = gsap.quickTo(previewRef.current, 'y', { duration: 0.5, ease: 'power3' });
  }, []);

  useEffect(() => {
    if (location.state?.scrollToContact) {
      const timer = setTimeout(() => {
        const contactSection = document.getElementById('contact-section');
        contactSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        
        // Clean up window history state payload
        window.history.replaceState({}, document.title);
      }, 150); // Bumped up slightly to guarantee canvas mounting layout calculations complete

      return () => clearTimeout(timer);
    }
  }, [location]);

  const handleMouseMove = (e) => {
    xTo.current?.(e.clientX -3);
    yTo.current?.(e.clientY -3);
  };


  const handleMouseLeave = () => {
    gsap.to(previewRef.current, { opacity: 0, scale: 0.85, duration: 0.3, ease: 'power3.in' });
  };

  const scrollToFeatured = (e) => {
    e.preventDefault();
    featuredRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const scrollToContact = (e) => {
    e.preventDefault();
    contactRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className='Home'>
      {/* Moving gradient background, seen through the hero and the design peek */}
      <FluidCanvas />


      {/* HERO SECTION */}
      <div className='hero' ref={heroRef}>
        <div className='hero-content'>
          <img className='hero-photo' src={heroPhoto} alt='Portrait of Alex Duan' />
          <h1>ALEX DUAN</h1>
          <p className='hero-tagline'>Front-End Engineering · Web Development · Graphic Design</p>
          <div className='hero-actions'>
            <a href='#featured-work' className='hero-link' onClick={scrollToFeatured}>
              View Featured Projects <span aria-hidden='true'>→</span>
            </a>
            <a href='#contact' className='hero-link' onClick={scrollToContact}>
              Contact Me <span aria-hidden='true'>→</span>
            </a>
            <Link to='/about' className='hero-link'>
              About Me <span aria-hidden='true'>→</span>
            </Link>
          </div>
        </div>
      </div>

      {/* FEATURED WORK SHOWCASE */}
      <div className='non-hero'>
        <section id='featured-work' className='featured-section' ref={featuredRef}>
          <div className='case-study'>


          <h2>CASE STUDY: A REGISTRATION PLATFORM THAT COLLECTS PAYMENT</h2>

          <div className="case-study-step">
            <div className="case-study-step-content">
              <div className="case-study-step-header">
                <h3>The Problem</h3>
                <h3 className="case-study-step-number">01</h3>
              </div>
              <p>
                East Coast Dragons ran registration through Google Forms, which can record a
                sign-up but can't take a payment. Registering and paying were two separate steps,
                so payments had to be chased down afterward, which made revenue slow and
                unpredictable. Meanwhile the team's website sat mostly unused, disconnected from
                registration entirely.
              </p>
            </div>
          </div>

          <div className="case-study-step">
            <div className="case-study-step-content">
              <div className="case-study-step-header">
                <h3>Requirements</h3>
                <h3 className="case-study-step-number">02</h3>
              </div>
              <ul className="case-study-list">
                <li>Collect payment in the same step as sign-up, so a registration and its payment can't drift apart.</li>
                <li>Store every player's data somewhere the organizers can read and manage.</li>
                <li>Confirm each registration automatically, with no manual follow-up.</li>
                <li>Live inside the team website and match its brand, so the site becomes the place to register.</li>
              </ul>
            </div>
          </div>

          <div className="case-study-step">
            <div className="case-study-step-content">
              <div className="case-study-step-header">
                <h3>Architecture</h3>
                <h3 className="case-study-step-number">03</h3>
              </div>
              <p>
                I built a custom registration form in React and embedded it directly in the
                website. The PayPal SDK is integrated into the form itself, so payment happens
                inside the same flow as sign-up instead of on a separate page. On submission,
                player data is written to a Google Sheets backend, which also sends an automated
                confirmation email. Using Sheets as the data store means organizers manage
                registrations in a spreadsheet they can read and edit directly.
              </p>
              <p className="case-study-stack">Stack: React · PayPal SDK · Google Sheets</p>
            </div>
          </div>

          <div className="case-study-step">
            <div className="case-study-step-content">
              <div className="case-study-step-header">
                <h3>Result</h3>
                <h3 className="case-study-step-number">04</h3>
              </div>
              <p>
                Sign-up, payment, and confirmation became one flow, which removed the payment
                bottleneck: registering and paying now happen together. The website went from
                an unused page to the center of registration, and the platform supported the
                community's growth to 200+ athletes.
              </p>
            </div>
          </div>

            <div className="case-study-cta">
                <Link to = '/projects/dragons' style={{ textDecoration: 'none', color: 'inherit' }}>
                <video autoPlay loop muted playsInline className="case-study video">
                  <source src={dragonsHomepageDemo} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </Link>
              <Link to='/projects/dragons' className='btn-primary'>
                View Full Project
              </Link>
            </div>
        </div>


          <h2 className='featured-work-title'>MORE FEATURED PROJECTS</h2>

          <div className='project-grid'>
            {projects.map((p) => (
              <Link
                key={p.slug}
                to={p.slug}
                style={{ textDecoration: 'none', color: 'inherit' }}
                onMouseEnter={() => handleMouseEnter(p.video)}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
              >
                <div className='project-card' style={{ '--card-accent': `var(--${p.type})` }}>
                  <div className='project-tag'>{p.tag}</div>
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                  <div className='project-tech'>
                    {p.tech.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <DesignPeek />


        {/* VALUE PROP BANNER */}
        <div className='contact-section' id = 'contact-section' ref={contactRef}>
          <Contact />
        </div>
      </div>

      {/* CURSOR-FOLLOW VIDEO PREVIEW */}
      <div className='card-preview' ref={previewRef}>
        {projects.map((p) => (
          <video
            key={p.video}
            src={p.video}
            ref={(el) => { videoRefs.current[p.video] = el; }}
            muted
            loop
            playsInline
            // hover-only previews: phones never show them, so don't download them there
            preload={window.matchMedia('(hover: hover)').matches ? 'auto' : 'none'}
            style={{ display: activeVideo === p.video ? 'block' : 'none' }}
          />
        ))}
      </div>
      <Footer />
    </div>
  );
}

export default transition(Home);