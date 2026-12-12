import GalleryLayout from '../components/GalleryLayout';
import transition from '../transitionGallery';

const slides = import.meta.glob('../freelance_work/*.webp', { eager: true, import: 'default' });
// 640px copies for the Gallery / Info views, made from the same photos at build time (vite-imagetools)
const thumbs = import.meta.glob('../freelance_work/*.webp', { eager: true, import: 'default', query: { w: 640 } });
// 1080px copies for phones (only the Detailed view is shown there)
const phoneSlides = import.meta.glob('../freelance_work/*.webp', { eager: true, import: 'default', query: { w: 1080 } });

// Display order (file names without .webp)
// (the Colby Club Hockey gameday graphics moved to their own project, pages/ClubHockeyDesign.jsx)
const order = [
  'Asilin', 'Ben', 'Colin', 'Luke', 'Nathan', 'Owen', 'Needham_Lax', 'womens_schedule', 'blackout', 'homeNeedham',
];

const paragraphs = [
  "This is my freelance sports design work: gameday graphics for Needham High School, plus commitment announcements for athletes heading on to play in college. The common thread is making a big moment look like a big moment.",
  "The commitment graphics are about the athlete. I build each one around a strong portrait, with the athlete's name and new school clearly up front, so it feels personal and worth sharing, while the whole set still looks consistent from one athlete to the next.",
  "The gameday work follows each team's own colors and logos. Whether it's a blackout game, a rivalry matchup or the season schedule, I try to give every post some movement and energy so fans get excited before the game and stay engaged all season.",
];

function Freelance() {
  return <GalleryLayout title="FREELANCE" paragraphs={paragraphs} slides={slides} thumbs={thumbs} phoneSlides={phoneSlides} order={order} />;
}

const FreelancePage = transition(Freelance);

export default FreelancePage;
