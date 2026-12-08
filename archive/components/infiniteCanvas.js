import gsap from 'gsap';

// Photo size and spacing on the gallery pages (px). The home page Design Peek passes its own.
export const GALLERY_SIZE = { thumbW: 240, gap: 150 };
// Globe curve: bigger = flatter. Thumbs shrink and tilt away as they near the screen edge.
const GLOBE_RADIUS = 5; // x half the larger screen side

/**
 * The grid for n photos: how many cells to render so the repeating tile always covers
 * the screen, plus the photo/cell sizes. Photos fill the cells in order (cell i shows
 * photo i % n), so there are no empty spots.
 */
export function gridSize(n, { thumbW, gap } = GALLERY_SIZE) {
  const thumbH = Math.round(thumbW * 11 / 8.5);
  const cellW = thumbW + gap;
  const cellH = thumbH + gap;
  const w = Math.max(window.screen.width, window.innerWidth);
  const h = Math.max(window.screen.height, window.innerHeight);
  let cols = Math.ceil(w / cellW) + 1;
  // Keep a photo from sitting next to a copy of itself (above/below or across the wrap seams).
  // Needs n > 2: with 2 photos every column count fails the check and this would loop forever.
  if (n > 2) while (cols % n === 0 || (cols - 1) % n === 0) cols++;
  let rows = Math.max(Math.ceil(h / cellH) + 1, Math.ceil(n / cols));
  if (n > 2) while (((rows - 1) * cols) % n === 0) rows++;
  return { cols, rows, thumbW, thumbH, gap, cellW, cellH };
}

// Where cell i sits in the grid (also used for the cells' CSS --x / --y)
export function cellPosition(i, { cols, gap, cellW, cellH }) {
  return { x: gap + (i % cols) * cellW, y: Math.floor(i / cols) * cellH };
}

/**
 * Infinite, draggable canvas for the Gallery tab.
 * Panning moves every cell by (ox, oy) and wraps it around the cols x rows tile,
 * so the grid never ends. `.img` = the real thumbs (also used by Flip), `.img-clone` = the repeats.
 * A click (press without dragging) on a cell calls onSelect(photoIndex) from its data-index.
 *
 * frame (optional): an element the canvas lives inside, e.g. a box on the home page.
 * Without it the canvas fills the window (gallery pages) and the mouse wheel pans it;
 * with it, sizes come from the frame, dragging starts only inside it, and the wheel scrolls the page.
 */
