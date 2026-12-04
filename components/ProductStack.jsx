'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';

// Our products as a shuffle stack: tilted glass cards, the front one on top.
// Next sends the front card round to the back; arrows, the names below, swipe and the
// ← / → keys all move it. It also turns on its own every few seconds until touched.

const AUTO_MS = 5200;
// Where each card sits in the stack (0 = front).
const SLOT = [
  { x: 0, y: 0, rotate: -2, scale: 1, opacity: 1 },
  { x: 30, y: -16, rotate: 3, scale: 0.95, opacity: 1 },
  { x: 56, y: -30, rotate: 7, scale: 0.9, opacity: 0.9 },
  { x: 76, y: -40, rotate: 10, scale: 0.86, opacity: 0 },
];
const slot = (pos) => SLOT[Math.min(pos, SLOT.length - 1)];

function Mark({ p, size = 'lg' }) {
  return (
    <span className={`pstack-mark pstack-mark--${size}`} aria-hidden="true">
      {p.logo
        // eslint-disable-next-line @next/next/no-img-element
        ? <img src={p.logo} alt="" loading="lazy" decoding="async" />
        : <span>{p.mono}</span>}
    </span>
  );
}

// Shown until a real screenshot is added: an abstract window in the product's colour.
function Visual({ p }) {
  if (p.shot) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img className="pstack-shot" src={p.shot} alt={`${p.name} screenshot`} loading="lazy" />;
  }
  return (
    <div className="pstack-ph" aria-hidden="true">
      <div className="pstack-ph__bar"><i /><i /><i /></div>
      <div className="pstack-ph__body">
        <span className="pstack-ph__side" />
        <span className="pstack-ph__main">
          <span className="pstack-ph__hero"><Mark p={p} size="md" /></span>
          <span className="pstack-ph__row"><b /><b /><b /></span>
        </span>
      </div>
    </div>
  );
}

