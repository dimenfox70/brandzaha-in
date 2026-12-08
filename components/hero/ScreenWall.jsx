'use client';
import { useEffect, useRef, useState } from 'react';
import { site } from '@/lib/site';

// Home hero for brandzaha.in: a full-screen ring of screens, each one a website we designed,
// turning slowly around a person who stands on a lit floor. One project at a time flies out of
// its screen on the wall to the front, holds for 2 seconds, and flies back into its place; then
// the next project does the same. Clicking any screen brings that project out.
// Pure CSS 3D for the wall, the Web Animations API for the flights (no WebGL).
const COLS = 20;          // full circle, 18° apart
const ROWS = 6;
const STEP = 360 / COLS;
const SPEED = 3.2;        // degrees per second
const OUT_MS = 950;
const HOLD_MS = 2000;
const BACK_MS = 850;
const GAP_MS = 350;
const sleep = (ms) => new Promise((r) => { setTimeout(r, ms); });
const norm = (a) => { let x = ((a % 360) + 360) % 360; if (x > 180) x -= 360; return x; };

export default function ScreenWall({ items = [], reviews = null, proofHref = '#client-words', titleId = 'brandzaha-global' }) {
  const n = items.length;
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const stage = useRef(null);
  const cyl = useRef(null);
  const cols = useRef([]);
  const feature = useRef(null);
  const featureImg = useRef(null);
  const angle = useRef(0);
  const playRef = useRef(true);
  const hold = useRef(false);
  const request = useRef(null); // a tile the visitor clicked

  useEffect(() => { playRef.current = playing; }, [playing]);

  // ---- the wall turns ----
  useEffect(() => {
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce) setPlaying(false);
    let raf = 0; let last = performance.now();
    const shown = new Array(COLS).fill(null);
    const frame = (now) => {
      const dt = Math.min(64, now - last); last = now;
      if (playRef.current && !reduce) angle.current = (angle.current + (SPEED * dt) / 1000) % 360;
      if (cyl.current) cyl.current.style.transform = `translateZ(var(--R)) rotateX(3deg) rotateY(${angle.current.toFixed(3)}deg)`;
      for (let c = 0; c < COLS; c++) {
        const e = norm(c * STEP + angle.current);
        const vis = Math.abs(e) < 80;
        if (shown[c] !== vis && cols.current[c]) { shown[c] = vis; cols.current[c].classList.toggle('is-off', !vis); }
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);

  // ---- one project at a time flies out of the wall, holds, and flies back ----
  useEffect(() => {
    if (!n) return undefined;
    let alive = true; let idx = 0;
    const el = feature.current;

    const pickTile = (k) => {
      let best = null; let bestScore = Infinity;
      stage.current?.querySelectorAll(`.sw__tile[data-k="${k}"]`).forEach((t) => {
        const c = Number(t.dataset.c); const r = Number(t.dataset.r);
        const e = Math.abs(norm(c * STEP + angle.current));
        if (e > 60 || r === 0 || r === ROWS - 1) return;
        const score = e + Math.abs(r - (ROWS - 1) / 2) * 6;
        if (score < bestScore) { bestScore = score; best = t; }
      });
      return best;
    };
    const delta = (tile) => {
      const t = tile.getBoundingClientRect(); const f = el.getBoundingClientRect();
      return `translate(${(t.left + t.width / 2 - (f.left + f.width / 2)).toFixed(1)}px, ${(t.top + t.height / 2 - (f.top + f.height / 2)).toFixed(1)}px) scale(${(t.width / f.width).toFixed(3)})`;
    };
    const wait = async (ms, stopOnRequest) => {
      const end = performance.now() + ms;
      while (alive && performance.now() < end) {
        if (stopOnRequest && request.current) return;
        await sleep(60);
      }
    };

    const run = async () => {
      await sleep(900);
      while (alive) {
        if ((!playRef.current || hold.current) && !request.current) { await sleep(150); continue; }
        let tile = request.current; request.current = null;
        let k = tile ? Number(tile.dataset.k) : idx % n;
        if (!tile) { tile = pickTile(k); idx += 1; }
        if (!tile) { await sleep(200); continue; }
        k = Number(tile.dataset.k);
        setActive(k);
        await sleep(30);
        try { await featureImg.current?.decode?.(); } catch { /* shown anyway */ }
        if (!alive) return;
        el.getAnimations().forEach((a) => a.cancel());
        const from = delta(tile);
        tile.classList.add('is-out');
        el.classList.add('is-shown');
        await el.animate([{ transform: from, opacity: 0.9 }, { transform: 'none', opacity: 1 }], { duration: OUT_MS, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'forwards' }).finished.catch(() => {});
        await wait(HOLD_MS, true);
        // stay out while the cursor is on the project (but not if another screen was clicked)
        while (alive && (hold.current || !playRef.current) && !request.current) await sleep(120);
        if (!alive) return;
        const back = delta(tile);
        await el.animate([{ transform: 'none', opacity: 1 }, { transform: back, opacity: 0.9 }], { duration: request.current ? 450 : BACK_MS, easing: 'cubic-bezier(.6,0,.4,1)', fill: 'forwards' }).finished.catch(() => {});
        tile.classList.remove('is-out');
        el.classList.remove('is-shown');
        el.getAnimations().forEach((a) => a.cancel());
        await wait(GAP_MS, true);
      }
    };
    run();
    return () => { alive = false; };
  }, [n]);

  if (!n) return null;
  const p = items[active];
  const wa = `https://wa.me/${site.contact.phoneRaw}?text=${encodeURIComponent('Hi BrandZaha! I found you on brandzaha.in and I’d like a quote.')}`;

  // spread the projects over the wall so the same site is never next to itself
  const firstOf = new Set();
  const grid = Array.from({ length: COLS }, (_, c) => Array.from({ length: ROWS }, (__, r) => {
    const k = (c * 5 + r * 3) % n;
    const first = !firstOf.has(k); firstOf.add(k);
    return { c, r, k, first };
  }));

  return (
    <section className="sw" aria-labelledby={titleId}>
      <div className="sw__stage" ref={stage} style={{ '--glow': p.accent || '#d8ff36' }}>
        <div className="sw__room">
          <div className="sw__cyl" ref={cyl}>
            {grid.map((col, c) => (
              <div key={c} className="sw__col" ref={(node) => { cols.current[c] = node; }} style={{ '--a': `${c * STEP}deg` }}>
                {col.map((t) => {
                  const it = items[t.k];
                  return (
                    <button key={t.r} type="button" className="sw__tile" data-k={t.k} data-c={t.c} data-r={t.r}
                      onClick={(e) => { request.current = e.currentTarget; }}
                      tabIndex={t.first ? 0 : -1} aria-hidden={t.first ? undefined : true} aria-label={t.first ? `Show ${it.title}` : undefined}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={it.sm || it.src} alt="" width={320} height={200} decoding="async" />
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        <div className="sw__shade" aria-hidden="true" />
        <div className="sw__floor" aria-hidden="true" />

        {/* the project out in front */}
        <a ref={feature} className="sw__feature" href={`https://brandzaha.com/work/${p.slug}`} aria-label={`${p.title}: open the case study on brandzaha.com`}
          onMouseEnter={() => { hold.current = true; }} onMouseLeave={() => { hold.current = false; }}
          onFocus={() => { hold.current = true; }} onBlur={() => { hold.current = false; }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img ref={featureImg} src={p.thumb || p.src} srcSet={p.image && p.thumb ? `${p.thumb} 800w, ${p.image} 1440w` : undefined}
            sizes="(max-width: 700px) 80vw, 40vw" alt={`${p.title} website by BrandZaha`} width={800} height={500} />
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

        <button type="button" className="sw__pause" onClick={() => setPlaying((v) => !v)} aria-label={playing ? 'Pause the moving wall' : 'Play the moving wall'}>
          {playing ? '❚❚' : '▶'}
        </button>
      </div>
    </section>
  );
}
