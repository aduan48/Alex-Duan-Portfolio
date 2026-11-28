# Alex-Duan-Portfolio

Personal portfolio built with React + Vite.

## Running locally

```bash
npm install      # first time only
npm run dev      # local site with live reload
npm run build    # production build into dist/
```

## Adding photos to a gallery

Each gallery page reads its photos straight from a folder, so adding a photo is mostly just adding a file.

| Page | URL | Photo folder | Page file |
| --- | --- | --- | --- |
| Ephemeral | `/projects/ephemeral` | `src/ephemeral_portfolio/` | `src/pages/Ephemeral.jsx` |
| Colby Soccer | `/projects/colby` | `src/colby_portfolio/` | `src/pages/Colby.jsx` |
| Freelance | `/projects/freelance` | `src/freelance_work/` | `src/pages/Freelance.jsx` |

1. **Export the photo as `.webp`.** About 1800px wide is plenty. Thumbnails are cropped to an
   8.5 × 11 portrait from the top, so portrait designs with the key content near the top look best.
2. **Drop it into the project's folder** (the folder itself, not a subfolder).
   You do **not** need a thumbnail: the small 640px version is generated automatically when the
   site runs or builds (via `vite-imagetools`).
3. **Set its position:**
   - **Ephemeral / Colby:** photos are ordered by the number in the file name, so name the new one
     the next number, e.g. `slide-13.webp`.
   - **Freelance:** photos are shown in the order of the `order` list in `src/pages/Freelance.jsx`.
     Add the file name **without `.webp`** where you want it to appear, e.g. `'NewClient'`.
     A Freelance photo that isn't in the list won't show up.
4. **Check it** with `npm run dev`. The photo appears automatically in:
   - the page's **GALLERY** grid, **DETAILED** view and **INFO** view
   - the home page's **Graphic Design Peek**

To **remove** a photo, delete the file (for Freelance, also remove its name from `order`).

To change a page's **title, description or background**, edit its page file: `title`,
`paragraphs`, `theme` (`'theme-dark'` or `'theme-light'`) and `canvasColors`.

> The scrolling **carousel** on the home page is separate: its photos are picked by hand in
> `src/components/Carousel.jsx`.

## Adding a new gallery project

1. Make a folder for the photos, e.g. `src/new_project/`.
2. Copy `src/pages/Ephemeral.jsx` to `src/pages/NewProject.jsx`, point both `import.meta.glob`
   lines at the new folder, and change the title, text and component name.
3. Add a route in `src/App.jsx`, e.g. `<Route path="/projects/new-project" element={<NewProject />} />`.
4. To include it in the home page's Design Peek, add a matching line to the `projects` list in
   `src/components/DesignPeek.jsx`.

## Tuning the photo canvas

The GALLERY tab and the home page's Design Peek share one engine: `src/components/infiniteCanvas.js`.

| What | Where |
| --- | --- |
| Photo size and spacing on the gallery pages | `GALLERY_SIZE` (`thumbW`, `gap`) in `src/components/infiniteCanvas.js` |
| Globe curve (bigger number = flatter) | `GLOBE_RADIUS` in `src/components/infiniteCanvas.js` |
| Photo size and spacing in the home Design Peek | `gridSize(photos.length, { thumbW, gap })` in `src/components/DesignPeek.jsx` |
| Shared gallery page layout and tabs | `src/components/GalleryLayout.jsx` + `src/styles/Gallery.css` |
