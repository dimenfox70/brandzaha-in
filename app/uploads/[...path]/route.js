import fs from 'node:fs';
import path from 'node:path';
import { Readable } from 'node:stream';
import { uploadsDir } from '@/lib/content';

// Files uploaded in /admin (images, and videos for What's New), stored next to the content data.
// Videos are streamed with Range support so phones can seek and start playing quickly.
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const TYPES = { webp: 'image/webp', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', mp4: 'video/mp4', webm: 'video/webm' };
const VIDEO = new Set(['mp4', 'webm']);

function streamVideo(req, file, type) {
  let size;
  try { size = fs.statSync(file).size; } catch { return new Response('Not found', { status: 404 }); }
  const base = { 'Content-Type': type, 'Accept-Ranges': 'bytes', 'Cache-Control': 'public, max-age=31536000, immutable', 'X-Content-Type-Options': 'nosniff' };
  const m = (req.headers.get('range') || '').match(/^bytes=(\d*)-(\d*)$/);
  if (m && (m[1] || m[2])) {
    let start = m[1] ? Number(m[1]) : Math.max(0, size - Number(m[2]));
    let end = m[1] && m[2] ? Number(m[2]) : size - 1;
    end = Math.min(end, size - 1);
    if (start > end || start >= size) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${size}` } });
    const body = Readable.toWeb(fs.createReadStream(file, { start, end }));
    return new Response(body, { status: 206, headers: { ...base, 'Content-Range': `bytes ${start}-${end}/${size}`, 'Content-Length': String(end - start + 1) } });
  }
  return new Response(Readable.toWeb(fs.createReadStream(file)), { headers: { ...base, 'Content-Length': String(size) } });
}

export function GET(req, { params }) {
  // One optional sub-folder (e.g. fullpage/vro.jpg). No segment may start with a dot, so ".." can never escape.
  const parts = params.path || [];
  const name = parts.join('/');
  const ext = name.split('.').pop()?.toLowerCase();
  const okPart = (s) => /^[A-Za-z0-9_-][A-Za-z0-9._-]*$/.test(s);
  if (!parts.length || parts.length > 2 || !parts.every(okPart) || !TYPES[ext]) return new Response('Not found', { status: 404 });
  const file = path.join(uploadsDir(), name);
  if (VIDEO.has(ext)) return streamVideo(req, file, TYPES[ext]);
  let data;
  try { data = fs.readFileSync(file); } catch { return new Response('Not found', { status: 404 }); }
  return new Response(data, {
    headers: {
      'Content-Type': TYPES[ext],
      'Cache-Control': 'public, max-age=31536000, immutable', // file names are unique per upload
      'X-Content-Type-Options': 'nosniff',
    },
  });
}
