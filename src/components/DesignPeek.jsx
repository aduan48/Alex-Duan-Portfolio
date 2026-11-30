import { useEffect, useRef } from 'react';
import { gridSize, cellPosition, createInfiniteCanvas } from './infiniteCanvas';
import { toList } from './galleryImages';
import '../styles/DesignPeek.css';

// 640px copies of every gallery photo, made at build time (new photos in these folders show up automatically)
const projects = [
  toList(import.meta.glob('../ephemeral_portfolio/*.webp', { eager: true, import: 'default', query: { w: 640 } })),
  toList(import.meta.glob('../colby_portfolio/*.webp', { eager: true, import: 'default', query: { w: 640 } })),
  toList(import.meta.glob('../freelance_work/*.webp', { eager: true, import: 'default', query: { w: 640 } })),
];

// Take one photo from each project in turn, so neighbours come from different projects
const photos = Array.from({ length: Math.max(...projects.map((p) => p.length)) }, (_, i) =>
  projects.map((p) => p[i])
).flat().filter(Boolean);

// Home page "graphic design peek": a draggable, endless canvas of all gallery photos
function DesignPeek() {
  const frameRef = useRef(null);
  const gridRef = useRef(null);
  // Smaller than the gallery pages so rows above and below peek into view, inviting people to drag in every direction
  const grid = gridSize(photos.length, { thumbW: 150, gap: 70 });

  useEffect(() => {
    const canvas = createInfiniteCanvas(gridRef.current, grid, { frame: frameRef.current });
    canvas.enter();
    canvas.start();
    return () => canvas.destroy();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps -- grid is fixed per screen size

  return (
    <section className="design-peek">
      <div className="design-peek-glass design-peek-head">
        <h2>GRAPHIC DESIGN</h2>
        <p className="design-peek-hint">Drag to explore</p>
      </div>

      <div className="design-peek-frame" ref={frameRef}>
        <div className="design-peek-grid" ref={gridRef} style={{ '--thumb-w': `${grid.thumbW}px`, '--thumb-h': `${grid.thumbH}px` }}>
          {Array.from({ length: grid.cols * grid.rows }, (_, i) => {
            const { x, y } = cellPosition(i, grid);
            return (
              <div className="img-clone" key={i} style={{ '--x': `${x}px`, '--y': `${y}px` }}>
                <img src={photos[i % photos.length]} alt="" decoding="async" loading="lazy" draggable={false} />
              </div>
            );
          })}
        </div>
      </div>
      <div className="design-peek-glass design-peek-foot" aria-hidden="true" />
    </section>
  );
}

export default DesignPeek;