export function createInfiniteCanvas(gallery, grid, { isActive = () => true, onSelect = () => {}, frame } = {}) {
  const reals = [...gallery.querySelectorAll('.img')];
  const clones = [...gallery.querySelectorAll('.img-clone')];
  const canvas = { ox: 0, oy: 0, tx: 0, ty: 0, ready: false, items: [] };
  const stateEl = frame || document.body; // gets the grab-cursor classes
  let drag = null;

  function measure() {
    canvas.w = frame ? frame.clientWidth : window.innerWidth;
    canvas.h = frame ? frame.clientHeight : window.innerHeight;
    canvas.top = frame ? 0 : gallery.getBoundingClientRect().top;
    const minY = -grid.cellH - canvas.top;
    canvas.wrapX = gsap.utils.wrap(-grid.cellW, grid.cols * grid.cellW - grid.cellW);
    canvas.wrapY = gsap.utils.wrap(minY, minY + grid.rows * grid.cellH);
    canvas.items = [...reals, ...clones].map((el, i) => {
      const { x, y } = cellPosition(i, grid);
      return { el, bx: x, by: y, clone: i >= reals.length };
    });
    render();
  }

  function render() {
    const cx = canvas.w / 2;
    const cy = canvas.h / 2;
    const R = Math.max(cx, cy) * GLOBE_RADIUS;
    canvas.items.forEach(({ el, bx, by, clone }) => {
      if (!canvas.ready && !clone) return; // Flip owns the real thumbs while it animates
      const x = canvas.wrapX(bx + canvas.ox);
      const y = canvas.wrapY(by + canvas.oy);
      // Distance from screen center, as an angle around the globe
      const dx = x + grid.thumbW / 2 - cx;
      const dy = y + canvas.top + grid.thumbH / 2 - cy;
      const angle = Math.min(Math.hypot(dx, dy) / R, Math.PI / 2);
      gsap.set(el, {
        x: Math.round(x - bx),
        y: Math.round(y - by + R * (1 - Math.cos(angle)) * 0.35), // edges sink, like the world rolling away
        scale: 0.55 + 0.45 * Math.cos(angle),
        rotationY: (Math.min(Math.max(dx / R, -1), 1) * 180) / Math.PI / 2,
        rotationX: (Math.min(Math.max(-dy / R, -1), 1) * 180) / Math.PI / 2,
        transformPerspective: 900,
      });
    });
  }

  // Eases the canvas toward the target offset every frame
  function tick() {
    if (!canvas.ready) return;
    const dx = canvas.tx - canvas.ox;
    const dy = canvas.ty - canvas.oy;
    if (Math.abs(dx) < 0.1 && Math.abs(dy) < 0.1) return;
    canvas.ox += dx * 0.12;
    canvas.oy += dy * 0.12;
    render();
  }

  function onPointerDown(e) {
    if (!canvas.ready || e.button !== 0 || e.target.closest('nav')) return;
    if (frame && !frame.contains(e.target)) return;
    drag = { x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY, vx: 0, vy: 0, t: performance.now() };
    stateEl.classList.add('gallery-dragging');
  }
  function onPointerMove(e) {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    const dy = e.clientY - drag.y;
    Object.assign(drag, { x: e.clientX, y: e.clientY, vx: dx, vy: dy, t: performance.now() });
    canvas.tx += dx;
    canvas.ty += dy;
  }
  function onPointerUp(e) {
    if (!drag) return;
    const moved = Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0);
    const cell = e.target.closest('[data-index]');
    if (e.type === 'pointerup' && moved < 6 && cell) {
      drag = null;
      stateEl.classList.remove('gallery-dragging');
      onSelect(Number(cell.dataset.index));
      return;
    }
    // Flick momentum, only if the pointer was still moving when released
    if (performance.now() - drag.t < 60) {
      canvas.tx += drag.vx * 10;
      canvas.ty += drag.vy * 10;
    }
    drag = null;
    stateEl.classList.remove('gallery-dragging');
  }
  function onWheel(e) {
    if (!canvas.ready) return;
    e.preventDefault();
    canvas.tx -= e.deltaX;
    canvas.ty -= e.deltaY;
  }
  function onResize() {
    if (isActive()) measure();
  }

  const listeners = [
    ['pointerdown', onPointerDown],
    ['pointermove', onPointerMove],
    ['pointerup', onPointerUp],
    ['pointercancel', onPointerUp],
    ['resize', onResize],
  ];
  if (!frame) listeners.push(['wheel', onWheel, { passive: false }]);
  listeners.forEach(([type, fn, opts]) => window.addEventListener(type, fn, opts));
  gsap.ticker.add(tick);

  return {
    // Reset the pan and place the thumbs/clones (call once the Gallery class is on)
    enter() {
      canvas.ox = canvas.oy = 0;
      measure();
      // Once started, glide so the first photo settles in the center of the screen
      canvas.tx = canvas.w / 2 - grid.gap - grid.thumbW / 2;
      canvas.ty = canvas.h / 2 - canvas.top - grid.thumbH / 2;
      gsap.to(clones, { autoAlpha: 1, duration: 0.6, delay: canvas.ready ? 0 : 0.9, overwrite: true });
    },
    // Hand the real thumbs over from Flip and allow dragging
    start() {
      canvas.ready = true;
      stateEl.classList.add('gallery-canvas');
      render(); // apply the globe curve right away, not only after the first drag
    },
    leave() {
      canvas.ready = false;
      drag = null;
      stateEl.classList.remove('gallery-canvas', 'gallery-dragging');
      gsap.set(reals, { clearProps: 'transform' });
      gsap.to(clones, { autoAlpha: 0, duration: 0.3, overwrite: true }); // overwrite: cancels a pending fade-in
    },
    destroy() {
      listeners.forEach(([type, fn]) => window.removeEventListener(type, fn));
      gsap.ticker.remove(tick);
      stateEl.classList.remove('gallery-canvas', 'gallery-dragging');
    },
  };
}
