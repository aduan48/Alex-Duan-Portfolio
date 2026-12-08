import GalleryLayout from '../components/GalleryLayout';
import transition from '../transitionGallery';

const slides = import.meta.glob('../club_hockey_designs/*.webp', { eager: true, import: 'default' });
// 640px copies for the Gallery / Info views, made from the same photos at build time (vite-imagetools)
const thumbs = import.meta.glob('../club_hockey_designs/*.webp', { eager: true, import: 'default', query: { w: 640 } });
// 1080px copies for phones (only the Detailed view is shown there)
const phoneSlides = import.meta.glob('../club_hockey_designs/*.webp', { eager: true, import: 'default', query: { w: 1080 } });

// Display order (file names without .webp): the home opener, then the season's matchups
const order = ['homeopener', 'Umass', 'Bates', 'Tufts', 'UMaine', 'St_joes'];

const paragraphs = [
  "Gameday graphics for Colby Club Hockey's season, from the home opener to matchups against UMass, Bates, Tufts, UMaine and St. Joseph's. Each piece turns a date and an opponent into a graphic built to stop the scroll and get fans to the rink.",
  "The series works as one system: the club's blue and white, a consistent type hierarchy for opponent, date and time, and action photography of the team's own players, so every post is instantly recognizable as Colby Club Hockey while each matchup still gets its own energy.",
];

function ClubHockeyDesign() {
  return <GalleryLayout title="CLUB HOCKEY" paragraphs={paragraphs} slides={slides} thumbs={thumbs} phoneSlides={phoneSlides} order={order} />;
}

export default transition(ClubHockeyDesign);
