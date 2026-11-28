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