function Card({ p, pos, leaving, entering, onPointer, isFront }) {
  const s = slot(pos);
  const back = slot(SLOT.length - 2);
  // Front → back: swing out to the left, then tuck in behind. Back → front: the reverse.
  const animate = leaving
    ? { x: [0, -260, back.x], y: [0, 18, back.y], rotate: [-2, -16, back.rotate], scale: [1, 0.94, back.scale], opacity: [1, 1, back.opacity] }
    : entering
      ? { x: [back.x, -260, 0], y: [back.y, 18, 0], rotate: [back.rotate, -16, -2], scale: [back.scale, 0.94, 1], opacity: 1 }
      : s;
  return (
    <motion.article
      className={`pstack-card ${isFront ? 'is-front' : ''}`}
      style={{ '--p-accent': p.accent, zIndex: leaving ? 1 : 50 - pos }}
      initial={false}
      animate={animate}
      transition={leaving || entering ? { duration: 0.75, times: [0, 0.45, 1], ease: [0.45, 0, 0.2, 1] } : { type: 'spring', stiffness: 260, damping: 28 }}
      aria-hidden={!isFront}
      inert={!isFront ? '' : undefined}
      aria-roledescription="slide"
      aria-label={`${p.name}: ${p.tag}`}
    >
      <div className="pstack-card__tilt" onPointerMove={isFront ? onPointer : undefined} onPointerLeave={isFront ? onPointer : undefined}>
        <span className="pstack-card__glare" aria-hidden="true" />
        <div className="pstack-card__visual"><Visual p={p} /></div>
        <div className="pstack-card__body">
          <header className="pstack-card__head">
            <Mark p={p} />
            <div>
              <h3 className="pstack-card__name">{p.name}</h3>
              <p className="pstack-card__tag">{p.tag}</p>
            </div>
          </header>
          <p className="pstack-card__blurb">{p.blurb}</p>
          <div className="pstack-card__chips">{p.stack.map((t) => <span key={t} className="chip">{t}</span>)}</div>
          <div className="pstack-card__foot">
            <span className="pstack-card__metric">{p.metric}</span>
            <Link href={p.href} className="btn pstack-card__cta"><span className="btn__label">{p.cta}</span> <span className="btn__arrow" aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function ProductStack({ items }) {
  const [order, setOrder] = useState(() => items.map((_, i) => i));
  const [move, setMove] = useState(null); // { id, dir: 'out' | 'in' }
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const rootRef = useRef(null);
  const reduce = useReducedMotion();
  const busy = useRef(false);
  const front = order[0];

  const go = useCallback((dir) => {
    if (busy.current) return;
    busy.current = true;
    setOrder((o) => {
      if (dir > 0) { setMove({ id: o[0], dir: 'out' }); return [...o.slice(1), o[0]]; }
      const last = o[o.length - 1];
      setMove({ id: last, dir: 'in' });
      return [last, ...o.slice(0, -1)];
    });
    setTimeout(() => { busy.current = false; setMove(null); }, reduce ? 50 : 760);
  }, [reduce]);

  // Jump straight to a product: the front card shuffles to the back, the chosen one comes forward.
  const goTo = useCallback((idx) => {
    if (busy.current || idx === order[0]) return;
    busy.current = true;
    const at = order.indexOf(idx);
    const rest = [...order.slice(at + 1), ...order.slice(1, at)];
    setMove({ id: order[0], dir: 'out' });
    setOrder([idx, ...rest, order[0]]);
    setTimeout(() => { busy.current = false; setMove(null); }, reduce ? 50 : 760);
  }, [order, reduce]);

  // Only auto-shuffle while the section is on screen.
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (paused || reduce || !inView) return;
    const t = setTimeout(() => go(1), AUTO_MS);
    return () => clearTimeout(t);
  }, [order, paused, reduce, inView, go]);

  const onKey = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
  };

  // 3D tilt on the front card, following the pointer.
  const onPointer = (e) => {
    const el = e.currentTarget;
    if (e.type === 'pointerleave' || reduce || e.pointerType === 'touch') { el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); return; }
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty('--ry', `${px * 10}deg`);
    el.style.setProperty('--rx', `${-py * 8}deg`);
    el.style.setProperty('--gx', `${(px + 0.5) * 100}%`);
    el.style.setProperty('--gy', `${(py + 0.5) * 100}%`);
  };

  // Swipe on touch screens.
  const touch = useRef(null);
  const onTouchStart = (e) => { touch.current = e.touches[0].clientX; setPaused(true); };
  const onTouchEnd = (e) => {
    if (touch.current == null) return;
    const dx = e.changedTouches[0].clientX - touch.current;
    touch.current = null;
    if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
  };

  return (
    <div
      ref={rootRef}
      className="pstack"
      role="region"
      aria-roledescription="carousel"
      aria-label="Our products"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onKeyDown={onKey}
    >
      <div className="pstack-deck" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        {items.map((p, i) => (
          <Card
            key={p.slug}
            p={p}
            pos={order.indexOf(i)}
            isFront={i === front}
            leaving={!reduce && move?.dir === 'out' && move.id === i}
            entering={!reduce && move?.dir === 'in' && move.id === i}
            onPointer={onPointer}
          />
        ))}
      </div>

      <div className="pstack-nav">
        <button type="button" className="pstack-arrow" onClick={() => go(-1)} aria-label="Previous product">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 5l-7 7 7 7" /></svg>
        </button>
        <ul className="pstack-names" role="tablist" aria-label="Choose a product">
          {items.map((p, i) => (
            <li key={p.slug} role="presentation">
              <button type="button" role="tab" aria-selected={i === front} className={`pstack-name ${i === front ? 'is-on' : ''}`} style={{ '--p-accent': p.accent }} onClick={() => goTo(i)}>
                <Mark p={p} size="sm" /> <span>{p.name}</span>
              </button>
            </li>
          ))}
        </ul>
        <button type="button" className="pstack-arrow" onClick={() => go(1)} aria-label="Next product">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 5l7 7-7 7" /></svg>
        </button>
      </div>
      <p className="sr-only" aria-live="polite">{items[front].name}, {front + 1} of {items.length}</p>
    </div>
  );
}
