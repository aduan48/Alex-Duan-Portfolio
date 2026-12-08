// Turns an import.meta.glob result into a list of URLs: in `order` (file names
// without extension) if given, otherwise sorted naturally (slide-2 before slide-10).
export function toList(modules, order) {
  const byName = {};
  Object.entries(modules).forEach(([path, url]) => {
    byName[path.split('/').pop().replace(/\.\w+$/, '')] = url;
  });
  const names = order || Object.keys(byName).sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
  return names.map((name) => byName[name]);
}

// 640px copies of every graphic design photo, grouped by project (path = the project's route).
// Shared by the DesignPeek grid and the Graphic Design page's Cylinder.
export const DESIGN_GALLERIES = [
  { path: '/design/ephemeral', photos: toList(import.meta.glob('../ephemeral_portfolio/*.webp', { eager: true, import: 'default', query: { w: 640 } })) },
  { path: '/design/colby', photos: toList(import.meta.glob('../colby_portfolio/*.webp', { eager: true, import: 'default', query: { w: 640 } })) },
  { path: '/design/club-hockey', photos: toList(import.meta.glob('../club_hockey_designs/*.webp', { eager: true, import: 'default', query: { w: 640 } })) },
  { path: '/design/freelance', photos: toList(import.meta.glob('../freelance_work/*.webp', { eager: true, import: 'default', query: { w: 640 } })) },
];
