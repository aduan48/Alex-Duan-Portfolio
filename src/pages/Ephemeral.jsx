import GalleryLayout from '../components/GalleryLayout';
import transition from '../transitionGallery';

const slides = import.meta.glob('../ephemeral_portfolio/*.webp', { eager: true, import: 'default' });
// 640px copies for the Gallery / Info views, made from the same photos at build time (vite-imagetools)
const thumbs = import.meta.glob('../ephemeral_portfolio/*.webp', { eager: true, import: 'default', query: { w: 640 } });
// 1080px copies for phones (only the Detailed view is shown there)
const phoneSlides = import.meta.glob('../ephemeral_portfolio/*.webp', { eager: true, import: 'default', query: { w: 1080 } });

const paragraphs = [
  "Ephemeral is a series of moody, late-night portrait edits about memory and how quickly things fade. I wanted each piece to feel like a moment you only half remember, a little blurred and distorted, but still emotional.",
  "Every piece is built around a face. Putting a person's gaze at the center gives you something to connect with right away, and then the distortion, glow and texture around them pull you into the rest of the image.",
  "The color does a lot of the work. Deep blacks sit against neon pinks, electric blues and warm amber, which gives the whole series a nighttime, slightly restless energy. Seen together, the posts feel like frames from the same strange night.",
];

function Ephemeral() {
  return <GalleryLayout title="EPHEMERAL" paragraphs={paragraphs} slides={slides} thumbs={thumbs} phoneSlides={phoneSlides} />;
}

const EphemeralPage = transition(Ephemeral);

export default EphemeralPage;
