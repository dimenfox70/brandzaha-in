// Editable site content: the service shop and the projects, managed in /admin.
//
// Stored as JSON files on the server, outside the code, so deploys never touch them:
//   production  /var/www/brandzaha-site/shared/content/  (found from the release folder)
//   elsewhere   ./.content/  (or CONTENT_DIR)
// Until something is saved in /admin, the starting data in lib/shop.js and
// lib/projects.js is used. Every save keeps the previous version in backups/.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { shopCategories as seedCategories, shopItems as seedItems } from './shop';
import { projects as seedProjects } from './projects';
import { founder as seedFounder } from './founder';
import { seedNews, NEWS_TYPES, videoInfo } from './news';
import { clampCount } from './shopUtils';
import { iconNames } from '@/components/Icon';
import { imageSize } from './imageSize';

const KEEP_BACKUPS = 40;

export function contentDir() {
  if (process.env.CONTENT_DIR) return process.env.CONTENT_DIR;
  let real = process.cwd();
  try { real = fs.realpathSync(real); } catch { /* keep cwd */ }
  // Deployed releases live in <base>/releases/<sha>; shared data sits in <base>/shared.
  if (path.basename(path.dirname(real)) === 'releases') return path.join(path.dirname(path.dirname(real)), 'shared', 'content');
  return path.join(real, '.content');
}

const file = (name) => path.join(contentDir(), `${name}.json`);
export const uploadsDir = () => path.join(contentDir(), 'uploads');

// ---- reading (cached until the file changes) ----
const cache = new Map();
function readDoc(name, seed) {
  const f = file(name);
  let stat;
  try { stat = fs.statSync(f); } catch { return { data: seed(), version: 'seed' }; }
  const hit = cache.get(name);
  if (hit && hit.mtime === stat.mtimeMs) return hit.doc;
  try {
    const doc = { data: JSON.parse(fs.readFileSync(f, 'utf8')), version: String(stat.mtimeMs) };
    cache.set(name, { mtime: stat.mtimeMs, doc });
    return doc;
  } catch (err) {
    console.error(`[content] ${name}.json is unreadable, using the starting data:`, err.message);
    return { data: seed(), version: 'seed' };
  }
}

const clone = (x) => JSON.parse(JSON.stringify(x));
const shopSeed = () => ({ categories: clone(seedCategories), items: clone(seedItems) });
const projectsSeed = () => ({ projects: clone(seedProjects) });

// The founder's editable part (photo + about text). Everything else stays in lib/founder.js.
const founderSeed = () => ({
  photo: '',
  intro: clone(seedFounder.intro),
  quote: seedFounder.quote,
  bio: clone(seedFounder.bio),
  linkedin: '',
  instagram: '',
});
// Extra Google reviews typed in /admin → Reviews (Google's API only returns 5).
const reviewsSeed = () => ({ reviews: [] });
// What's New posts, written in /admin → News.
const newsSeed = () => ({ posts: clone(seedNews) });
const SEEDS = { shop: shopSeed, projects: projectsSeed, founder: founderSeed, 'google-reviews': reviewsSeed, news: newsSeed };

export function getShopDoc() { return readDoc('shop', shopSeed); }
export function getProjectsDoc() { return readDoc('projects', projectsSeed); }
export function getFounderDoc() { return readDoc('founder', founderSeed); }
export function getReviewsDoc() { return readDoc('google-reviews', reviewsSeed); }
export function getNewsDoc() { return readDoc('news', newsSeed); }
// Published posts, newest first.
export function getNews() {
  return (getNewsDoc().data.posts || []).filter((p) => p.published !== false).sort((a, b) => String(b.date).localeCompare(String(a.date)));
}

// Founder for the site: fixed facts from lib/founder.js + what was saved in /admin.
// Photo: the one uploaded in /admin, else public/founder.webp (.jpg/.png) if present.
export function getFounder() {
  const d = { ...founderSeed(), ...getFounderDoc().data };
  let photo = d.photo || '';
  if (!photo) {
    for (const ext of ['.webp', '.jpg', '.jpeg', '.png']) {
      if (fs.existsSync(path.join(process.cwd(), 'public', `founder${ext}`))) { photo = `/founder${ext}`; break; }
    }
  }
  const profiles = [d.linkedin, d.instagram].filter(Boolean);
  return {
    ...seedFounder,
    photo,
    intro: d.intro?.length ? d.intro : seedFounder.intro,
    quote: d.quote || '',
    bio: d.bio?.length ? d.bio : seedFounder.bio,
    linkedin: d.linkedin || '',
    instagram: d.instagram || '',
    profiles: [...new Set([...seedFounder.profiles, ...profiles])],
  };
}

