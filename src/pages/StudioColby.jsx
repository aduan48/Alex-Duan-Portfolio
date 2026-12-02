import SlideDeck from '../components/SlideDeck';
import LiveDemo from '../components/LiveDemo';
import transition from '../transitionGallery';
import '../styles/StudioColby.css';

import hero from '../studio-colby/hero_demo.mp4';
import booking from '../studio-colby/booking_demo.mp4';
import admin from '../studio-colby/admin_demo.mp4';
import brandPdf from '../studio-colby/colby_studio_brand_package.pdf';
import brandCover from '../studio-colby/brand/page-1.jpg';
import brandSymbols from '../studio-colby/brand/page-2.jpg';
import brandConcepts from '../studio-colby/brand/page-3.jpg';
import brandConcept from '../studio-colby/brand/page-4.jpg';
import brandFinal from '../studio-colby/brand/page-5.jpg';
import brandSystem from '../studio-colby/brand/page-6.jpg';

const LIVE_URL = 'https://thestudioatcolby.org/';

// Same graph as the README's mermaid chart, drawn as SVG so it matches the deck
function Box({ x, y, w, h = 56, title, sub }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx='10' className='arch-box' />
      <text x={x + w / 2} y={sub ? y + h / 2 - 4 : y + h / 2 + 5} className='arch-title'>{title}</text>
      {sub && <text x={x + w / 2} y={y + h / 2 + 16} className='arch-sub'>{sub}</text>}
    </g>
  );
}

function Edge({ d, label, lx, ly }) {
  return (
    <g>
      <path d={d} className='arch-edge' markerEnd='url(#arch-arrow)' />
      {label && <text x={lx} y={ly} className='arch-label'>{label}</text>}
    </g>
  );
}

function ArchDiagram() {
  return (
    <svg
      className='studio-arch'
      viewBox='0 0 1000 370'
      role='img'
      aria-label="Architecture: the student's browser connects over HTTPS to Nginx on AWS Lightsail. Nginx serves the React build as static files and forwards /api requests through the site-lock middleware to the Express routes and the admin routes. Both use the SQLite database; the Express routes also send Gmail confirmation emails and update the managers' Google Sheet."
    >
      <defs>
        <marker id='arch-arrow' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='7' markerHeight='7' orient='auto'>
          <path d='M0,0 L10,5 L0,10 z' className='arch-arrowhead' />
        </marker>
      </defs>

      <Edge d='M150,185 L198,185' label='HTTPS' lx={174} ly={175} />
      <Edge d='M340,170 C370,170 370,72 398,72' label='static files' lx={368} ly={110} />
      <Edge d='M340,200 C370,200 370,288 398,288' label='/api/*' lx={368} ly={258} />
      <Edge d='M550,280 C580,280 580,218 608,218' />
      <Edge d='M550,296 C580,296 580,328 608,328' />
      <Edge d='M770,226 C800,226 800,282 828,282' />
      <Edge d='M770,328 C800,328 800,300 828,300' />
      <Edge d='M770,202 C800,202 800,77 828,77' />
      <Edge d='M770,210 C800,210 800,162 828,162' />

      <Box x={20} y={157} w={130} title="Student's" sub='browser' />
      <Box x={200} y={152} w={140} h={66} title='Nginx' sub='AWS Lightsail' />
      <Box x={400} y={44} w={150} title='React build' sub='/var/www/studio' />
      <Box x={400} y={260} w={150} title='Site lock' sub='middleware' />
      <Box x={610} y={186} w={160} title='Express routes' sub='PM2 · port 3001' />
      <Box x={610} y={300} w={160} title='Admin routes' sub='requireAdmin' />
      <Box x={830} y={52} w={150} h={50} title='Gmail' sub='confirmations' />
      <Box x={830} y={137} w={150} h={50} title='Google Sheets' sub='manager schedule' />

      {/* SQLite as a database cylinder */}
      <path d='M830,262 a75,10 0 0 0 150,0 v52 a75,10 0 0 1 -150,0 z' className='arch-box' />
      <ellipse cx='905' cy='262' rx='75' ry='10' className='arch-box' />
      <text x='905' y='292' className='arch-title'>bookings.db</text>
      <text x='905' y='311' className='arch-sub'>SQLite</text>
    </svg>
  );
}

function BrandPages({ pages }) {
  return (
    <div className='brand-pages'>
      {pages.map(([src, alt]) => (
        <a key={src} href={brandPdf} target='_blank' rel='noopener noreferrer'>
          <img src={src} alt={alt} loading='lazy' />
        </a>
      ))}
    </div>
  );
}

