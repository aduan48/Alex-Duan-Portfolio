// Every project, in display order. Used by the Projects/Coding pages (Work.jsx)
// and the project cylinders (components/Cylinder.jsx).
import studioBrandPdf from './studio-colby/colby_studio_brand_package.pdf';

export const PROJECTS = [
  {
    title: "MORROW",
    type: 'web', // 'web' = website (blue), 'design' = graphic design (plum-brown), 'brand-web' = both (gradient); see index.css
    view: "/coding/morrow",
    links: [
      { label: "SITE", href: "https://plsfixthisshit.work" },
      { label: "GITHUB", href: "https://github.com/LavishSphere/MORROW" },
    ],
    description: "Winner of the MLH Build Your Hackathon A-Team with SpaceXSI prize at WHACK 2026. MORROW rebuilds any US city in 3D from open map data, finds accessibility barriers like stairs with no ramp and missing sidewalks, previews a fix in place, measures what it changes with a routing engine, and drafts a town-hall proposal with Gemini from facts the server checks first. I built the 3D showcase, turning OpenStreetMap and Overture Maps data into a fast, walkable city in React Three Fiber, and designed the logo and branding, working with Cursor and Grok Bot throughout the build.",
  },
  {
    title: "COLBY MAJOR GUIDE",
    type: 'web',
    view: "/coding/major-guide",
    links: [
      { label: "SITE", href: "https://colbymajorguide.com/" },
      { label: "GITHUB", href: "https://github.com/25simsa1/colby-major-guide" },
    ],
    description: "Colby College doesn't keep its majors and requirements in one place, so Simon and I built one interactive map of every path through Colby: all 101 majors, minors and concentrations, linked wherever they share a required course, each with a four-year route of what to take every year. I added Your Plan, where you upload your unofficial transcript and see how far along you are in your major, then a planner that fills in the classes you've already taken and lets you drag and drop the rest into the terms you have left, then share the plan as a link or save it as a PDF. I also added a Resources page with the Registrar's official forms after a student told us they didn't know how to add or drop a major. Vanilla JavaScript, SVG and WebGL with no backend: transcripts are read with pdf.js entirely in the browser, and every pull request runs unit and Playwright tests before deploying to GitHub Pages.",
  },
  {
    title: "THE STUDIO AT COLBY",
    type: 'brand-web',
    view: "/coding/studio-colby",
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
    view: "/coding/dragons",
    links: [
      { label: "SITE", href: "https://eastcoastdragons.com/" },
      { label: "GITHUB", href: "https://github.com/aduan48/East-Coast-Dragons" },
    ],
    description: "A sleek full-stack web experience built for the East Coast Dragons, blending sharp visual identity with functional infrastructure. The site uses modern React patterns and refined CSS styling to create an on-brand digital presence that feels fast, polished, and athletic. Beyond the frontend, it integrates a secure registration system with PayPal payments and a Google Sheets backend, turning the website into both a promotional platform and a streamlined operational tool for managing player data, payments, and tournament signups.",
  },
  {
    title: "COLBY CLUB HOCKEY",
    type: 'web',
    view: "/coding/club-hockey",
    links: [
      { label: "SITE", href: "https://colbyclubhockey.com/" },
      { label: "GITHUB", href: "https://github.com/aduan48/Colby-Club-Hockey-V2026" },
    ],
    description: "A polished full-stack web experience built for Colby Club Hockey, combining modern React architecture with adaptive styling, interactive 3D elements, and a clean athletic identity. The site creates a responsive digital presence that feels fast, dynamic, and on-brand, while giving users easy access to team information, schedules, rosters, and livestream links. Beyond the frontend, the platform uses Netlify Forms for serverless submission tracking, local storage to protect user inputs from accidental refreshes, and backend functions that separate raw schedule data from the client. By parsing external JSON files into interactive rosters and game timelines, the website becomes both a promotional home for the club and a functional tool for managing updates, player information, and team operations.",
  },
  {
    title: "COLBY SOCCER",
    type: 'design',
    view: "/design/colby",
    links: [{ label: "INSTAGRAM", href: "https://www.instagram.com/colbymsoccer/" }],
    description: "A dynamic visual exploration of collegiate athletic identity and momentum that shifts sports promotion into narrative-driven design. Utilizing sharp diagonal layouts, vertical typography, and split-frame compositions, the collection captures the high-stakes kinetic energy of the game without relying on repetitive templates. The work leverages a fierce, cinematic palette of institutional Colby Blue, crisp whites, and atmospheric textures to anchor the audience directly into the team's athletic universe",
  },
  {
    title: "EPHEMERAL",
    type: 'design',
    view: "/design/ephemeral",
    links: [{ label: "INSTAGRAM", href: "https://www.instagram.com/ephemeral.nova/" }],
    description: "A visual exploration of distortion, memory, and digital impermanence that moves beyond minimalism into sensory-driven design. Centered around intimate, striking portraiture, the collection establishes an immediate psychological connection with the viewer. This moody, cinematic tension is brought to life through a high-contrast, late-night palette of deep blacks, glowing neons, and burning ambers that pulse with kinetic energy.",
  },
  {
    title: "CLUB HOCKEY GAMEDAY",
    type: 'design',
    view: "/design/club-hockey",
    links: [{ label: "INSTAGRAM", href: "https://www.instagram.com/colbyclubhockey/" }],
    description: "Gameday graphics for Colby Club Hockey's season, from the home opener to matchups against UMass, Bates, Tufts, UMaine and St. Joseph's. The series works as one system, with the club's blue and white, a consistent type hierarchy for opponent, date and time, and action photography of the team's own players, so every post reads as Colby Club Hockey while each matchup still gets its own energy.",
  },
  {
    title: "FREELANCE WORK",
    type: 'design',
    view: "/design/freelance",
    links: [{ label: "INSTAGRAM", href: "https://www.instagram.com/dewprods/" }],
    description: "A collection of freelance sports design work, including gameday graphics for Needham High School along with athlete commitment announcements. Each piece is built to grab attention in the feed, pairing bold typography and dynamic compositions with each team's visual identity to celebrate big moments and keep fans engaged throughout the season.",
  },
];
