import GalleryLayout from '../components/GalleryLayout';
import transition from '../transitionGallery';

const slides = import.meta.glob('../ephemeral_portfolio/*.webp', { eager: true, import: 'default' });
// 640px copies for the Gallery / Info views, made from the same photos at build time (vite-imagetools)
const thumbs = import.meta.glob('../ephemeral_portfolio/*.webp', { eager: true, import: 'default', query: { w: 640 } });
// 1080px copies for phones (only the Detailed view is shown there)
const phoneSlides = import.meta.glob('../ephemeral_portfolio/*.webp', { eager: true, import: 'default', query: { w: 1080 } });

const paragraphs = [
  "Ephemeral is my most experimental work. It starts with photos I took of things I found beautiful: accidental light painting, falling snow, rocks, faces, small moments that caught my eye. I take those images and distort them until they feel as fleeting as the moment itself, and as close as I can get to the feeling I had when I took them.",
  "There's no fixed formula. Some pieces are built around a portrait, others around a blur of light or a texture I happened to catch, and I push each one with warping, glow and layering until it feels more like a memory than a photo. The point is to be bold and try things I wouldn't do in client work.",
  "The color does a lot of the work. Deep blacks sit against neon pinks, electric blues and warm amber, which gives the whole series a nighttime, slightly restless energy. Seen together, the posts feel like pieces of the same half-remembered night.",
];

function Ephemeral() {
  return <GalleryLayout title="EPHEMERAL" paragraphs={paragraphs} slides={slides} thumbs={thumbs} phoneSlides={phoneSlides} />;
}

const EphemeralPage = transition(Ephemeral);

export default EphemeralPage;
