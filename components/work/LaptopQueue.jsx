import fs from 'node:fs';
import path from 'node:path';
import { uploadsDir } from '@/lib/content';

// "Work that speaks louder than decks": a queue of MacBooks that keeps running like a news
// ticker. Each screen slowly scrolls through the client's whole home page (full-page
// screenshots made by scripts/capture-fullpage.mjs, saved in uploads/fullpage/). Until a
// full page exists for a brand, its laptop shows the regular website screenshot.
function fullPages() {
  try {
    return JSON.parse(fs.readFileSync(path.join(uploadsDir(), 'fullpage', 'manifest.json'), 'utf8'));
  } catch {
    return {};
  }
}

function Laptop({ p, full, hidden }) {
  const shot = full ? { src: `/uploads/fullpage/${full.file}?v=${encodeURIComponent(full.at || 1)}`, w: full.w, h: full.h } : { src: p.image || p.thumb, w: 1440, h: 900 };
  // share of the image that scrolls past the 16:10 screen, and how long that takes
  const f = Math.max(0, 1 - (0.625 * shot.w) / shot.h);
  const dur = 6 + (shot.h / shot.w) * 2.6;
  return (
    <li className="lq__item" aria-hidden={hidden || undefined}>
      <a href={`https://brandzaha.com/work/${p.slug}`} className="mbp" tabIndex={hidden ? -1 : undefined} aria-label={`${p.title}: ${p.tag}. Open the case study`}>
        <span className="mbp__lid">
          <span className="mbp__screen">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className={`mbp__site${f > 0.02 ? ' is-long' : ''}`} src={shot.src} alt="" width={shot.w} height={shot.h} loading="lazy" decoding="async"
              style={{ '--f': f.toFixed(4), '--dur': `${dur.toFixed(1)}s` }} />
          </span>
        </span>
        <span className="mbp__base" />
        <span className="mbp__cap">
          <strong>{p.title}</strong>
          <span>{p.tag}</span>
          <em>View case ↗</em>
        </span>
      </a>
    </li>
  );
}

export default function LaptopQueue({ projects = [] }) {
  const full = fullPages();
  const list = projects.filter((p) => p.image || p.thumb);
  return (
    <div className="lq" style={{ '--count': list.length }}>
      <ul className="lq__track">
        {list.map((p) => <Laptop key={p.slug} p={p} full={full[p.slug]} />)}
        {/* second copy so the queue loops without a gap */}
        {list.map((p) => <Laptop key={`${p.slug}-2`} p={p} full={full[p.slug]} hidden />)}
      </ul>
    </div>
  );
}
