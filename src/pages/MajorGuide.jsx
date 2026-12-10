import SlideDeck from '../components/SlideDeck';
import LiveDemo from '../components/LiveDemo';
import transition from '../transitionGallery';
import '../styles/Morrow.css';

import home from '../major_guide/home_demo.mp4';
import yourPlan from '../major_guide/yourplan_demo.mp4';
import resources from '../major_guide/resources_demo.mp4';

const LIVE_URL = 'https://colbymajorguide.com/';

// Story: the idea → the map → my part (Your Plan) → Your Plan demo → feedback (Resources) → Resources demo
// → how it's built → try it. Reuses MORROW's deck spacing (morrow-body).
const slides = [
  {
    id: 'cmg-0',
    content: (
      <div className='slide-inner-content'>
        <h1>Colby Major Guide</h1>
        <p><strong>STACK: </strong>Vanilla JavaScript | HTML / CSS | SVG | WebGL | pdf.js | Vite | Playwright | GitHub Pages + Actions</p>
        <p>
          Colby doesn’t keep its majors and requirements in one place. The catalogue lists 101 majors, minors and
          concentrations alphabetically, one page each, which hides the questions students actually ask: which
          majors share a gateway course, which ones lock each other out, and what to take each year. Answering them
          meant cross-reading dozens of department pages by hand.
        </p>
        <p>
          So I built one map of every path through Colby with Simon
          (<a className='morrow-result-link' href='https://github.com/25simsa1' target='_blank' rel='noopener noreferrer'>@25simsa1</a>).
        </p>
        <div className='slide-footer'>
          <p><strong>SCROLL TO SEE THE MAP</strong></p>
        </div>
      </div>
    ),
  },
  {
    id: 'cmg-1',
    content: (
      <div className='slide-inner-content'>
        <video autoPlay loop muted playsInline className='background-video'>
          <source src={home} type='video/mp4' />
        </video>
      </div>
    ),
  },
  {
    id: 'cmg-2',
    content: (
      <div className='slide-inner-content'>
        <h1>The Map</h1>
        <p>
          All 101 programs drawn as one network: three tinted divisions, a dot per program sized by how connected
          it is, and 397 links between programs that share a required course, 86 of them crossing a division.
          Open any program to see its four-year route, which classes to take in which year and how they feed its
          requirements.
        </p>
        <p>
          The layout is deterministic (no randomness, so every program lands in the same spot on every load),
          drawn in SVG so it stays sharp at any zoom, and every dot is a focusable button you can reach with the
          keyboard.
        </p>
        <div className='slide-footer'>
          <p><strong>SCROLL FOR YOUR PLAN</strong></p>
        </div>
      </div>
    ),
  },
  {
    id: 'cmg-3',
    content: (
      <div className='slide-inner-content'>
        <h1>My Part: Your Plan</h1>
        <p>
          I added Your Plan. Upload your Workday unofficial transcript and the site tells you how far along you
          are in your major, and which other programs you’re closest to. The PDF is read entirely in your browser
          with pdf.js; a tested parser handles AP credit, retakes, withdrawals, in-progress courses and labs.
          There’s no backend, and the site’s security policy blocks it from sending your data anywhere.
        </p>
        <p>
          Then the planner takes over: the classes you’ve already taken are filled in and no longer needed, and you
          drag and drop the rest of the courses you still need into the terms for the rest of your time at Colby.
          When it’s done, share the plan as a link or save it as a PDF to bring to your advisor.
        </p>
        <div className='slide-footer'>
          <p><strong>SCROLL FOR THE DEMO</strong></p>
        </div>
      </div>
    ),
  },
  {
    id: 'cmg-4',
    content: (
      <div className='slide-inner-content'>
        <video autoPlay loop muted playsInline className='background-video'>
          <source src={yourPlan} type='video/mp4' />
        </video>
      </div>
    ),
  },
  {
    id: 'cmg-5',
    content: (
      <div className='slide-inner-content'>
        <h1>Built From Feedback: Resources</h1>
        <p>
          When we shared the guide, one student told us they didn’t know how to add or drop a major. That isn’t a
          question the map answers, so I added a Resources page that gathers the Registrar’s official PDF forms
          and makes them available in one place, next to the requirements they relate to.
        </p>
        <p>
          It’s a small page, but it came straight from a user, and it shows how I work: listen to the people
          using the product and fold their feedback back into it.
        </p>
        <div className='slide-footer'>
          <p><strong>SCROLL FOR THE PAGE</strong></p>
        </div>
      </div>
    ),
  },
  {
    id: 'cmg-6',
    content: (
      <div className='slide-inner-content'>
        <video autoPlay loop muted playsInline className='background-video'>
          <source src={resources} type='video/mp4' />
        </video>
      </div>
    ),
  },
  {
    id: 'cmg-7',
    content: (
      <div className='slide-inner-content'>
        <h1>How It’s Built</h1>
        <p>
          The whole site is static files on GitHub Pages: no accounts, no database, no API, so there’s no student
          data to leak. A requirement engine turns catalogue prose like “two 300-level biology electives from 320,
          323, 345” into slots any matching course can fill, and checks the all-College requirements against
          designations for 1,194 courses. Phrases it can’t read with confidence are left out, so it never
          overstates progress.
        </p>
        <p>
          Every pull request runs unit tests, a data check that fails the build if the catalogue data doesn’t add
          up, and Playwright tests on desktop and phone against the production build. Merging to main deploys.
        </p>
        <div className='slide-footer'>
          <p><strong>SCROLL TO TRY IT YOURSELF</strong></p>
        </div>
      </div>
    ),
  },
  {
    id: 'cmg-8',
    content: (
      <div className='slide-inner-content live-demo-slide'>
        <LiveDemo
          url={LIVE_URL}
          accent='#2f6fd6'
          blurb='Search for a program, open its four-year route, or upload your unofficial transcript in Your Plan. Nothing leaves your browser.'
        />
      </div>
    ),
  },
];

function MajorGuide() {
  return <SlideDeck slides={slides} liveUrl={LIVE_URL} footerTitle='COLBY MAJOR GUIDE' className='morrow-body' />;
}

export default transition(MajorGuide);
