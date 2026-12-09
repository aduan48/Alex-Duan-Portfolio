// Project "cylinder": media on the outside of a slowly turning 3D ring, each project as one
// continuous section. Drag or scroll to spin it (with inertia). Hovering a section lights it up
// and shows that project's blurb; clicking opens the project (photos open on that photo, as
// GalleryLayout reads state.photo). Plain CSS 3D, styles in Cylinder.css.
// Used by the Graphic Design page (photos) and the Coding page (landing-page videos).
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PROJECTS } from '../projects';
import '../styles/Cylinder.css';

const AUTO_SPEED = -0.05; // degrees per frame when idle

/**
 * sections: [{ path, items: [media url], meta: 'small caption text' }]
 * rows: items per column; aspect: cell height / width; video: items are videos
 * repeat: go round the ring this many times (fills it out when there are few items)
 * gap: empty space between projects, in cell widths
 * width: [fraction of the window width, min px, max px] for one cell
 */
export default function Cylinder({ sections, rows = 2, aspect = 1.25, video = false, repeat = 1, gap = 1, width = [0.075, 64, 140] }) {
  const navigate = useNavigate();
  const ringRef = useRef(null);
  const cellRefs = useRef([]);
  const [vw, setVw] = useState(() => window.innerWidth);
  const [hover, setHover] = useState(null);
  const hoverRef = useRef(null);
  useEffect(() => { hoverRef.current = hover; }, [hover]); // read by the spin loop
  const drag = useRef({ down: false, moved: 0, x: 0, touch: false });
  const hoverTimer = useRef();
  const spin = useRef(null); // { angle, vel }, kept across restarts (resizes) so the intro plays once
  useEffect(() => () => clearTimeout(hoverTimer.current), []);

  // Column layout: each project fills whole columns (top to bottom), then a gap
  const { cells, labels, step, total } = useMemo(() => {
    const cells = [];
    const labels = [];
    let col = 0;
    for (let r = 0; r < repeat; r++) {
      sections.forEach((s, index) => {
        const cols = Math.ceil(s.items.length / rows);
        s.items.forEach((src, i) => cells.push({ src, section: index, col: col + Math.floor(i / rows), row: i % rows }));
        labels.push({ section: index, col: col + (cols - 1) / 2 });
        col += cols + gap;
      });
    }
    return { cells, labels, step: 360 / col, total: col };
  }, [sections, rows, repeat, gap]);

  const cw = Math.min(width[2], Math.max(width[1], vw * width[0]));
  const ch = cw * aspect;
  const radius = (cw * 1.14 * total) / (2 * Math.PI);
  const gapY = cw * 0.14;

  useEffect(() => {
    const onResize = () => setVw(window.innerWidth);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Spin loop: opens with one full whirl that settles with the first project (01) centered in
  // front, then drifts. The ring has no ends: the angle just keeps growing either way.
  useEffect(() => {
    const home = -labels[0].col * step; // angle that faces the middle of the first project
    let intro = !spin.current;
    let { angle, vel } = spin.current ?? { angle: home - 360, vel: 0 };
    let raf;
    const d = drag.current;

    const frame = () => {
      raf = requestAnimationFrame(frame);
      if (d.down) intro = false; // a drag takes over from the intro
      if (intro) {
        angle += (home - angle) * 0.045;
        if (Math.abs(home - angle) < 0.3) { angle = home; intro = false; }
      } else if (!d.down) {
        const target = hoverRef.current === null ? AUTO_SPEED : 0;
        vel += (target - vel) * 0.035;
        angle += vel;
      }
      spin.current = { angle, vel };
      ringRef.current.style.transform = `translateZ(${-radius * 0.9}px) rotateX(-10deg) rotateY(${angle}deg)`;
      cellRefs.current.forEach((el, i) => {
        if (!el) return;
        const facing = Math.cos(((cells[i].col * step + angle) * Math.PI) / 180);
        // Shade media as it turns away; the far side, seen through the ring, isn't clickable
        el.style.setProperty('--shade', ((1 - facing) * 0.42).toFixed(3));
        el.style.pointerEvents = facing < 0 ? 'none' : '';
        // Videos only play while they're on the front half
        const v = video && el.firstChild;
        if (v && (facing > -0.2) === v.paused) {
          if (v.paused) v.play().catch(() => {});
          else v.pause();
        }
      });
    };
    frame();

    const onMove = (e) => {
      if (!d.down) return;
      const dx = e.clientX - d.x;
      d.x = e.clientX;
      d.moved += Math.abs(dx);
      vel = dx * 0.12;
      angle += vel;
    };
    const onUp = () => { d.down = false; };
    const onWheel = (e) => { intro = false; vel -= (e.deltaY + e.deltaX) * 0.004; }; // scrolling down turns it clockwise

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('wheel', onWheel, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('wheel', onWheel);
    };
  }, [radius, cells, labels, step, video]);

  const onPointerDown = (e) => {
    Object.assign(drag.current, { down: true, moved: 0, x: e.clientX, touch: e.pointerType !== 'mouse' });
  };

  const open = (cell) => {
    if (drag.current.moved > 6) return; // that was a drag
    // Touch has no hover: the first tap shows the blurb, a second tap opens the project
    if (drag.current.touch && hover !== cell.section) return setHover(cell.section);
    navigate(sections[cell.section].path, video ? undefined : { state: { photo: cell.src } });
  };

  const info = (index) => PROJECTS.find((p) => p.view === sections[index].path);
  const rowTop = (row) => (row - (rows - 1) / 2) * (ch + gapY) - ch / 2;
  const place = (col, y) => ({ transform: `rotateY(${col * step}deg) translateZ(${radius}px) translateY(${y}px)` });
  const active = hover === null ? null : info(hover);

  return (
    <div
      className={`cyl-stage ${hover !== null ? 'has-hover' : ''}`}
      onPointerDown={onPointerDown}
      onPointerLeave={(e) => { if (e.pointerType === 'mouse') { clearTimeout(hoverTimer.current); setHover(null); } }}
      style={{ '--cw': `${cw}px`, '--ch': `${ch}px` }}
    >
      <div className='cyl-ring' ref={ringRef}>
        {labels.map((l, i) => (
          <div key={i} className={`cyl-label ${hover === l.section ? 'is-active' : ''}`} style={place(l.col, rowTop(0) - 44)}>
            <span>{String(l.section + 1).padStart(2, '0')}</span> {info(l.section)?.title}
          </div>
        ))}
        {cells.map((c, i) => (
          <button
            type='button'
            key={i}
            ref={(el) => { cellRefs.current[i] = el; }}
            className={`cyl-cell ${hover === c.section ? 'is-active' : ''}`}
            style={place(c.col, rowTop(c.row))}
            // Short delay, so sweeping across other photos on the way to the caption's links doesn't switch it
            onPointerEnter={(e) => {
              if (e.pointerType !== 'mouse') return;
              clearTimeout(hoverTimer.current);
              hoverTimer.current = setTimeout(() => setHover(c.section), hover === null ? 0 : 160);
            }}
            onPointerLeave={() => clearTimeout(hoverTimer.current)}
            onClick={() => open(c)}
            aria-label={`Open ${info(c.section)?.title ?? 'project'}`}
          >
            {video
              ? <video src={c.src} muted loop playsInline preload='metadata' />
              : <img src={c.src} alt='' draggable={false} decoding='async' />}
          </button>
        ))}
      </div>

      {/* Blurb for the hovered project */}
      <div className='cyl-caption' aria-live='polite'>
        {active && (
          <div key={hover} className='cyl-caption-inner'>
            <span className='cyl-caption-index'>
              {String(hover + 1).padStart(2, '0')} / {String(sections.length).padStart(2, '0')}
              <em>{sections[hover].meta}</em>
            </span>
            <h2>{active.title}</h2>
            <p>{active.description}</p>
            {/* The project's outside links (site, GitHub, Instagram, brand PDF), from projects.js */}
            <div className='cyl-caption-links'>
              {active.links.map((link) => (
                <a key={link.label} href={link.href} target='_blank' rel='noopener noreferrer'>{link.label} {'\u2197\uFE0E'}</a>
              ))}
            </div>
            {/* A real link to the project (clicking any of its pieces on the ring does the same) */}
            <Link to={sections[hover].path} className='cyl-caption-cta'>Open project →</Link>
          </div>
        )}
      </div>

      <p className='cyl-hint'>Drag or scroll to spin</p>
    </div>
  );
}