// Public catalogue: hidden services and empty categories left out.
export function getShop() {
  const { categories, items } = getShopDoc().data;
  const visible = items.filter((i) => !i.hidden);
  const cats = categories.filter((c) => visible.some((i) => i.cat === c.id));
  return { categories: cats, items: visible, byId: Object.fromEntries(visible.map((i) => [i.id, i])) };
}

export function getProjects() {
  // logoSize: the logo's real width × height, so pages can give the <img> explicit dimensions.
  return getProjectsDoc().data.projects.filter((p) => !p.hidden)
    .map((p) => (p.logo ? { ...p, logoSize: imageSize(p.logo, uploadsDir()) } : p));
}
export const getProject = (slug) => getProjects().find((p) => p.slug === slug);
export function getNext(slug) {
  const list = getProjects();
  const i = list.findIndex((p) => p.slug === slug);
  return list[(i + 1) % list.length];
}

// ---- writing ----
export class ContentError extends Error {}
const fail = (msg) => { throw new ContentError(msg); };

function writeDoc(name, data, baseVersion) {
  const current = readDoc(name, SEEDS[name]);
  if (baseVersion && baseVersion !== current.version) fail('Someone else saved changes in the meantime. Reload the page and try again.');
  const dir = contentDir();
  fs.mkdirSync(path.join(dir, 'backups'), { recursive: true });
  const f = file(name);
  const stamp = new Date().toISOString().replace(/[:.]/g, '-');
  if (!fs.existsSync(f)) {
    // First save ever: keep the original content too, so it can always be restored.
    fs.writeFileSync(path.join(dir, 'backups', `${name}-${stamp}.json`), `${JSON.stringify(current.data, null, 2)}\n`);
  } else {
    fs.copyFileSync(f, path.join(dir, 'backups', `${name}-${stamp}.json`));
    const old = fs.readdirSync(path.join(dir, 'backups')).filter((b) => b.startsWith(`${name}-`)).sort();
    old.slice(0, Math.max(0, old.length - KEEP_BACKUPS)).forEach((b) => fs.rmSync(path.join(dir, 'backups', b), { force: true }));
  }
  const tmp = `${f}.${crypto.randomBytes(4).toString('hex')}.tmp`;
  fs.writeFileSync(tmp, `${JSON.stringify(data, null, 2)}\n`);
  fs.renameSync(tmp, f);
  cache.delete(name);
  return readDoc(name, () => data);
}

export function listBackups(name) {
  const dir = path.join(contentDir(), 'backups');
  try {
    return fs.readdirSync(dir).filter((b) => b.startsWith(`${name}-`) && b.endsWith('.json')).sort().reverse()
      .map((b) => ({ file: b, at: b.slice(name.length + 1, -5).replace(/T(\d\d)-(\d\d)-(\d\d)-\d+Z$/, 'T$1:$2:$3Z') }));
  } catch { return []; }
}

export function restoreBackup(name, backupFile) {
  if (!/^[a-z]+(?:-[a-z]+)*-[0-9TZ-]+\.json$/.test(backupFile) || !backupFile.startsWith(`${name}-`)) fail('Unknown backup.');
  const raw = JSON.parse(fs.readFileSync(path.join(contentDir(), 'backups', backupFile), 'utf8'));
  if (name === 'founder') return saveFounder(raw);
  if (name === 'google-reviews') return saveReviews(raw);
  if (name === 'news') return saveNews(raw);
  return name === 'shop' ? saveShop(raw) : saveProjects(raw);
}

