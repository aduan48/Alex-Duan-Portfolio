// Graphic design project page. Two tabs:
//   Detailed: the project's pieces on a 3D ring. Scrolling or swiping turns it smoothly and it
//             glides on to the next piece when you stop; the arrow keys or a click on a side piece
//             step one at a time. A counter shows where you are. The ring has no ends.
//   Info:     the project's title and write-up, over the dimmed ring.
// Styles in Gallery.css. Plain CSS 3D, driven by one requestAnimationFrame loop.
import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { toList } from './galleryImages';
import '../styles/Gallery.css';

const PX_PER_PIECE = 320; // scroll distance that turns the ring one piece
const MAX_WHEEL = 60;     // cap per wheel event, so a mouse notch and a trackpad flick feel alike
const SETTLE_MS = 140;    // after scrolling stops this long, glide to the nearest piece
const EASE = 0.075;       // how quickly the ring catches up each frame (lower = softer, longer glide)
const MIN_SLOTS = 12;     // projects with fewer pieces repeat them, so the ring stays wide and round

const pad = (n) => String(n).padStart(2, '0');
const mod = (n, m) => ((n % m) + m) % m;

function size() {
  // Height-led so a portrait piece always fits between the top bar and the counter
  const h = Math.min(window.innerHeight * 0.62, 720, window.innerWidth * 0.95 / 0.77);
  return { w: h * 0.77, h };
}

/**
 * slides:      import.meta.glob(..., { eager: true, import: 'default' }) results, full size
 * phoneSlides: optional smaller copies used on phones
 * thumbs:      640px copies; only used to find the piece the Graphic Design cylinder opened
 * order:       optional list of file names to set the order
 */
