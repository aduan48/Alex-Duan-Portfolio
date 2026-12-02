import GalleryLayout from '../components/GalleryLayout';
import transition from '../transitionGallery';

const slides = import.meta.glob('../colby_portfolio/*.webp', { eager: true, import: 'default' });
// 640px copies for the Gallery / Info views, made from the same photos at build time (vite-imagetools)
const thumbs = import.meta.glob('../colby_portfolio/*.webp', { eager: true, import: 'default', query: { w: 640 } });
// 1080px copies for phones (only the Detailed view is shown there)
const phoneSlides = import.meta.glob('../colby_portfolio/*.webp', { eager: true, import: 'default', query: { w: 1080 } });

const lightTheme = {
  color1: '#ffffff',
  color2: '#ffffff',
  color3: '#cccccc',
  color4: '#ffffff',
};

const paragraphs = [
  "A dynamic visual exploration of collegiate athletic identity, momentum, and brand cohesion. Moving beyond standard sports promotion, this collection functions as an intentional dive into narrative-driven graphic design—focusing on how visual mediums can capture the high-stakes kinetic energy of Colby Men's Soccer rather than relying on static game-day layouts.",
  "The creative direction relies heavily on a structured yet versatile visual hierarchy. By utilizing variations in spatial layout—ranging from sharp diagonal slashes and vertical typographic pillars to stacked \"Double Header\" split-frames—the work avoids repetitive templating. Instead, each unique composition introduces a new rhythm that adapts seamlessly to the specific narrative of the match, while retaining a unified core identity.",
  "To establish a powerful, authoritative brand presence, the work leverages a meticulous, monochromatic color theory deeply rooted in the institution's heritage. Pervasive layers of Colby Blue are masterfully juxtaposed against crisp whites, subtle drop shadows, and atmospheric smoke textures. This consistent palette, paired with recurring brand elements like the Mule mascot silhouette, the stylized \"C\" crest, and distinct opponent iconography, anchors the audience directly into a fierce, cinematic athletic universe.",
];

function Colby() {
  return <GalleryLayout title="Colby Soccer" paragraphs={paragraphs} slides={slides} thumbs={thumbs} phoneSlides={phoneSlides} theme="theme-light" canvasColors={lightTheme} />;
}

const ColbyPage = transition(Colby);

export default ColbyPage;
