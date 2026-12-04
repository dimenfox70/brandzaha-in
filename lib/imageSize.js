// Width and height of a local image (WebP, PNG or JPEG), read from its header.
// Used to give <img> tags explicit dimensions (no layout shift). Cached per file.
import fs from 'node:fs';
import path from 'node:path';

const cache = new Map();

function parse(b) {
  if (b.toString('ascii', 0, 4) === 'RIFF' && b.toString('ascii', 8, 12) === 'WEBP') {
    const kind = b.toString('ascii', 12, 16);
    if (kind === 'VP8X') return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
    if (kind === 'VP8L') { const n = b.readUInt32LE(21); return [1 + (n & 0x3fff), 1 + ((n >> 14) & 0x3fff)]; }
    if (kind === 'VP8 ') return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
  }
  if (b[0] === 0x89 && b.toString('ascii', 1, 4) === 'PNG') return [b.readUInt32BE(16), b.readUInt32BE(20)];
  if (b[0] === 0xff && b[1] === 0xd8) {
    let i = 2;
    while (i < b.length - 9) {
      if (b[i] !== 0xff) { i++; continue; }
      const m = b[i + 1];
      if (m >= 0xc0 && m <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(m)) return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)];
      i += 2 + b.readUInt16BE(i + 2);
    }
  }
  return null;
}

// src is a site path like /brands/logos/vro.webp or /uploads/x.webp
export function imageSize(src, uploadsDir) {
  if (!src) return null;
  if (cache.has(src)) return cache.get(src);
  let size = null;
  try {
    const file = src.startsWith('/uploads/')
      ? path.join(uploadsDir, path.basename(src))
      : path.join(process.cwd(), 'public', src.replace(/^\/+/, ''));
    const fd = fs.openSync(file, 'r');
    const buf = Buffer.alloc(65536);
    const n = fs.readSync(fd, buf, 0, buf.length, 0);
    fs.closeSync(fd);
    size = parse(buf.subarray(0, n));
  } catch { /* missing file: no size */ }
  cache.set(src, size);
  return size;
}
