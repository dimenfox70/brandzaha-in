'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { site } from '@/lib/site';

// Home hero for brandzaha.in: a curved wall of screens, each one a website we designed, with a
// person standing on a lit floor looking at it. One project at a time comes forward on a glowing
// screen, with its name and links at the bottom left; the wall moves on by itself every few
// seconds, and clicking any screen brings that project forward. Pure CSS 3D (no WebGL).
const COLS = 15;
const ROWS = 7;
const EVERY_MS = 4500;

export default function ScreenWall({ items = [], reviews = null, proofHref = '#client-words', titleId = 'brandzaha-global' }) {
  const n = items.length;
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const hold = useRef(false);
  const stage = useRef(null);

  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) setPlaying(false);
  }, []);

  // move on by itself (paused while the cursor or keyboard focus is on the wall, or when paused)
  useEffect(() => {
    if (!playing || n < 2) return undefined;
    const t = setInterval(() => { if (!hold.current && document.visibilityState === 'visible') setActive((a) => (a + 1) % n); }, EVERY_MS);
    return () => clearInterval(t);
  }, [playing, n, active]);

  // the wall leans a little toward the cursor
  useEffect(() => {
    const el = stage.current;
    if (!el || !window.matchMedia?.('(pointer: fine)').matches || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;
    let raf = 0; let tx = 0; let cx = 0;
    const move = (e) => { const r = el.getBoundingClientRect(); tx = ((e.clientX - r.left) / r.width - 0.5) * 2; };
    const tick = () => { cx += (tx - cx) * 0.06; el.style.setProperty('--look', `${(cx * -5).toFixed(2)}deg`); raf = requestAnimationFrame(tick); };
    el.addEventListener('pointermove', move);
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); el.removeEventListener('pointermove', move); };
  }, []);

  const pick = useCallback((i) => { setActive(i); }, []);
  if (!n) return null;
  const p = items[active];
  const wa = `https://wa.me/${site.contact.phoneRaw}?text=${encodeURIComponent('Hi BrandZaha! I found you on brandzaha.in and I’d like a quote.')}`;

  // spread the projects over the wall so the same site is never next to itself
  const tiles = [];
  for (let c = 0; c < COLS; c++) {
    for (let r = 0; r < ROWS; r++) tiles.push({ c, r, k: (c * 3 + r * 5) % n });
  }

  return (
    <section className="sw" aria-labelledby={titleId}>
      <div className="sw__stage" ref={stage} style={{ '--glow': p.accent || '#d8ff36' }}
        onMouseEnter={() => { hold.current = true; }} onMouseLeave={() => { hold.current = false; }}
        onFocus={() => { hold.current = true; }} onBlur={() => { hold.current = false; }}>

        <div className="sw__room">
          <div className="sw__cyl">
            {Array.from({ length: COLS }, (_, c) => (
              <div key={c} className="sw__col" style={{ '--c': c - (COLS - 1) / 2 }}>
                {tiles.filter((t) => t.c === c).map((t) => {
                  const it = items[t.k];
                  const first = tiles.findIndex((x) => x.k === t.k) === t.c * ROWS + t.r;
                  return (
                    <button key={t.r} type="button" className={`sw__tile${t.k === active ? ' is-on' : ''}`}
                      onClick={() => pick(t.k)} tabIndex={first ? 0 : -1} aria-hidden={first ? undefined : true}
                      aria-label={first ? `Show ${it.title}` : undefined}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={it.sm || it.src} alt="" width={320} height={200} decoding="async" loading={c > 2 && c < COLS - 3 ? 'eager' : 'lazy'} />
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        <div className="sw__shade" aria-hidden="true" />
        <div className="sw__floor" aria-hidden="true" />

        {/* the project in front */}
        <a key={p.slug} className="sw__feature" href={`https://brandzaha.com/work/${p.slug}`} aria-label={`${p.title}: open the case study on brandzaha.com`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.thumb || p.src} srcSet={p.image && p.thumb ? `${p.thumb} 800w, ${p.image} 1440w` : undefined} sizes="(max-width: 700px) 80vw, 40vw"
            alt={`${p.title} website by BrandZaha`} width={800} height={500} fetchPriority={active === 0 ? 'high' : undefined} />
          <span className="sw__step">Step inside</span>
        </a>

        {/* a person on the floor, looking at the wall */}
        <svg className="sw__person" viewBox="0 0 80 200" aria-hidden="true">
          <ellipse cx="40" cy="194" rx="34" ry="5" fill="rgba(0,0,0,.55)" />
          <circle cx="40" cy="20" r="12.5" fill="#050506" />
          <path d="M33 31 h14 l2 6 c10 3 16 9 17 20 l4 58 c0 5 -3 7 -7 7 l-2 -1 l-1 50 h-11 l-3 -48 h-4 l-3 48 h-11 l-1 -50 l-2 1 c-4 0 -7 -2 -7 -7 l4 -58 c1 -11 7 -17 17 -20 z" fill="#050506" />
        </svg>

        <div className="sw__top">
          <p className="sw__eyebrow"><span className="sw__dot" /> India → UAE · USA · Worldwide</p>
          <h1 className="sw__title" id={titleId}>Shopify stores, websites and AI for UAE &amp; US brands.</h1>
          {reviews?.rating ? (
            <a className="sw__proof" href={proofHref} aria-label={`Rated ${reviews.rating.toFixed(1)} out of 5 on Google${reviews.count ? ` from ${reviews.count} reviews` : ''}. Read the reviews.`}>
              <span aria-hidden="true">★★★★★</span> <strong>{reviews.rating.toFixed(1)}</strong>{reviews.count ? <span> · {reviews.count} Google reviews</span> : null}
            </a>
          ) : null}
          <div className="sw__ctas">
            <a href="#book-cta" className="btn"><span className="btn__label">Book a free call</span> <span className="btn__arrow" aria-hidden="true">↗</span></a>
            <a href={wa} className="btn btn--ghost sw__ghost" target="_blank" rel="noopener noreferrer"><span className="btn__label">WhatsApp us</span></a>
            <button type="button" className="sw__pause" onClick={() => setPlaying((v) => !v)} aria-label={playing ? 'Pause the slideshow' : 'Play the slideshow'}>
            {playing ? '❚❚' : '▶'}
            </button>
          </div>
        </div>

        <div className="sw__cap" aria-live="polite">
          <p className="sw__count">{String(active + 1).padStart(2, '0')} <span>/ {String(n).padStart(2, '0')}</span></p>
          <p className="sw__name" key={`n-${p.slug}`}>{p.title}</p>
          <p className="sw__desc">{p.tag ? `${p.tag}. ` : ''}{p.summary}</p>
          <p className="sw__links">
            <a href={`https://brandzaha.com/work/${p.slug}`}>Step inside →</a>
            {p.liveUrl ? <a href={p.liveUrl} target="_blank" rel="noopener noreferrer">Visit the live site ↗</a> : null}
          </p>
        </div>

      </div>
    </section>
  );
}
