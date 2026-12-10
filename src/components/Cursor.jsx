// Custom cursor (mouse only): a white dot that sits exactly on the pointer and a thin ring that
// trails it. Over links, buttons and project pieces the ring grows and turns the site's light blue;
// it shrinks a little while pressed. Phones, tablets and reduced-motion keep the normal cursor.
// Styles in Cursor.css.
import { useEffect, useRef } from 'react';
import '../styles/Cursor.css';

const TRAIL = 0.18; // how quickly the ring catches up each frame (lower = longer trail)
const INTERACTIVE = 'a, button, [role="tab"], .cyl-cell, .gallery-piece';

export default function Cursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    const root = document.documentElement;
    root.classList.add('has-custom-cursor');

    const mouse = { x: -100, y: -100 };
    const trail = { x: -100, y: -100 };
    const vel = { x: 0, y: 0 };
    let lastMove = 0;
    let raf;

    const onMove = (e) => {
      vel.x = e.clientX - mouse.x;
      vel.y = e.clientY - mouse.y;
      lastMove = performance.now();
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      dot.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0)`;
      root.classList.remove('cursor-hidden');
    };
    const onDown = () => ring.classList.add('is-down');
    const onUp = () => ring.classList.remove('is-down');
    // Leaving the window, or moving into an embedded page (the live demos), hides it
    // (entering an iframe fires mouseout with the iframe as relatedTarget; mousemove brings it back on the way out)
    const onLeave = (e) => { if (!e.relatedTarget || e.relatedTarget.tagName === 'IFRAME') root.classList.add('cursor-hidden'); };

    const frame = () => {
      raf = requestAnimationFrame(frame);
      trail.x += (mouse.x - trail.x) * TRAIL;
      trail.y += (mouse.y - trail.y) * TRAIL;
      ring.style.translate = `${trail.x}px ${trail.y}px`; // not transform: the press `scale` would also shrink a transform offset and jump the ring left
      // Checked every frame, not on mouseover, so the ring updates when a click swaps the page under a still mouse
      ring.classList.toggle('is-hover', !!document.elementFromPoint(mouse.x, mouse.y)?.closest(INTERACTIVE));
      // Chrome sends no event when the mouse goes into an embedded site (the live demos), so: if moves
      // stopped and the last one was heading into an iframe, hide; the next move out here shows it again
      if (performance.now() - lastMove > 80) {
        const nx = mouse.x + vel.x, ny = mouse.y + vel.y;
        for (const f of document.querySelectorAll('iframe')) {
          const r = f.getBoundingClientRect();
          if (nx > r.left - 8 && nx < r.right + 8 && ny > r.top - 8 && ny < r.bottom + 8) root.classList.add('cursor-hidden');
        }
      }
    };
    frame();

    window.addEventListener('mousemove', onMove);
    window.addEventListener('blur', onUp);
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    window.addEventListener('dragend', onUp);
    document.addEventListener('mouseout', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      root.classList.remove('has-custom-cursor', 'cursor-hidden');
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('blur', onUp);
      window.removeEventListener('dragend', onUp);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      document.removeEventListener('mouseout', onLeave);
    };
  }, []);

  return (
    <>
      <div className='cursor-ring' ref={ringRef} aria-hidden='true' />
      <div className='cursor-dot' ref={dotRef} aria-hidden='true' />
    </>
  );
}
