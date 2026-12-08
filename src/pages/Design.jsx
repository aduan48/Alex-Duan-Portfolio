import transition from '../transitionGallery';
import Cylinder from '../components/Cylinder';
import { DESIGN_GALLERIES } from '../components/galleryImages';
import '../styles/Design.css';

const COUNT = DESIGN_GALLERIES.reduce((n, g) => n + g.photos.length, 0);
const SECTIONS = DESIGN_GALLERIES.map((g) => ({ path: g.path, items: g.photos, meta: `${g.photos.length} pieces` }));

// Graphic design page: every design piece on the 3D cylinder, grouped by project
function Design() {
  return (
    <div className='Design'>
      <header className='design-bar'>
        <h1>Graphic Design <sup>({COUNT})</sup></h1>
      </header>
      <Cylinder sections={SECTIONS} />
    </div>
  );
}

export default transition(Design);
