// Pure helpers for the service shop (safe to use in the browser; no catalogue data here).

// Clamp a count to its limits and step, falling back to its start value.
export function clampCount(def, value) {
  const n = Number.isFinite(Number(value)) ? Math.round(Number(value)) : def.start;
  const step = def.step || 1;
  const snapped = def.min + Math.round((n - def.min) / step) * step;
  return Math.min(def.max, Math.max(def.min, snapped));
}

export const unitText = (def, n) => `${n} ${n === 1 ? def.unit[0] : def.unit[1]}`;

// "Social media posts — 12 posts" / "Logo design"
export function cartLine(item, counts = {}) {
  if (!item.counts?.length) return item.title;
  const parts = item.counts.map((c) => unitText(c, clampCount(c, counts[c.key]))).filter((t) => !t.startsWith('0 '));
  return `${item.title} — ${parts.join(', ')}`;
}
