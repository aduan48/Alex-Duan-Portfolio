import GalleryLayout from '../components/GalleryLayout';
import transition from '../transitionGallery';

const slides = import.meta.glob('../colby_portfolio/*.webp', { eager: true, import: 'default' });
// 640px copies for the Gallery / Info views, made from the same photos at build time (vite-imagetools)
const thumbs = import.meta.glob('../colby_portfolio/*.webp', { eager: true, import: 'default', query: { w: 640 } });
// 1080px copies for phones (only the Detailed view is shown there)
const phoneSlides = import.meta.glob('../colby_portfolio/*.webp', { eager: true, import: 'default', query: { w: 1080 } });

const paragraphs = [
  "These are the graphics I make for Colby Men's Soccer's Instagram. Every game gets its own post, from regular matchdays to double headers, and the goal is simple: make people want to show up and cheer, and make the team look as good online as they play on the field.",
  "I didn't want every post to look like the last one with a new date swapped in. So each graphic gets its own layout, whether that's a sharp diagonal cut through a player photo, the opponent's name stacked vertically down the side, or a split frame when there are two games in one day. The feel changes from game to game, but it always reads as Colby.",
  "What holds the series together is the color and the details. Everything is built around Colby Blue with white type, some smoke texture and shadow for depth, and the same recurring pieces: the Mule, the \"C\" crest and the other team's logo. Scroll through the feed and it looks like one season, told one game at a time.",
];

function Colby() {
  return <GalleryLayout title="Colby Soccer" paragraphs={paragraphs} slides={slides} thumbs={thumbs} phoneSlides={phoneSlides} />;
}

const ColbyPage = transition(Colby);

export default ColbyPage;
