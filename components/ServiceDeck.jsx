'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Icon from './Icon';

// Services as a fanned deck of cards: the chosen service sits in front, its neighbours fan out
// behind it like a hand of cards. Arrows, swipe, the keyboard or a click on a side card move the
// deck; it also moves on by itself while it is on screen and the visitor isn't using it.
const EVERY_MS = 4200;

export default function ServiceDeck({ services = [] }) {
  const n = services.length;
  const [cur, setCur] = useState(0);
  const box = useRef(null);
  const hold = useRef(false);
  const inView = useRef(false);
  const drag = useRef(null);

  const go = useCallback((i) => setCur(((i % n) + n) % n), [n]);

  useEffect(() => {
    const el = box.current;
    if (!el) return undefined;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const io = new IntersectionObserver(([e]) => { inView.current = e.isIntersecting; }, { threshold: 0.4 });
    io.observe(el);
    const t = reduce ? 0 : setInterval(() => {
      if (inView.current && !hold.current && document.visibilityState === 'visible') setCur((c) => (c + 1) % n);
    }, EVERY_MS);
    return () => { io.disconnect(); clearInterval(t); };
  }, [n]);

  const onDown = (e) => { drag.current = { x: e.clientX, moved: false }; };
  const onUp = (e) => {
    const d = drag.current; drag.current = null;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 40) { d.moved = true; go(cur + (dx < 0 ? 1 : -1)); }
  };

  const s = services[cur];
  return (
    <div className="sdeck" ref={box}
      onMouseEnter={() => { hold.current = true; }} onMouseLeave={() => { hold.current = false; }}
      onFocus={() => { hold.current = true; }} onBlur={() => { hold.current = false; }}
      onKeyDown={(e) => { if (e.key === 'ArrowRight') go(cur + 1); if (e.key === 'ArrowLeft') go(cur - 1); }}>
      <ul className="sdeck__stage" onPointerDown={onDown} onPointerUp={onUp} onPointerCancel={() => { drag.current = null; }}>
        {services.map((sp, i) => {
          let off = i - cur;
          if (off > n / 2) off -= n;
          if (off < -n / 2) off += n;
          const far = Math.abs(off) > 2;
          return (
            <li key={sp.slug} className="sdeck__slot" style={{ '--off': off, '--abs': Math.abs(off), zIndex: 10 - Math.abs(off) }} data-far={far || undefined}>
              <Link href={sp.href} className={`sdeck__card${off === 0 ? ' is-front' : ''}`}
                tabIndex={off === 0 ? 0 : -1} aria-hidden={off === 0 ? undefined : true}
                onClick={(e) => { if (off !== 0) { e.preventDefault(); go(i); } }} draggable={false}>
                <span className="sdeck__no">no. {String(i + 1).padStart(2, '0')}</span>
                <span className="sdeck__icon" aria-hidden="true"><Icon name={sp.icon || 'spark'} size={26} /></span>
                <strong className="sdeck__title">{sp.title}</strong>
                <span className="sdeck__text">{sp.card}</span>
                <span className="sdeck__go">Explore <span aria-hidden="true">→</span></span>
              </Link>
            </li>
          );
        })}
      </ul>
      <div className="sdeck__nav">
        <button type="button" className="sdeck__arrow" onClick={() => go(cur - 1)} aria-label="Previous service">‹</button>
        <div className="sdeck__now" aria-live="polite">
          <span className="sdeck__now-title">{s.title}</span>
          <span className="sdeck__now-count">{String(cur + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}</span>
        </div>
        <button type="button" className="sdeck__arrow" onClick={() => go(cur + 1)} aria-label="Next service">›</button>
      </div>
      {/* every service as a plain link too, for search engines and screen readers */}
      <ul className="sr-only">
        {services.map((sp) => <li key={sp.slug}><Link href={sp.href} tabIndex={-1}>{sp.title}: {sp.card}</Link></li>)}
      </ul>
    </div>
  );
}
