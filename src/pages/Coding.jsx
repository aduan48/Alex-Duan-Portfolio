import transition from '../transitionGallery';
import Cylinder from '../components/Cylinder';
import morrowLanding from '../morrow/boston_flyover.mp4';
import majorGuideLanding from '../major_guide/home_demo.mp4';
import studioLanding from '../studio-colby/hero_demo.mp4';
import dragonsLanding from '../dragons_website/homepage_demo.mp4';
import hockeyLanding from '../colby_website/homepage_demo.mp4';
// Same black page and top bar as the Graphic Design page
import '../styles/Design.css';

// Each website's landing-page demo
const SECTIONS = [
  { path: '/coding/morrow', items: [morrowLanding], meta: 'Website' },
  { path: '/coding/major-guide', items: [majorGuideLanding], meta: 'Website' },
  { path: '/coding/studio-colby', items: [studioLanding], meta: 'Brand + Web' },
  { path: '/coding/dragons', items: [dragonsLanding], meta: 'Website' },
  { path: '/coding/club-hockey', items: [hockeyLanding], meta: 'Website' },
];

// Coding page: the websites' landing pages playing on a 3D ring
function Coding() {
  return (
    <div className='Design'>
      <header className='design-bar'>
        <h1>Coding <sup>({SECTIONS.length})</sup></h1>
      </header>
      {/* the sites go round twice so the ring reads as a ring, not a box */}
      <Cylinder sections={SECTIONS} video rows={1} aspect={0.625} repeat={2} gap={0.12} width={[0.24, 200, 380]} />
    </div>
  );
}

export default transition(Coding);
