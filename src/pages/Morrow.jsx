import SlideDeck from '../components/SlideDeck';
import LiveDemo from '../components/LiveDemo';
import transition from '../transitionGallery';
import '../styles/Morrow.css';

import logo from '../morrow/morrow_logo.webp';
import flyover from '../morrow/boston_flyover.mp4';
import walkthrough from '../morrow/walkthrough.mp4';
import showcase3d from '../morrow/showcase_3d.mp4';
import proposalPdf from '../morrow/proposal_pdf.webp';

const LIVE_URL = 'https://plsfixthisshit.work';
const PRIZE_URL = 'https://devpost.com/software/morrow-hn5qkg?_gl=1*v067z0*_gcl_au*MTQ5NjEzMDU5Mi4xNzk1NDQ4ODAz*_ga*MzE0ODEyNTgyLjE3OTU0NDg4MDM.*_ga_0YHJK3Y10M*czE3OTYwNzM4NjckbzQkZzAkdDE3OTYwNzM4NjckajYwJGwwJGgw';

// Story: what it is → the city → the problem → how it works → the walkthrough →
// my part (the 3D) → the 3D up close (recording) → how AI was used → the result (the real PDF) → the brand → try it
const slides = [
  {
    id: 'morrow-0',
    content: (
      <div className='slide-inner-content morrow-intro'>
        <a className='morrow-award' href={PRIZE_URL} target='_blank' rel='noopener noreferrer'>
          🏆 Winner · MLH Build Your Hackathon A-Team with SpaceXSI · WHACK 2026
        </a>
        <h1>MORROW</h1>
        <p><strong>STACK: </strong>React 19 | TypeScript | three.js / React Three Fiber | Node | Gemini API | PostgreSQL + PostGIS | OpenStreetMap | Overture Maps</p>
        <p>
          Type any US city and MORROW rebuilds it in 3D from open map data, finds the stairs with no ramp,
          the missing sidewalks and the unmarked crossings, lets you try a fix in place, measures what it
          changes, and drafts a proposal a resident can take to town hall. Built in a weekend at WHACK 2026
          (Wellesley College) with Ashsmith Khayrul, Caroline Hu and Sophia Zheng. <strong>My role: the 3D
          showcase, plus the logo and branding.</strong>
        </p>
        <div className='slide-footer'>
          <p><strong>SCROLL TO SEE THE CITY</strong></p>
        </div>
      </div>
    ),
  },
  {
    id: 'morrow-1',
    content: (
      <div className='slide-inner-content'>
        <video autoPlay loop muted playsInline className='background-video'>
          <source src={flyover} type='video/mp4' />
        </video>
      </div>
    ),
  },
  {
    id: 'morrow-2',
    content: (
      <div className='slide-inner-content'>
        <h1>The Problem</h1>
        <p>
          Stairs with no ramp, sidewalks that just end and unmarked crossings block wheelchair users,
          parents with strollers, older adults and people with low vision. MORROW’s detector finds 174 of
          them in Wellesley alone.
        </p>
        <p>
          They rarely get fixed for two reasons: officials prioritize by measurable impact (detour length,
          people affected) that residents don’t have, and formal proposals are a barrier of their own. The
          people with the strongest case are often the least heard.
        </p>
      </div>
    ),
  },
  {
    id: 'morrow-4',
    content: (
      <div className='slide-inner-content'>
        <h1>How It Works</h1>
        <p>
          MORROW turns those barriers into a case a town can act on, in four steps:
          <strong> Explore</strong> any US city in 3D and see each barrier as a pin;
          <strong> Improve</strong> one by previewing the fix where it would go, such as a ramp beside the stairs;
          <strong> Compare</strong> the modeled before and after from a routing engine (the detour removed, the people
          reached); and <strong>Propose</strong> it, with an editable letter for town hall that exports as a PDF.
        </p>
        <div className='slide-footer'>
          <p><strong>SCROLL FOR THE WALKTHROUGH</strong></p>
        </div>
      </div>
    ),
  },
  {
    id: 'morrow-5',
    content: (
      <div className='slide-inner-content'>
        <video autoPlay loop muted playsInline className='background-video'>
          <source src={walkthrough} type='video/mp4' />
        </video>
      </div>
    ),
  },
  {
    id: 'morrow-6',
    content: (
      <div className='slide-inner-content'>
        <h1>My Part: The 3D Showcase</h1>
        <p>
          I built the 3D showcase: the scene that turns raw map data into a city you can walk through.
          Streets, water, bridges, rail, beaches and trees come from OpenStreetMap; building footprints are
          extruded to their measured heights from Overture Maps, so houses look like houses and downtowns look
          like downtowns. Barriers become pins, the affected stretch of street is dashed, and a proposed fix is
          previewed in place.
        </p>
        <p>
          Performance drove the design. Every surface type is merged into a single mesh, and trees, cars,
          people and street furniture are instanced, so thousands of buildings stay fast in a browser. The
          golden-hour look (a low warm sun with soft shadows baked once per city build) adds atmosphere with no
          extra draw calls.
        </p>
        <div className='slide-footer'>
          <p><strong>SCROLL FOR ANOTHER CITY</strong></p>
        </div>
      </div>
    ),
  },
  {
    id: 'morrow-7',
    content: (
      <div className='slide-inner-content'>
        <video autoPlay loop muted playsInline className='background-video'>
          <source src={showcase3d} type='video/mp4' />
        </video>
      </div>
    ),
  },
  {
    id: 'morrow-8',
    content: (
      <div className='slide-inner-content'>
        <h1>My AI Workflow</h1>
        <p>
          We built MORROW in a weekend by treating AI as a teammate with guardrails. I used Cursor and Grok Bot
          throughout the build to write and refactor code, iterate quickly on the 3D look, and debug the map
          pipeline, which is how a four-person team shipped a city-scale 3D app in a hackathon.
        </p>
        <p>
          In the product, AI has one job: Gemini writes the proposal letter. It never does the math. Locations,
          route lengths and before/after figures come from map data and our routing engine; the server
          recomputes every fact itself, asks Gemini for a strict JSON schema, validates the draft before anyone
          sees it, and labels which model wrote it. If every model fails, a deterministic template takes over
          and says so.
        </p>
        <div className='slide-footer'>
          <p><strong>SCROLL FOR THE RESULT</strong></p>
        </div>
      </div>
    ),
  },
  {
    id: 'morrow-9',
    content: (
      <div className='slide-inner-content morrow-result'>
        <div className='morrow-result-text'>
          <h1>The Result</h1>
          <p>
            The end of the flow is a real document. This is the proposal MORROW generated for the Wellesley
            staircase, exported as a PDF: addressed to the Select Board and Department of Public Works, with a
            summary, a table of the location and proposed ramp, the modeled before and after (a 51 m detour cut
            to 19 m), the requested action, and the evidence behind it.
          </p>
          <p>
            Gemini wrote the prose; every number came from our code, and the letter says plainly that the
            results are modeled and the issue is community-reported, not a field survey.
          </p>
          <a className='morrow-result-link' href={proposalPdf} target='_blank' rel='noopener noreferrer'>
            Open the full page →
          </a>
        </div>
        <img className='morrow-result-page' src={proposalPdf} alt='The full town-hall proposal letter MORROW generated, as exported to PDF' />
      </div>
    ),
  },
  {
    id: 'morrow-10',
    content: (
      <div className='slide-inner-content'>
        <h1>Brand Identity</h1>
        <div className='morrow-brand'>
          <img src={logo} alt='The MORROW logo: three bold blue stripes forming an M' />
          <p>
            I designed MORROW’s logo and branding. Three bold, rounded stripes form an M in a single bright
            blue, and that blue carries through the interface, from the proposed-fix outlines on the map to the
            buttons, under the tagline “Make tomorrow possible.”
          </p>
        </div>
        <div className='slide-footer'>
          <p><strong>SCROLL TO TRY IT YOURSELF</strong></p>
        </div>
      </div>
    ),
  },
  {
    id: 'morrow-11',
    content: (
      <div className='slide-inner-content live-demo-slide'>
        <LiveDemo
          url={LIVE_URL}
          accent='#1688ff'
          blurb='Type any US city, click a barrier, preview the fix, and generate a proposal. The 3D city takes a few seconds to build.'
        />
      </div>
    ),
  },
];

function Morrow() {
  return <SlideDeck slides={slides} liveUrl={LIVE_URL} footerTitle='MORROW · WHACK 2026' className='morrow-body' />;
}

const MorrowPage = transition(Morrow);

export default MorrowPage;
