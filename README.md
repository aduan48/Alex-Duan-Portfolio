# Alex-Duan-Portfolio

Personal portfolio built with React + Vite, with Three.js for the hero ribbons and plain CSS 3D for
the cylinders and rings.

## Running locally

```bash
npm install      # first time only
npm run dev      # local site with live reload
npm run build    # production build into dist/
npm run lint     # check the code
```

## Pages

| Page | URL | File |
| --- | --- | --- |
| Home (ribbon hero) | `/` | `src/pages/Home.jsx`, `src/components/Hero.jsx` |
| About | `/about` | `src/pages/About.jsx` |
| Coding (cylinder of landing-page videos) | `/coding` | `src/pages/Coding.jsx` |
| Graphic Design (cylinder of every piece) | `/design` | `src/pages/Design.jsx` |
| Morrow, Colby Major Guide, The Studio at Colby, East Coast Dragons, Club Hockey website | `/coding/<name>` | `src/pages/Morrow.jsx`, `MajorGuide.jsx`, `StudioColby.jsx`, `Dragons.jsx`, `ClubHockey.jsx` |
| Ephemeral, Colby Soccer, Club Hockey gameday, Freelance | `/design/<name>` | `src/pages/Ephemeral.jsx`, `Colby.jsx`, `ClubHockeyDesign.jsx`, `Freelance.jsx` |

Routes live in `src/App.jsx`. Old `/projects/<name>` links redirect to the new addresses
(`OLD_PROJECT_URLS` in `src/App.jsx`). The navbar is `src/components/Navbar.jsx`.

## Project titles, blurbs and links

Every project's title, description and outside links (SITE, GITHUB, INSTAGRAM, BRAND PDF) live in
one file: **`src/projects.js`**. The hover captions on the Coding and Graphic Design cylinders read
from it. To add or change a link, edit that project's `links` list:

```js
links: [
  { label: "SITE", href: "https://example.com/" },
  { label: "INSTAGRAM", href: "https://www.instagram.com/handle/" },
],
```

The write-up on a design project's **Info** tab is the `paragraphs` list in its page file.

## Adding photos to a design project

Each design project reads its pieces straight from a folder, so adding one is mostly adding a file.

| Project | Photo folder | Order set by |
| --- | --- | --- |
| Ephemeral | `src/ephemeral_portfolio/` | the number in the file name (`slide-13.webp`) |
| Colby Soccer | `src/colby_portfolio/` | the number in the file name (`slide-13.webp`) |
| Club Hockey gameday | `src/club_hockey_designs/` | the `order` list in `src/pages/ClubHockeyDesign.jsx` |
| Freelance | `src/freelance_work/` | the `order` list in `src/pages/Freelance.jsx` |

1. **Export the piece as `.webp`**, portrait, about 3:4 (for example 1800 × 2400). Smaller copies
   are generated automatically when the site runs or builds (`vite-imagetools`).
2. **Drop it into the project's folder.**
3. **Set its position:** number the file name, or for Club Hockey and Freelance add the file name
   **without `.webp`** to the page's `order` list. A piece missing from an `order` list won't show.
4. **Check it** with `npm run dev`. It appears on the project's ring and on the Graphic Design cylinder.

To remove a piece, delete the file (and its name from `order`, if the project has one).

## Adding a new project

**Design project**

1. Make a folder for the pieces, e.g. `src/new_project/`.
2. Copy `src/pages/Ephemeral.jsx` to `src/pages/NewProject.jsx`, point the `import.meta.glob` lines at
   the new folder, and change the title, `paragraphs` and component name.
3. Add a route in `src/App.jsx`: `<Route path="/design/new-project" element={<NewProject />} />`.
4. Add the folder to `DESIGN_GALLERIES` in `src/components/galleryImages.js` (puts it on the cylinder).
5. Add an entry to `src/projects.js` with `type: 'design'` and `view: "/design/new-project"`.

**Website project**

1. Copy `src/pages/Morrow.jsx` to a new page and replace its `slides` (each is `{ id, content }`).
   It renders with `<SlideDeck slides liveUrl footerTitle />`.
2. Add a route in `src/App.jsx` under `/coding/<name>`.
3. Add its landing-page video to `SECTIONS` in `src/pages/Coding.jsx`.
4. Add an entry to `src/projects.js` with `view: "/coding/<name>"`.

## Tuning the motion

| What | Where |
| --- | --- |
| Design project ring: scroll per piece, glide, minimum ring size | `PX_PER_PIECE`, `EASE`, `SETTLE_MS`, `MIN_SLOTS` in `src/components/GalleryLayout.jsx` |
| Website slide ring: how hard a scroll must be, gap between slides | `WHEEL_TRIGGER`, `QUIET_MS`, `MIN_GAP_MS`, `EASE` in `src/components/SlideDeck.jsx` |
| Slide size on the ring | `size()` in `src/components/SlideDeck.jsx` |
| Coding / Graphic Design cylinder drift speed | `AUTO_SPEED` in `src/components/Cylinder.jsx` |
| Hero and About ribbons (colors, fan width) | `COLORS` and the `spread` prop in `src/components/Ribbons.jsx` |
| Custom cursor trail | `TRAIL` in `src/components/Cursor.jsx` |
| What the cursor ring grows over (links, buttons, project pieces) | `INTERACTIVE` in `src/components/Cursor.jsx` |
| Slide deck look (black theme, labels, blue light) | `src/styles/DeckTheme.css` |

## Archive

`archive/` holds pages, components and media the site no longer uses (the old Projects list, photo
wall, gallery tabs and more), kept for reference. Nothing there is built or linted;
`archive/README.md` lists what each file was.
