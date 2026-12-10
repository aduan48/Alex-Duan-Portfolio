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
    description: "Prize winner at WHACK 2026. MORROW rebuilds any US city in 3D to find accessibility barriers like stairs with no ramp, preview a fix, and draft a proposal residents can take to town hall.",
  },
  {
    title: "COLBY MAJOR GUIDE",
    type: 'web',
    view: "/coding/major-guide",
    links: [
      { label: "SITE", href: "https://colbymajorguide.com/" },
      { label: "GITHUB", href: "https://github.com/25simsa1/colby-major-guide" },
    ],
    description: "Colby doesn't keep its majors and requirements in one place. The catalogue lists 101 majors, minors and concentrations alphabetically, so we built a guide that allows students to better map out their major at Colby.",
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
    description: "Brand identity and booking website for Colby's student-run recording studio, so students can book a session with a student engineer and managers can see every booking in one place.",
  },
  {
    title: "EAST COAST DRAGONS",
    type: 'web',
    view: "/coding/dragons",
    links: [
      { label: "SITE", href: "https://eastcoastdragons.com/" },
      { label: "GITHUB", href: "https://github.com/aduan48/East-Coast-Dragons" },
    ],
    description: "The website for the East Coast Dragons, giving the team an on-brand home online and handling player registration and PayPal payments for tournament signups.",
  },
  {
    title: "COLBY CLUB HOCKEY",
    type: 'web',
    view: "/coding/club-hockey",
    links: [
      { label: "SITE", href: "https://colbyclubhockey.com/" },
      { label: "GITHUB", href: "https://github.com/aduan48/Colby-Club-Hockey-V2026" },
    ],
    description: "The website for Colby Club Hockey, giving fans and players one place to find team information, schedules, rosters and livestream links.",
  },
  {
    title: "COLBY SOCCER",
    type: 'design',
    view: "/design/colby",
    links: [{ label: "INSTAGRAM", href: "https://www.instagram.com/colbymsoccer/" }],
    description: "Social graphics for Colby Men's Soccer, using bold diagonal layouts and Colby Blue to capture the energy of each game and build excitement around the team.",
  },
  {
    title: "EPHEMERAL",
    type: 'design',
    view: "/design/ephemeral",
    links: [{ label: "INSTAGRAM", href: "https://www.instagram.com/ephemeral.nova/" }],
    description: "My experimental series: photos I took of things I found beautiful, like light painting, falling snow and rocks, distorted to feel as fleeting as the moment I took them.",
  },
  {
    title: "CLUB HOCKEY GAMEDAY",
    type: 'design',
    view: "/design/club-hockey",
    links: [{ label: "INSTAGRAM", href: "https://www.instagram.com/colbyclubhockey/" }],
    description: "Gameday graphics for Colby Club Hockey's season, one consistent system in the club's blue and white so every matchup post reads as Colby Club Hockey.",
  },
  {
    title: "FREELANCE WORK",
    type: 'design',
    view: "/design/freelance",
    links: [{ label: "INSTAGRAM", href: "https://www.instagram.com/dewprods/" }],
    description: "Freelance sports graphics, including gameday posts for Needham High School and athlete commitment announcements, built to celebrate big moments and grab attention in the feed.",
  },
];
