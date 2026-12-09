// Website case studies (Morrow, Studio at Colby, Dragons, Club Hockey): the slides on a 3D ring,
// zoomed in so the current slide nearly fills the screen and its neighbours curve away at the edges.
// Each scroll gesture, swipe, arrow key or arrow button moves exactly one slide, gliding smoothly;
// the ring has no ends. Same motion as the design pages (GalleryLayout.jsx).
// Slide styles come from ClubHockey.css / Dragons.css, themed and laid out by DeckTheme.css.
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/ClubHockey.css';
import '../styles/DeckTheme.css';

// One scroll gesture = one slide, however hard the swipe: no ripping through the deck
const WHEEL_TRIGGER = 40; // scroll this far to move on (small nudges do nothing)
const QUIET_MS = 220;     // a gesture ends once wheel events stop for this long (trackpads coast)
const MIN_GAP_MS = 700;   // and never more than one slide per this long
const SWIPE_MIN = 40;     // phones: finger travel for one slide
const EASE = 0.075;       // how quickly the ring glides to the slide each frame (lower = softer)

const mod = (n, m) => ((n % m) + m) % m;

function size() {
  const phone = window.innerWidth <= 900;
  // Big: the current slide fills most of the screen between the top bar and the footer labels
  return { w: window.innerWidth * (phone ? 0.92 : 0.84), h: window.innerHeight * (phone ? 0.8 : 0.87) };
}

/**
 * slides:      [{ id, content }] in order
 * liveUrl:     link for the LIVE SITE button
 * footerTitle: project name in the bottom-right corner
 * className:   extra class on the page wrapper, for page-specific styles
 * rootClass:   the deck's own stylesheet class: 'club-hockey-body' (ClubHockey.css) or 'dragons-body' (Dragons.css)
 */