// ---- validation ----
const str = (v, max, label, required = false) => {
  const s = typeof v === 'string' ? v.trim() : v == null ? '' : String(v).trim();
  if (required && !s) fail(`${label} is required.`);
  if (s.length > max) fail(`${label} is too long (max ${max} characters).`);
  return s;
};
const slugOk = (s) => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(s);
const strList = (v, maxItems, maxLen, label) => (Array.isArray(v) ? v : [])
  .map((x) => str(x, maxLen, label)).filter(Boolean).slice(0, maxItems);
const icon = (v) => (iconNames.includes(v) ? v : 'spark');
const int = (v, label) => {
  const n = Number(v);
  if (!Number.isFinite(n) || Math.round(n) !== n || n < 0 || n > 100000) fail(`${label} must be a whole number.`);
  return n;
};
const imagePath = (v, label) => {
  const s = str(v, 300, label);
  if (s && !/^\/(brands|uploads)\/[A-Za-z0-9._\/-]+\.(webp|png|jpe?g)$/.test(s)) fail(`${label} must be an uploaded image.`);
  return s;
};
const httpUrl = (v, label) => {
  const s = str(v, 300, label);
  if (s && !/^https?:\/\/[^\s]+$/i.test(s)) fail(`${label} must start with https://`);
  return s;
};
const hex = (v, fallback) => (/^#[0-9a-fA-F]{6}$/.test(v || '') ? v : fallback);

export function saveShop(input, baseVersion) {
  const categories = (Array.isArray(input?.categories) ? input.categories : []).map((c, i) => {
    const id = str(c?.id, 40, `Category ${i + 1} id`, true).toLowerCase();
    if (!slugOk(id)) fail(`Category id "${id}" may only use a–z, 0–9 and dashes.`);
    return { id, label: str(c?.label, 40, 'Category name', true), icon: icon(c?.icon) };
  });
  if (!categories.length) fail('Keep at least one category.');
  if (new Set(categories.map((c) => c.id)).size !== categories.length) fail('Two categories have the same id.');

  const items = (Array.isArray(input?.items) ? input.items : []).map((it) => {
    const title = str(it?.title, 80, 'Service name', true);
    const id = str(it?.id, 60, `Id of "${title}"`, true).toLowerCase();
    if (!slugOk(id)) fail(`Id "${id}" may only use a–z, 0–9 and dashes.`);
    if (!categories.some((c) => c.id === it?.cat)) fail(`"${title}" needs a category.`);
    const counts = (Array.isArray(it?.counts) ? it.counts : []).slice(0, 4).map((c) => {
      const label = str(c?.label, 30, `Quantity name in "${title}"`, true);
      const key = (str(c?.key, 30, 'Quantity key') || label).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'qty';
      const singular = str(c?.unit?.[0], 30, `Unit (one) in "${title}"`, true);
      const plural = str(c?.unit?.[1], 30, `Unit (many) in "${title}"`, true);
      const min = int(c?.min, `Minimum in "${title}"`);
      const max = int(c?.max, `Maximum in "${title}"`);
      const step = Math.max(1, int(c?.step ?? 1, `Step in "${title}"`));
      if (max < min) fail(`In "${title}", the maximum is below the minimum.`);
      const def = { key, label, unit: [singular, plural], min, max, step, start: 0 };
      def.start = clampCount(def, int(c?.start, `Starting amount in "${title}"`));
      return { key: def.key, label, unit: def.unit, start: def.start, min, max, step };
    });
    if (new Set(counts.map((c) => c.key)).size !== counts.length) fail(`"${title}" has two quantities with the same name.`);
    const points = strList(it?.points, 8, 90, `A point in "${title}"`);
    if (!points.length) fail(`Add at least one "what you get" point to "${title}".`);
    return {
      id, cat: it.cat, icon: icon(it?.icon), title,
      tagline: str(it?.tagline, 120, `Short line of "${title}"`),
      points,
      ...(counts.length ? { counts } : {}),
      ...(it?.popular ? { popular: true } : {}),
      ...(it?.hidden ? { hidden: true } : {}),
    };
  });
  if (new Set(items.map((i) => i.id)).size !== items.length) fail('Two services have the same id.');
  return writeDoc('shop', { categories, items }, baseVersion);
}

export function saveProjects(input, baseVersion) {
  const projects = (Array.isArray(input?.projects) ? input.projects : []).map((p) => {
    // (logoSize is computed when reading and never stored)
    const title = str(p?.title, 80, 'Project name', true);
    const slug = str(p?.slug, 60, `Page address of "${title}"`, true).toLowerCase();
    if (!slugOk(slug)) fail(`Page address "${slug}" may only use a–z, 0–9 and dashes.`);
    const results = (Array.isArray(p?.results) ? p.results : []).slice(0, 6)
      .map((r) => ({ metric: str(r?.metric, 20, 'Result number'), label: str(r?.label, 60, 'Result label') }))
      .filter((r) => r.metric && r.label);
    const t = p?.testimonial || {};
    const testimonial = str(t.quote, 400, 'Testimonial') ? { quote: str(t.quote, 400, 'Testimonial'), name: str(t.name, 60, 'Testimonial name'), role: str(t.role, 80, 'Testimonial role') } : null;
    const ig = p?.instagram || {};
    const handle = str(ig.handle, 40, 'Instagram handle').replace(/^@/, '');
    const posts = strList(ig.posts, 5, 300, 'Instagram link');
    posts.forEach((u) => { if (!/^https:\/\/(www\.)?instagram\.com\/(p|reel|reels)\/[A-Za-z0-9_-]+\/?(\?[^\s"'<>]*)?$/.test(u)) fail(`"${u}" is not an Instagram post or reel link.`); });
    const year = p?.year ? int(p.year, `Year of "${title}"`) : null;
    const palette = Array.isArray(p?.palette) && p.palette.length === 3 ? p.palette.map((c, i) => hex(c, ['#0a0a0a', '#1b1b20', '#d8ff36'][i])) : ['#0a0a0a', '#1b1b20', '#d8ff36'];
    const out = {
      slug, title,
      tag: str(p?.tag, 60, `Tag of "${title}"`),
      category: strList(p?.category, 6, 40, 'Category'),
      client: str(p?.client, 80, 'Client') || title,
      industry: str(p?.industry, 80, 'Industry'),
      ...(str(p?.platform, 40, 'Platform') ? { platform: str(p.platform, 40, 'Platform') } : {}),
      ...(year ? { year } : {}),
      summary: str(p?.summary, 300, `Summary of "${title}"`, true),
      challenge: str(p?.challenge, 2000, 'Challenge'),
      solution: str(p?.solution, 2000, 'What we did'),
      services: strList(p?.services, 10, 40, 'Service'),
      ...(results.length ? { results } : {}),
      ...(testimonial ? { testimonial } : {}),
      palette,
      accent: hex(p?.accent, palette[2]),
      ...(imagePath(p?.image, 'Screenshot') ? { image: imagePath(p.image, 'Screenshot') } : {}),
      ...(imagePath(p?.thumb, 'Thumbnail') ? { thumb: imagePath(p.thumb, 'Thumbnail') } : {}),
      ...(imagePath(p?.logo, 'Logo') ? { logo: imagePath(p.logo, 'Logo') } : {}),
      ...(p?.logoBg === 'dark' ? { logoBg: 'dark' } : {}),
      ...(httpUrl(p?.liveUrl, 'Website link') ? { liveUrl: httpUrl(p.liveUrl, 'Website link') } : {}),
      ...(handle ? { instagram: { handle, posts } } : {}),
      ...(p?.featured ? { featured: true } : {}),
      ...(p?.hidden ? { hidden: true } : {}),
    };
    return out;
  });
  if (new Set(projects.map((p) => p.slug)).size !== projects.length) fail('Two projects have the same page address.');
  return writeDoc('projects', { projects }, baseVersion);
}

export function saveFounder(input, baseVersion) {
  const paras = (v, max, label) => strList(v, 8, 900, label).slice(0, max);
  const bio = paras(input?.bio, 8, 'A paragraph of the full story');
  if (!bio.length) fail('Add at least one paragraph to the full story.');
  const intro = paras(input?.intro, 3, 'A paragraph of the short intro');
  if (!intro.length) fail('Add a short intro (shown on the home and about pages).');
  const linkedin = httpUrl(input?.linkedin, 'LinkedIn link');
  if (linkedin && !/^https:\/\/([a-z]+\.)?linkedin\.com\//i.test(linkedin)) fail('The LinkedIn link must be a linkedin.com address.');
  const instagram = httpUrl(input?.instagram, 'Instagram link');
  if (instagram && !/^https:\/\/(www\.)?instagram\.com\//i.test(instagram)) fail('The Instagram link must be an instagram.com address.');
  return writeDoc('founder', {
    photo: imagePath(input?.photo, 'Photo'),
    intro,
    quote: str(input?.quote, 220, 'Quote'),
    bio,
    linkedin,
    instagram,
  }, baseVersion);
}

export function saveReviews(input, baseVersion) {
  const list = Array.isArray(input?.reviews) ? input.reviews : [];
  if (list.length > 60) fail('Keep it to 60 reviews or fewer.');
  const reviews = list.map((r, i) => {
    const n = `Review ${i + 1}`;
    const rating = Number(r?.rating);
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) fail(`${n}: stars must be 1 to 5.`);
    return {
      author: str(r?.author, 80, `${n}: name`, true),
      rating,
      text: str(r?.text, 2000, `${n}: review text`, true),
      when: str(r?.when, 40, `${n}: when`),
      photo: httpUrl(r?.photo, `${n}: photo link`),
      authorUrl: httpUrl(r?.authorUrl, `${n}: profile link`),
    };
  });
  // Keep any other fields already in the file (name, rating, count, …).
  const current = readDoc('google-reviews', reviewsSeed).data;
  const feedback = Array.isArray(input?.feedback) ? cleanFeedback(input.feedback) : current.feedback || [];
  return writeDoc('google-reviews', { ...current, reviews, feedback }, baseVersion);
}

// Client feedback for the home page chat wall: real words a client said (on a call, WhatsApp, email…).
export const FEEDBACK_SOURCES = ['call', 'whatsapp', 'email', 'google', 'meeting'];
function cleanFeedback(list) {
  if (list.length > 30) fail('Keep it to 30 feedback messages or fewer.');
  return list.map((f, i) => {
    const n = `Feedback ${i + 1}`;
    const source = FEEDBACK_SOURCES.includes(f?.source) ? f.source : 'call';
    return {
      name: str(f?.name, 60, `${n}: client name`, true),
      business: str(f?.business, 80, `${n}: business`),
      text: str(f?.text, 600, `${n}: what they said`, true),
      reply: str(f?.reply, 300, `${n}: your reply`),
      source,
      when: str(f?.when, 40, `${n}: when`),
    };
  });
}

export function saveNews(input, baseVersion) {
  const list = Array.isArray(input?.posts) ? input.posts : [];
  if (list.length > 500) fail('Too many posts.');
  const slugs = new Set();
  const types = NEWS_TYPES.map((t) => t.id);
  const posts = list.map((p, i) => {
    const n = `Post ${i + 1}`;
    const title = str(p?.title, 160, `${n}: title`, true);
    const slug = str(p?.slug, 80, `${n}: link name`, true);
    if (!slugOk(slug)) fail(`${title}: the link name may only use lowercase letters, numbers and dashes.`);
    if (slugs.has(slug)) fail(`Two posts use the link name “${slug}”.`);
    slugs.add(slug);
    const date = str(p?.date, 10, `${title}: date`, true);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(date))) fail(`${title}: the date must look like 2026-11-27.`);
    const videoUrl = str(p?.videoUrl, 300, `${title}: video link`);
    if (videoUrl && !videoInfo(videoUrl)) fail(`${title}: use a YouTube, Instagram reel or Google Drive link, or upload an MP4.`);
    return {
      slug,
      title,
      type: types.includes(p?.type) ? p.type : 'idea',
      date,
      summary: str(p?.summary, 400, `${title}: summary`, true),
      body: str(p?.body, 20000, `${title}: text`),
      cover: imagePath(p?.cover, `${title}: cover image`),
      videoUrl,
      videoOrientation: p?.videoOrientation === 'portrait' ? 'portrait' : 'landscape',
      sourceName: str(p?.sourceName, 80, `${title}: source name`),
      sourceUrl: httpUrl(p?.sourceUrl, `${title}: source link`),
      published: p?.published !== false,
    };
  });
  return writeDoc('news', { posts }, baseVersion);
}
