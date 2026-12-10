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
  "These are the gameday graphics I made for Colby Club Hockey's season, from the home opener through games against UMass, Bates, Tufts, UMaine and St. Joseph's. Each one had a simple job: tell people who we're playing and when, and get them to the rink.",
  "I treated the season as one set rather than a pile of separate posts. They all use the club's blue and white, the opponent, date and time always sit in the same order, and the photos are of our own players in action. That way you can tell it's Colby Club Hockey at a glance, while each matchup still gets its own look.",
];

function ClubHockeyDesign() {
  return <GalleryLayout title="CLUB HOCKEY" paragraphs={paragraphs} slides={slides} thumbs={thumbs} phoneSlides={phoneSlides} order={order} />;
}

export default transition(ClubHockeyDesign);
