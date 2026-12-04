import fs from 'node:fs';
import path from 'node:path';
import { uploadsDir } from '@/lib/content';

// Full-page screenshots of client websites (desktop + phone), made on the server by
// brandzaha.com's scripts/capture-fullpage.mjs and listed in uploads/fullpage/manifest.json.
export function fullPages() {
  try {
    return JSON.parse(fs.readFileSync(path.join(uploadsDir(), 'fullpage', 'manifest.json'), 'utf8'));
  } catch {
    return {};
  }
}

export const fullSrc = (f) => `/uploads/fullpage/${f.file}?v=${encodeURIComponent(f.at || 1)}`;