export default function GalleryLayout({ title, paragraphs, slides, thumbs, phoneSlides, order }) {
  const phone = window.matchMedia('(max-width: 900px)').matches;
  const pieces = toList(phone && phoneSlides ? phoneSlides : slides, order);
  const count = pieces.length;
  const slots = count * Math.ceil(MIN_SLOTS / count); // places on the ring; slot i shows piece i % count
  const { state } = useLocation(); // { photo: thumb url } when opened from the Graphic Design cylinder
  const startAt = Math.max(0, toList(thumbs, order).indexOf(state?.photo));

  const [tab, setTab] = useState('detailed');
  const [front, setFront] = useState(startAt); // slot nearest the front (unbounded), for the counter
  const [dims, setDims] = useState(size);
  const stageRef = useRef(null);
  const ringRef = useRef(null);
  const cellRefs = useRef([]);
  // Positions in pieces, unbounded so the ring turns forever: where it is, and where it's heading
  const motion = useRef({ pos: startAt, target: startAt });

  const step = 360 / slots;
  // Each piece's flat panel just touches its neighbours (plus a small gap)
  const radius = (dims.w * 1.12) / (2 * Math.tan(Math.PI / slots));
  const slot = mod(front, slots);   // the slot in front
  const current = slot % count;     // the piece in front, for the counter

  // One loop: ease toward the target, turn the ring, fade pieces facing away
  useEffect(() => {
    let raf;
    let shown = Math.round(motion.current.pos);
    const frame = () => {
      raf = requestAnimationFrame(frame);
      const m = motion.current;
      const v = m.target - m.pos;
      m.pos = Math.abs(v) < 0.0005 ? m.target : m.pos + v * EASE;
      ringRef.current.style.transform = `translateZ(${-radius}px) rotateY(${-m.pos * step}deg)`;
      cellRefs.current.forEach((el, i) => {
        if (!el) return;
        const facing = Math.cos(((i - m.pos) * step * Math.PI) / 180);
        el.style.opacity = Math.max(0, facing * 1.15 - 0.15).toFixed(3);
        el.style.pointerEvents = facing > 0.3 ? '' : 'none';
      });
      const nearest = Math.round(m.pos);
      if (nearest !== shown) { shown = nearest; setFront(nearest); }
    };
    frame();
    return () => cancelAnimationFrame(raf);
  }, [radius, step]);

  // Input: wheel and swipe turn it freely, then it settles; keys step one piece
  useEffect(() => {
    const stage = stageRef.current;
    const m = motion.current;
    let settle;
    let dir = 1; // direction of the latest scroll
    let lastX = 0;
    let lastY = 0;
    // Settle on the next whole piece in the direction you were scrolling, never back the other way,
    // so the ring only ever glides forward and stops (no rocking back and forth)
    const settleSoon = () => {
      clearTimeout(settle);
      settle = setTimeout(() => {
        m.target = dir > 0 ? Math.ceil(m.target - 0.02) : Math.floor(m.target + 0.02);
      }, SETTLE_MS);
    };
    const stepBy = (dir) => { clearTimeout(settle); m.target = Math.round(m.target) + dir; };

    const onWheel = (e) => {
      e.preventDefault();
      const d = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (d === 0) return;
      dir = Math.sign(d);
      m.target += Math.max(-MAX_WHEEL, Math.min(MAX_WHEEL, d)) / PX_PER_PIECE;
      settleSoon();
    };
    const onKey = (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') stepBy(1);
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') stepBy(-1);
    };
    const onTouchStart = (e) => { clearTimeout(settle); lastX = e.touches[0].clientX; lastY = e.touches[0].clientY; };
    const onTouchMove = (e) => {
      const x = e.touches[0].clientX;
      const y = e.touches[0].clientY;
      const d = Math.abs(lastX - x) > Math.abs(lastY - y) ? lastX - x : lastY - y;
      if (d !== 0) dir = Math.sign(d);
      m.target += d / (window.innerWidth * 0.6); // a swipe across most of the screen is about one piece
      lastX = x;
      lastY = y;
    };
    const onTouchEnd = () => settleSoon();
    const onResize = () => setDims(size());

    stage.addEventListener('wheel', onWheel, { passive: false });
    stage.addEventListener('touchstart', onTouchStart, { passive: true });
    stage.addEventListener('touchmove', onTouchMove, { passive: true });
    stage.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      clearTimeout(settle);
      stage.removeEventListener('wheel', onWheel);
      stage.removeEventListener('touchstart', onTouchStart);
      stage.removeEventListener('touchmove', onTouchMove);
      stage.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  // Clicking a side piece brings it to the front, the short way round
  const goTo = (i) => {
    const m = motion.current;
    const from = Math.round(m.target);
    const diff = mod(i - mod(from, slots) + slots / 2, slots) - slots / 2;
    m.target = from + Math.round(diff);
  };

  return (
    <div className={`gallery-stage is-${tab}`} ref={stageRef}>
      <nav className='gallery-bar'>
        <Link to='/design' className='gallery-back'>← Graphic Design</Link>
        <div className='gallery-tabs' role='tablist'>
          {['detailed', 'info'].map((t) => (
            <button key={t} type='button' role='tab' aria-selected={tab === t} onClick={() => setTab(t)}>{t}</button>
          ))}
        </div>
        <span className='gallery-title'>{title}</span>
      </nav>

      <div className='gallery-ring-wrap' style={{ '--w': `${dims.w}px`, '--h': `${dims.h}px` }}>
        <div className='gallery-ring' ref={ringRef}>
          {Array.from({ length: slots }, (_, i) => pieces[i % count]).map((src, i) => (
            <button
              type='button'
              key={i}
              ref={(el) => { cellRefs.current[i] = el; }}
              className={`gallery-piece ${i === slot ? 'is-current' : ''}`}
              style={{ transform: `rotateY(${i * step}deg) translateZ(${radius}px)` }}
              onClick={() => goTo(i)}
              aria-label={`${title} piece ${(i % count) + 1} of ${count}`}
              tabIndex={tab === 'detailed' ? 0 : -1}
            >
              <img src={src} alt='' draggable={false} loading={Math.abs(i - startAt) < 3 ? 'eager' : 'lazy'} decoding='async' />
            </button>
          ))}
        </div>
      </div>

      <div className='gallery-counter' aria-live='polite'>
        <span className='gallery-counter-now'>{pad(current + 1)}</span>
        <span className='gallery-counter-total'>/ {pad(count)}</span>
      </div>
      <p className='gallery-hint'>Scroll to turn</p>

      <section className='gallery-info' aria-hidden={tab !== 'info'}>
        <h1>{title}</h1>
        {paragraphs.map((text, i) => <p key={i}>{text}</p>)}
      </section>
    </div>
  );
}
