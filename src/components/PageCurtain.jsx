// Page transition "vignette" (used by src/transitionGallery.jsx).
// Leaving a page: soft blurred panels close in from all four sides and meet in the middle.
// Arriving: they retract back out to the edges they came from.
// Each panel has a wide feathered inner edge (the blur); styles in PageTransition.css.
// Only transforms animate, so it stays smooth.
import { useRef } from 'react';
import { motion } from 'framer-motion';
import logo from '../assets/portfolio-logo-w.png?w=200';
import '../styles/PageTransition.css';

// Keep in sync with COVER_MS in ScrollToTop.jsx (it scrolls once the page is covered)
const COVER_SECONDS = 0.7;
const EASE = [0.76, 0, 0.24, 1]; // fast in the middle, gentle at both ends

// Panels are 80vw wide / 80vh tall, so 82 pushes each one (feather included) fully off screen
const OUT = { left: { x: '-82vw' }, right: { x: '82vw' }, top: { y: '-82vh' }, bottom: { y: '82vh' } };
const IN = { left: { x: 0 }, right: { x: 0 }, top: { y: 0 }, bottom: { y: 0 } };

const reveal = { duration: 0.9, ease: EASE, delay: 0.1 };
const cover = { duration: COVER_SECONDS, ease: EASE };

export default function PageCurtain() {
  const ref = useRef(null);

  const panel = (side, children) => (
    <motion.div
      className={`curtain-panel curtain-${side}`}
      initial={IN[side]}
      animate={{ ...OUT[side], transition: reveal }}
      exit={{ ...IN[side], transition: cover }}
      // The left panel shows/hides the whole curtain (display: none between transitions
      // so the drifting blobs cost nothing)
      {...(side === 'left' && {
        onAnimationStart: () => { ref.current.style.display = 'block'; },
        onAnimationComplete: (target) => {
          if (target.x === OUT.left.x) ref.current.style.display = 'none';
        },
      })}
    >
      {children}
    </motion.div>
  );

  return (
    <div className="page-curtain" ref={ref} aria-hidden="true">
      {panel('top')}
      {panel('bottom')}
      {panel('left', <>
        <span className="page-curtain-blob blob-sky" />
        <span className="page-curtain-blob blob-plum" />
      </>)}
      {panel('right', <>
        <span className="page-curtain-blob blob-mint" />
        <span className="page-curtain-blob blob-sky" />
      </>)}

      {/* Logo appears once the sides meet and fades as they retract */}
      <motion.img
        src={logo}
        alt=""
        className="page-curtain-logo"
        initial={{ opacity: 0.9 }}
        animate={{ opacity: 0, transition: { duration: 0.25 } }}
        exit={{ opacity: 0.9, transition: { duration: 0.25, delay: COVER_SECONDS - 0.25 } }}
      />
    </div>
  );
}
