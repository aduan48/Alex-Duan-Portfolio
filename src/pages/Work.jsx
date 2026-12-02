import { useEffect, useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import '../styles/Work.css'
import transition from '../transitionGallery';
import studioBrandPdf from '../studio-colby/colby_studio_brand_package.pdf';

const PROJECTS = [
  {
    title: "MORROW",
    type: 'web', // 'web' = website (blue), 'design' = graphic design (plum-brown), 'brand-web' = both (gradient); see index.css
    view: "/projects/morrow",
    links: [
      { label: "SITE", href: "https://plsfixthisshit.work" },
      { label: "GITHUB", href: "https://github.com/LavishSphere/MORROW" },
    ],
    description: "Winner of the MLH Build Your Hackathon A-Team with SpaceXSI prize at WHACK 2026. MORROW rebuilds any US city in 3D from open map data, finds accessibility barriers like stairs with no ramp and missing sidewalks, previews a fix in place, measures what it changes with a routing engine, and drafts a town-hall proposal with Gemini from facts the server checks first. I built the 3D showcase, turning OpenStreetMap and Overture Maps data into a fast, walkable city in React Three Fiber, and designed the logo and branding, working with Cursor and Grok Bot throughout the build.",
  },
  {
    title: "THE STUDIO AT COLBY",
    type: 'brand-web',
    view: "/projects/studio-colby",
    links: [
      { label: "SITE", href: "https://thestudioatcolby.org/" },
      { label: "GITHUB", href: "https://github.com/aduan48/Colby-Studio" },
      { label: "BRAND PDF", href: studioBrandPdf },
    ],
    description: "A full brand identity and website package for Colby College's student-run recording studio, designed and built end to end. The identity: a vinyl record sliced into a negative-space S, a navy and orange palette, Komu New C typography, and a full system of primary, monochrome and secondary logos, a repeating pattern and merch. The website carries that brand into a full-stack booking platform. Students pick a day and an open slot with a student engineer and get a confirmation email, while managers see every booking in a shared Google Sheet and a password-protected admin dashboard. React and Vite on the front end, an Express and SQLite API on the back end with a UNIQUE constraint that makes double booking impossible, server-side password layers with timing-safe checks and rate limiting, and a one-command deploy to Nginx and PM2 on AWS Lightsail.",
  },
  {
    title: "EAST COAST DRAGONS",
    type: 'web',
    view: "/projects/dragons",
    links: [
      { label: "SITE", href: "https://eastcoastdragons.com/" },
      { label: "GITHUB", href: "https://github.com/aduan48/East-Coast-Dragons" },
    ],
    description: "A sleek full-stack web experience built for the East Coast Dragons, blending sharp visual identity with functional infrastructure. The site uses modern React patterns and refined CSS styling to create an on-brand digital presence that feels fast, polished, and athletic. Beyond the frontend, it integrates a secure registration system with PayPal payments and a Google Sheets backend, turning the website into both a promotional platform and a streamlined operational tool for managing player data, payments, and tournament signups.",
  },
  {
    title: "COLBY CLUB HOCKEY",
    type: 'web',
    view: "/projects/club-hockey",
    links: [
      { label: "SITE", href: "https://colbyclubhockey.com/" },
      { label: "GITHUB", href: "https://github.com/aduan48/Colby-Club-Hockey-V2026" },
    ],
    description: "A polished full-stack web experience built for Colby Club Hockey, combining modern React architecture with adaptive styling, interactive 3D elements, and a clean athletic identity. The site creates a responsive digital presence that feels fast, dynamic, and on-brand, while giving users easy access to team information, schedules, rosters, and livestream links. Beyond the frontend, the platform uses Netlify Forms for serverless submission tracking, local storage to protect user inputs from accidental refreshes, and backend functions that separate raw schedule data from the client. By parsing external JSON files into interactive rosters and game timelines, the website becomes both a promotional home for the club and a functional tool for managing updates, player information, and team operations.",
  },
  {
    title: "COLBY SOCCER",
    type: 'design',
    view: "/projects/colby",
    links: [{ label: "INSTAGRAM", href: "https://www.instagram.com/colbymsoccer/" }],
    description: "A dynamic visual exploration of collegiate athletic identity and momentum that shifts sports promotion into narrative-driven design. Utilizing sharp diagonal layouts, vertical typography, and split-frame compositions, the collection captures the high-stakes kinetic energy of the game without relying on repetitive templates. The work leverages a fierce, cinematic palette of institutional Colby Blue, crisp whites, and atmospheric textures to anchor the audience directly into the team's athletic universe",
  },
  {
    title: "EPHEMERAL",
    type: 'design',
    view: "/projects/ephemeral",
    links: [{ label: "INSTAGRAM", href: "https://www.instagram.com/ephemeral.nova/" }],
    description: "A visual exploration of distortion, memory, and digital impermanence that moves beyond minimalism into sensory-driven design. Centered around intimate, striking portraiture, the collection establishes an immediate psychological connection with the viewer. This moody, cinematic tension is brought to life through a high-contrast, late-night palette of deep blacks, glowing neons, and burning ambers that pulse with kinetic energy.",
  },
  {
    title: "FREELANCE WORK",
    type: 'design',
    view: "/projects/freelance",
    links: [{ label: "INSTAGRAM", href: "https://www.instagram.com/dewprods/" }],
    description: "A collection of freelance sports design work, including gameday graphics for Colby Club Hockey and Needham High School along with athlete commitment announcements. Each piece is built to grab attention in the feed, pairing bold typography and dynamic compositions with each team's visual identity to celebrate big moments and keep fans engaged throughout the season.",
  },
];

function ProjectLinks({ project, className }) {
  return (
    <div className={className}>
      <Link to={project.view}> VIEW </Link>
      {project.links.map((link) => (
        <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer">
          {link.label}
        </a>
      ))}
    </div>
  );
}

function Work() {
  const [activeProject, setActiveProject] = useState(0);
  const projectRefs = useRef([]);



  // 2. DEDICATED INTERSECTION OBSERVER HOOK
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -40% 0px',
      threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const index = projectRefs.current.indexOf(entry.target);
        if (index === -1) return;

        if (entry.isIntersecting) {
          setActiveProject(index);
        }
        else if (!entry.isIntersecting && entry.boundingClientRect.top > 0){
          if (index > 0 && activeProject === index) {
            setActiveProject(index - 1);
          }
        }
      });
    }, observerOptions);

    const blocks = projectRefs.current;
    blocks.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => {
      blocks.forEach((ref) => {
        if (ref) observer.unobserve(ref);
      });
    };
  }, [activeProject]); // This one can safely reboot without touching the scroll listener

  // Quick utility to scroll click directly to a project block smoothly
  const scrollToBlock = (index) => {
    projectRefs.current[index]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <div className='Work'>
      
      {/* MINIMALIST SIDEBAR MINIMAP */}
      <div className="work-minimap">
        <div className="minimap-track-wrapper">
          <div 
            className="minimap-progress-bar" 
            style={{ 
              height: `${(activeProject / (PROJECTS.length - 1)) * 100}%`
            }}
          ></div>
        </div>
        <div className="minimap-labels">
            {PROJECTS.map((project, idx) => (
              <div key={project.title} className={`minimap-node ${activeProject === idx ? 'active' : ''}`}
                  data-type={project.type}
                  style={{ '--project-accent': `var(--${project.type})` }}
                  onClick={() => scrollToBlock(idx)}>
                <span className="node-number">{String(idx + 1).padStart(2, '0')}</span>
                <span className="node-title">{project.title}</span>
              </div>
            ))}
        </div>
      </div>


      <h1>PROJECTS</h1>

      {/* Color key: what the project colors mean */}
      <div className="work-legend">
        <span style={{ '--project-accent': 'var(--web)' }}>Websites</span>
        <span style={{ '--project-accent': 'var(--design)' }}>Graphic Design</span>
        <span data-type="brand-web">Brand + Web</span>
      </div>

      {PROJECTS.map((project, idx) => (
        <div
          key={project.title}
          className="project-block"
          data-type={project.type}
          style={{ '--project-accent': `var(--${project.type})` }}
          ref={(el) => (projectRefs.current[idx] = el)}
        >
          <div className="project-header">
            <div className="project-title">
              <span className="project-index">{String(idx + 1).padStart(2, '0')}</span>
              <h2>{project.title}</h2>
            </div>
            <ProjectLinks project={project} className="work-links" />
          </div>
          <ProjectLinks project={project} className="work-links-mobile" />
          <div className="content">
            <p>{project.description}</p>
          </div>
        </div>
      ))}


    </div>
  )
}

export default transition(Work)