export default function SlideDeck({ slides, liveUrl, footerTitle, className = '', rootClass = 'club-hockey-body' }) {
  const n = slides.length;
  const [front, setFront] = useState(0); // slide nearest the front (unbounded)
  const [dims, setDims] = useState(size);
  const stageRef = useRef(null);
  const ringRef = useRef(null);
  const slideRefs = useRef([]);
  const motion = useRef({ pos: 0, target: 0 });

  // Arrow buttons, keys, wheel and swipe: one slide at a time
  const stepBy = (d) => {
    motion.current.target = Math.round(motion.current.target) + d;
  };

  const step = 360 / n;
  // Wide panels need a big ring; a small gap keeps neighbours apart
  const radius = (dims.w * 1.04) / (2 * Math.tan(Math.PI / n));
  const active = mod(front, n);

  // One loop: ease toward the target, turn the ring, fade slides as they face away
  useEffect(() => {
    let raf;
    let shown = Math.round(motion.current.pos);
    const frame = () => {
      raf = requestAnimationFrame(frame);
      const m = motion.current;
      const v = m.target - m.pos;
      m.pos = Math.abs(v) < 0.0005 ? m.target : m.pos + v * EASE;
      ringRef.current.style.transform = `translateZ(${-radius}px) rotateY(${-m.pos * step}deg)`;
      slideRefs.current.forEach((el, i) => {
        if (!el) return;
        const facing = Math.cos(((i - m.pos) * step * Math.PI) / 180);
        el.style.opacity = Math.max(0, facing * 1.6 - 0.6).toFixed(3);
        el.style.pointerEvents = facing > 0.97 ? '' : 'none'; // only the slide in front is interactive
      });
      const nearest = Math.round(m.pos);
      if (nearest !== shown) { shown = nearest; setFront(nearest); }
    };
    frame();
    return () => cancelAnimationFrame(raf);
  }, [radius, step]);

  // Only the slide in front plays its videos
  useEffect(() => {
    slideRefs.current.forEach((el, i) => {
      el?.querySelectorAll('video').forEach((v) => {
        if (i === active) v.play().catch(() => {});
        else v.pause();
      });
    });
  }, [active]);

  // Input: each wheel gesture or swipe moves exactly one slide; keys step one slide
  useEffect(() => {
    const stage = stageRef.current;
    let acc = 0;        // scroll gathered in the current gesture
    let locked = false; // this gesture already moved a slide
    let lastStep = 0;
    let quiet;
    let touchX = 0;
    let touchY = 0;

    // Unlock once the gesture (including a trackpad's coasting) has stopped and enough time has passed
    const unlockWhenQuiet = () => {
      clearTimeout(quiet);
      quiet = setTimeout(function release() {
        const wait = MIN_GAP_MS - (performance.now() - lastStep);
        if (wait > 0) { quiet = setTimeout(release, wait); return; }
        locked = false;
        acc = 0;
      }, QUIET_MS);
    };

    const onWheel = (e) => {
      e.preventDefault();
      const d = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      unlockWhenQuiet();
      if (locked || d === 0) return;
      acc += d;
      if (Math.abs(acc) >= WHEEL_TRIGGER) {
        stepBy(Math.sign(acc));
        locked = true;
        lastStep = performance.now();
      }
    };
    const onKey = (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') stepBy(1);
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') stepBy(-1);
    };
    const onTouchStart = (e) => { touchX = e.touches[0].clientX; touchY = e.touches[0].clientY; };
    const onTouchEnd = (e) => {
      const dx = touchX - e.changedTouches[0].clientX;
      const dy = touchY - e.changedTouches[0].clientY;
      const d = Math.abs(dx) > Math.abs(dy) ? dx : dy;
      if (Math.abs(d) > SWIPE_MIN) stepBy(Math.sign(d));
    };
    const onResize = () => setDims(size());

    stage.addEventListener('wheel', onWheel, { passive: false });
    stage.addEventListener('touchstart', onTouchStart, { passive: true });
    stage.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      clearTimeout(quiet);
      stage.removeEventListener('wheel', onWheel);
      stage.removeEventListener('touchstart', onTouchStart);
      stage.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <div className={`${rootClass} slide-ring-stage ${className}`} ref={stageRef}>
      <nav className='nav-container'>
        <div className='nav-item'>
          <Link to='/coding'>← CODING</Link>
        </div>

        <div className='story-tracker'>
          {slides.map((_, index) => {
            let barClass = 'tracker-bar';
            if (index < active) barClass += ' completed';
            if (index === active) barClass += ' active';
            return <div key={index} className={barClass} />;
          })}
        </div>

        <div className='nav-item'>
          <a href={liveUrl} target='_blank' rel='noopener noreferrer'>LIVE SITE</a>
        </div>
      </nav>

      <div className='slider-track' style={{ '--sw': `${dims.w}px`, '--sh': `${dims.h}px` }}>
        <div className='slide-ring' ref={ringRef}>
          {slides.map((slide, i) => (
            <div
              className={`Slides ${i === active ? 'is-current' : ''}`}
              id={slide.id}
              key={slide.id}
              ref={(el) => { slideRefs.current[i] = el; }}
              style={{ transform: `rotateY(${i * step}deg) translateZ(${radius}px)` }}
              aria-hidden={i !== active}
            >
              {slide.content}
            </div>
          ))}
        </div>
      </div>

      {/* Previous / next. No previous on the title slide: the deck starts there */}
      {active !== 0 && (
        <button type='button' className='slide-arrow slide-arrow-prev' onClick={() => stepBy(-1)} aria-label='Previous slide'><svg width='18' height='18' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round' aria-hidden='true'><path d='M19 12H5M11 6l-6 6 6 6' /></svg></button>
      )}
      <button type='button' className='slide-arrow slide-arrow-next' onClick={() => stepBy(1)} aria-label='Next slide'><svg width='18' height='18' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round' aria-hidden='true'><path d='M5 12h14M13 6l6 6-6 6' /></svg></button>

      <div className='page-footer'>
        <p>{String(active + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}</p>
        <p>{footerTitle}</p>
      </div>
    </div>
  );
}
