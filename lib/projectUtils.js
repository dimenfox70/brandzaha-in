// Pure helpers for projects (safe to use in the browser; no project data here).
import { poster } from './poster';

// Background image for a project: the real website screenshot when there is one,
// otherwise a generated gradient poster.
export const projectArt = (p, seed = p.slug, size = 'lg') => {
  if (p.image) return size === 'sm' ? p.thumb || p.image : p.image;
  return poster(p.palette, seed);
};

export const siteHost = (url = '') => {
  try { return new URL(url).hostname.replace(/^www\./, ''); } catch { return url; }
};
