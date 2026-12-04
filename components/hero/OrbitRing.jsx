'use client';
import { useEffect, useRef, useState } from 'react';

// The turning ring of client sites. On load: the cards are dealt one by one onto an empty
// screen (close up), the camera pulls back, the text fades in, and the ring eases into a
// slow, endless turn. Both are CSS
// animations (they run before any JavaScript); this adds a gentle tilt that follows the mouse, a lift-and-fade as you scroll
// away, and a "loading the work" counter that counts the screenshots in. Nothing here blocks
// the page: the headline and buttons are readable from the first paint.
export default function OrbitRing({ cards = [], total = 0 }) {
  const wrap = useRef(null);
  const [loaded, setLoaded] = useState(0);
  const [done, setDone] = useState(false);
  const pct = cards.length ? Math.min(100, Math.round((loaded / cards.length) * 100)) : 100;

  useEffect(() => {
    const t = setTimeout(() => setDone(true), pct >= 100 ? 700 : 4000);
    return () => clearTimeout(t);
  }, [pct]);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    // Screenshots that finished before hydration never fire onLoad: count them now.
    setLoaded([...el.querySelectorAll('.orbit__card img')].filter((i) => i.complete).length);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const fine = window.matchMedia('(pointer: fine)').matches;
    let raf = 0;
    let mx = 0, my = 0, cx = 0, cy = 0;
    const onMove = (e) => {
      mx = (e.clientX / window.innerWidth - 0.5) * 2;
      my = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const tick = () => {
      cx += (mx - cx) * 0.05;
      cy += (my - cy) * 0.05;
      const s = Math.min(1, Math.max(0, window.scrollY / window.innerHeight));
      el.style.setProperty('--tilt-x', `${(cy * 5).toFixed(2)}deg`);
      el.style.setProperty('--tilt-y', `${(cx * 7).toFixed(2)}deg`);
      el.style.setProperty('--scroll', s.toFixed(3));
      raf = requestAnimationFrame(tick);
    };
    if (fine) window.addEventListener('pointermove', onMove, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('pointermove', onMove); };
  }, []);

  return (
    <div className="orbit" ref={wrap} aria-hidden="true">
      <div className={`orbit__count${done ? ' is-done' : ''}`}>
        <span className="orbit__num">{done ? `${total}+` : `${pct}%`}</span>
        <span className="orbit__label">{done ? 'projects delivered' : 'loading the work'}</span>
      </div>
      <div className="orbit__stage">
        <div className="orbit__zoom">
        <div className="orbit__tilt">
          <div className="orbit__ring" style={{ '--n': cards.length || 1 }}>
            {cards.map((c, i) => (
              // --o = order of arrival: dealt along the arch from the left leg to the right one
              <div key={i} className="orbit__card" style={{ '--i': i, '--o': Math.round(((i / cards.length + 0.25) % 1) * cards.length) }}>
                {/* a clean rounded screen card: the client's site, edge to edge */}
                <div className="orbit__face">
                  <div className="orbit__screen">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={c.src} srcSet={c.sm ? `${c.sm} 320w, ${c.src} 640w` : undefined} sizes="(max-width: 699px) 22vw, 15vw" alt="" width={640} height={400} loading="lazy" decoding="async" onLoad={() => setLoaded((v) => v + 1)} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}
