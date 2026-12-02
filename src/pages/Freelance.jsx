import GalleryLayout from '../components/GalleryLayout';
import transition from '../transitionGallery';

const slides = import.meta.glob('../freelance_work/*.webp', { eager: true, import: 'default' });
// 640px copies for the Gallery / Info views, made from the same photos at build time (vite-imagetools)
const thumbs = import.meta.glob('../freelance_work/*.webp', { eager: true, import: 'default', query: { w: 640 } });
// 1080px copies for phones (only the Detailed view is shown there)
const phoneSlides = import.meta.glob('../freelance_work/*.webp', { eager: true, import: 'default', query: { w: 1080 } });

// Display order (file names without .webp)
const order = [
  'Asilin', 'Ben', 'Colin', 'Luke', 'Nathan', 'Owen', 'Needham_Lax',
  'womens_schedule', 'blackout', 'Bates', 'homeopener', 'St_joes', 'Tufts', 'UMaine',
];

const lightTheme = {
  color1: '#ffffff',
  color2: '#ffffff',
  color3: '#cccccc',
  color4: '#ffffff',
};

const paragraphs = [
  "A collection of freelance sports design work spanning gameday graphics for Colby Club Hockey and Needham High School, alongside athlete commitment announcements. Each piece is built to stop the scroll—turning schedules, matchups, and milestone moments into graphics that feel as big as the occasion they celebrate.",
  "The commitment series centers on the athlete. Bold portraiture, strong typographic hierarchy, and clear placement of school and program branding give each announcement a personal, editorial feel while keeping the set visually consistent from one athlete to the next.",
  "The gameday work adapts to each client's visual identity. From home openers and blackout games to rivalry matchups and season schedules, every graphic pairs dynamic composition with the team's own colors and marks—building anticipation before puck drop or first whistle and keeping fans engaged throughout the season.",
];

function Freelance() {
  return <GalleryLayout title="FREELANCE" paragraphs={paragraphs} slides={slides} thumbs={thumbs} phoneSlides={phoneSlides} order={order} theme="theme-light" canvasColors={lightTheme} />;
}

const FreelancePage = transition(Freelance);

export default FreelancePage;
