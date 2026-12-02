import GalleryLayout from '../components/GalleryLayout';
import transition from '../transitionGallery';

const slides = import.meta.glob('../ephemeral_portfolio/*.webp', { eager: true, import: 'default' });
// 640px copies for the Gallery / Info views, made from the same photos at build time (vite-imagetools)
const thumbs = import.meta.glob('../ephemeral_portfolio/*.webp', { eager: true, import: 'default', query: { w: 640 } });
// 1080px copies for phones (only the Detailed view is shown there)
const phoneSlides = import.meta.glob('../ephemeral_portfolio/*.webp', { eager: true, import: 'default', query: { w: 1080 } });

const paragraphs = [
  "A visual exploration of distortion, memory, and digital impermanence. Moving past structural minimalism, this collection functions as an intentional dive into sensory-driven graphic design—focusing on how visual mediums can capture a visceral human emotion rather than relying on static, flat layouts.",
  "The creative direction relies heavily on the power of the gaze. By centering each composition around striking, intimate portraiture, an immediate psychological connection is forged with the viewer. This look acts as an anchor point, pulling the audience directly into the design's distinct, atmospheric universe.",
  "To establish this moody, cinematic tension, the work leverages vivid, high-contrast color theory. Deep, velvety blacks are juxtaposed against glowing neon magentas, electric blues, and burning amber gradients. These complementary color pairings produce a rich, late-night aesthetic filled with an underlying kinetic energy.",
];

function Ephemeral() {
  return <GalleryLayout title="EPHEMERAL" paragraphs={paragraphs} slides={slides} thumbs={thumbs} phoneSlides={phoneSlides} theme="theme-dark" />;
}

const EphemeralPage = transition(Ephemeral);

export default EphemeralPage;