const DownloadBrand = () => (
  <a className='brand-download' href={brandPdf} download='Studio-at-Colby-Brand-Package.pdf'>
    DOWNLOAD THE BRAND PACKAGE (PDF)
  </a>
);

// Story: what it is → brand identity (research, concepts, final system) → the site → the architecture → booking (video) → booking design choices →
// security → admin (video) → frontend design → deployment → what's next
const slides = [
  {
    id: 'studio-0',
    content: (
      <div className='slide-inner-content'>
        <h1>The Studio at Colby</h1>
        <p><strong>SCOPE: </strong>Full brand identity + full-stack website, designed and built end to end by one person.</p>
        <p><strong>BRAND: </strong>Logo system (primary, monochrome, secondary marks) | Color palette | Typography | Pattern | Merch mockups</p>
        <p><strong>STACK: </strong>React 19 | Vite | Node | Express | SQLite | three.js | Gmail SMTP | Google Sheets | AWS Lightsail | Nginx | PM2</p>
        <p><strong>PROBLEM: </strong>Colby's student-run recording studio had no visual identity and handled session bookings by hand, which made availability hard to see and the space easy to double-book.</p>
        <p><strong>SOLUTION: </strong>A brand that feels both creative and technically credible, carried straight into a booking platform: students pick a day and an open slot with a student engineer, get a confirmation email, and managers see every booking in the Google Sheet they already use and on a password-protected admin page.</p>
        <div className='slide-footer'>
          <p><strong>SCROLL FOR THE BRAND IDENTITY</strong></p>
        </div>
      </div>
    ),
  },
  {
    id: 'studio-brand-1',
    content: (
      <div className='slide-inner-content'>
        <h1>Brand Identity: Research</h1>
        <p>
          The identity had to balance the creative energy of a student team with the precision of a professional
          studio. I started inside the room itself, pulling symbols from what's there: the grid of acoustic
          diffusers on the back wall, vinyl records, the record button every DAW shares, and Middle C, a nod to
          both music theory and the C in Colby. Those became seven logo concepts the studio team voted on.
        </p>
        <BrandPages pages={[
          [brandCover, 'Brand package cover: the Studio at Colby S mark on navy and orange'],
          [brandSymbols, 'Research page: four source symbols, acoustic shelving, vinyl, record button and Middle C'],
          [brandConcepts, 'Seven initial circular logo concepts and the Komu New C typeface'],
        ]} />
      </div>
    ),
  },
  {
    id: 'studio-brand-2',
    content: (
      <div className='slide-inner-content'>
        <h1>Brand Identity: The System</h1>
        <p>
          The final mark is a vinyl record sliced open to reveal a negative-space S, mirroring how a track is cut
          into stems and rebuilt. The spindle hole doubles as a record button, and the type wraps the mark like a
          record label. Navy <strong>#2e388e</strong> ties it to Colby and signals reliability; orange <strong>#ef4136</strong> brings
          the student energy, and Komu New C's straight edges set off the round mark.
        </p>
        <BrandPages pages={[
          [brandConcept, 'Logo concept page: rationale for the split-vinyl S mark and the navy and orange palette'],
          [brandFinal, 'Final primary and monochrome logos'],
          [brandSystem, 'Secondary logos, the S pattern and an orange cap mockup'],
        ]} />
        <DownloadBrand />
      </div>
    ),
  },
  {
    id: 'studio-1',
    content: (
      <div className='slide-inner-content'>
        <video autoPlay loop muted playsInline className='background-video'>
          <source src={hero} type='video/mp4' />
        </video>
      </div>
    ),
  },
  {
    id: 'studio-2',
    content: (
      <div className='slide-inner-content'>
        <h1>Architecture</h1>
        <ArchDiagram />
        <p>
          The React app and the Express API run on the <strong>same server and domain</strong>. Nginx serves the
          built frontend and forwards anything under <code>/api/</code> to Express, so the app calls relative URLs,
          there's no CORS to manage, and the auth cookies work across the whole site. The API binds to
          localhost, so the only way in from the internet is through Nginx over HTTPS.
        </p>
        <p>
          Every request passes through middleware in a fixed order: parse the body, check the site lock, check
          the admin session for admin routes, then the public routes. One file, <code>slots.js</code>, turns the
          weekly shift schedule into dated slots and is the single source of truth for which slots exist, so the
          availability and booking routes can never disagree.
        </p>
      </div>
    ),
  },
  {
    id: 'studio-3',
    content: (
      <div className='slide-inner-content'>
        <video autoPlay loop muted playsInline className='background-video'>
          <source src={booking} type='video/mp4' />
        </video>
      </div>
    ),
  },
  {
    id: 'studio-4',
    content: (
      <div className='slide-inner-content'>
        <h1>Booking: Design Choices</h1>
        <p>
          <strong>The database is the source of truth.</strong> SQLite fit the scale of one studio while keeping
          the data relational. <code>start_time</code> is <code>UNIQUE</code>, so two people can't book the same
          slot even if they submit at the same instant: the second gets a 409, and the frontend refreshes
          availability and greys the slot out. Availability is always checked on the server, not just in the browser.
        </p>
        <p>
          <strong>Side effects never fail a booking.</strong> The server validates and sanitizes every field, saves
          the row, emails the student (cc'ing that shift's engineer and the secretary), responds, and only then logs
          to Google Sheets in the background. A failed email or Sheets call is logged, not shown to the student.
        </p>
        <p>
          <strong>Forms remember your answers.</strong> Booking details persist in <code>localStorage</code>, so a
          refresh doesn't wipe a half-finished form, and saved dates that have passed are cleared on load. A second
          request type for live event recordings reuses the same validation and email pipeline.
        </p>
      </div>
    ),
  },
  {
    id: 'studio-5',
    content: (
      <div className='slide-inner-content'>
        <h1>Security</h1>
        <p>
          No password lives in the React code, since anything in the bundle is readable in DevTools. Both
          password layers are checked on the server with <code>crypto.timingSafeEqual</code>.
        </p>
        <p>
          <strong>Site lock</strong> keeps the whole site and API private during development: the cookie holds a
          SHA-256 hash derived from the password, never the password, and changing it signs out every browser at once.
          <strong> Admin login</strong> issues a random 256-bit session token kept in server memory, expires it after
          8 hours, and refuses logins for 15 minutes after 5 wrong attempts from one IP.
        </p>
        <p>
          Both cookies are <code>httpOnly</code>, <code>sameSite: strict</code> and <code>secure</code> in production.
          SQL values are always parameters, and since table names can't be, admin routes accept only an allowlist of
          booking types. The API refuses to start if a required secret is missing.
        </p>
        <div className='slide-footer'>
          <p><strong>SCROLL FOR THE ADMIN DASHBOARD</strong></p>
        </div>
      </div>
    ),
  },
  {
    id: 'studio-6',
    content: (
      <div className='slide-inner-content'>
        <video autoPlay loop muted playsInline className='background-video'>
          <source src={admin} type='video/mp4' />
        </video>
      </div>
    ),
  },
  {
    id: 'studio-7',
    content: (
      <div className='slide-inner-content'>
        <h1>Frontend Design</h1>
        <p>
          The site is the brand identity I designed, translated to the web: the navy and orange palette and Komu
          headings live as CSS variables in one file, so the whole palette can change site-wide in one place. The hero is a
          custom three.js shader: a fluid simulation pushed by rings that pulse outward like sound waves.
        </p>
        <p>
          Beyond booking, the site is the studio's home: a carousel of student tracks recorded there, an about
          page for the engineers and Mix Club, and an archive of news coverage and playlists. Pages are lazy-loaded,
          motion respects <code>prefers-reduced-motion</code>, and the forms and carousels work from the keyboard.
        </p>
      </div>
    ),
  },
  {
    id: 'studio-8',
    content: (
      <div className='slide-inner-content'>
        <h1>Built to Be Handed Off</h1>
        <p>
          It runs on an AWS Lightsail Ubuntu server: Nginx serves the build with a Let's Encrypt certificate and
          PM2 keeps the API alive. A deploy is two steps, push, then one script on the server that pulls, installs,
          restarts the API and publishes the new build. Secrets and the live database are never touched by a deploy.
        </p>
        <p>
          Student organizations change hands every year, so I wrote the README as a maintenance guide: where to
          change shifts, engineers or passwords, server commands, backups, and a troubleshooting table. The booking
          form has a Vitest test suite.
        </p>
        <p>
          <strong>Next:</strong> expand the admin panel so staff can create and edit bookings and manage engineers
          and shifts, so the studio can run day to day without anyone touching code.
        </p>
        <div className='slide-footer'>
          <p><strong>SCROLL TO TRY IT YOURSELF</strong></p>
        </div>
      </div>
    ),
  },
  {
    id: 'studio-9',
    content: (
      <div className='slide-inner-content live-demo-slide'>
        <LiveDemo
          url={LIVE_URL}
          accent='#2E3192'
          blurb='Browse the studio site, pick a day on the booking calendar and see which slots are open.'
        />
      </div>
    ),
  },
];

function StudioColby() {
  return <SlideDeck slides={slides} liveUrl={LIVE_URL} footerTitle='THE STUDIO AT COLBY' className='studio-body' />;
}

const StudioColbyPage = transition(StudioColby);

export default StudioColbyPage;
