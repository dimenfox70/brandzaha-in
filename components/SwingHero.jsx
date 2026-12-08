'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import Icon from './Icon';

// E-commerce hero: a shopping bag swings on a string like a pendulum. The string is the edge
// between two scenes: a dark one asking a store owner's problem, and a lime one with the answer.
// Each swing wipes one into the other, and the question changes every time it is hidden.
// The big swinging words are decoration; the real heading and copy sit under the stage.
const DARK = '#0e0e11';

function Bag() {
  return (
    <svg viewBox="0 0 120 150" width="100%" height="100%" aria-hidden="true">
      <path d="M38 52 V36 a22 22 0 0 1 44 0 V52" fill="none" stroke="#2a2a2e" strokeWidth="6" strokeLinecap="round" />
      <path d="M14 50 h92 a6 6 0 0 1 6 5.6 l6 82 a8 8 0 0 1 -8 8.4 H10 a8 8 0 0 1 -8 -8.4 l6 -82 A6 6 0 0 1 14 50 z" fill="#f4efe6" />
      <path d="M14 50 h92 a6 6 0 0 1 6 5.6 l.9 12.4 H7.1 l.9 -12.4 A6 6 0 0 1 14 50 z" fill="#e3dccf" />
      <rect x="2.6" y="96" width="115" height="14" fill="#d8ff36" />
      <circle cx="38" cy="62" r="3.2" fill="#2a2a2e" /><circle cx="82" cy="62" r="3.2" fill="#2a2a2e" />
      <text x="60" y="134" textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontWeight="800" fontSize="20" fill="#0e0e11" letterSpacing="1">SHOP</text>
      <path d="M10 146 H110" stroke="#000" strokeOpacity=".08" strokeWidth="3" />
    </svg>
  );
}

export default function SwingHero({ eyebrow, title, lead, chips = [], ctas = [], answer = 'Stores that sell.', questions = [] }) {
  const stage = useRef(null);
  const front = useRef(null);
  const qEl = useRef(null);
  const bob = useRef(null);
  const shadow = useRef(null);
  const line = useRef(null);

  useEffect(() => {
    const el = stage.current;
    if (!el) return undefined;
    let W = 0; let H = 0; let A = 0; let L = 0; let Px = 0; let Py = 0;
    const measure = () => {
      W = el.clientWidth; H = el.clientHeight;
      Px = W / 2; Py = -0.42 * H;
      // swing far enough that the edge leaves the stage on both sides
      A = Math.atan((W / 2 + 0.06 * W) / (H - Py));
      const bagW = bob.current?.offsetWidth || 100;
      L = Math.min(H * 1.02, (W / 2 - bagW * 0.9) / Math.sin(A));
    };
    measure();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null;
    ro?.observe(el);

    const T = 3600; // one full swing, ms
    let qi = 0; let armed = false; let raf = 0; let start = performance.now(); let visible = true;

    const draw = (theta) => {
      const tan = Math.tan(theta);
      const xt = Px + tan * (0 - Py);
      const xb = Px + tan * (H - Py);
      if (front.current) front.current.style.clipPath = `polygon(0 0, ${xt.toFixed(1)}px 0, ${xb.toFixed(1)}px ${H}px, 0 ${H}px)`;
      const bx = Px + L * Math.sin(theta);
      const by = Py + L * Math.cos(theta);
      if (bob.current) bob.current.style.transform = `translate(${bx.toFixed(1)}px, ${by.toFixed(1)}px) rotate(${(-theta * 180 / Math.PI).toFixed(2)}deg) translate(-50%, -8%)`;
      if (shadow.current) shadow.current.style.transform = `translate(${(bx + 26).toFixed(1)}px, ${(by + 40).toFixed(1)}px) translate(-50%, 0)`;
      if (line.current) { line.current.setAttribute('x1', Px); line.current.setAttribute('y1', Py); line.current.setAttribute('x2', bx.toFixed(1)); line.current.setAttribute('y2', by.toFixed(1)); }
    };

    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { draw(A * 0.35); return () => ro?.disconnect(); }

    const tick = (now) => {
      const s = Math.sin(((now - start) / T) * Math.PI * 2);
      const theta = A * s;
      draw(theta);
      // the question side is fully covered near the right end of the swing: swap the question then
      if (s > 0.97 && armed && questions.length > 1) {
        armed = false; qi = (qi + 1) % questions.length;
        if (qEl.current) qEl.current.textContent = questions[qi];
      }
      if (s < 0) armed = true;
      if (visible) raf = requestAnimationFrame(tick);
    };
    // start mid-swing heading right, so the answer is what paints first
    start = performance.now() - T * 0.08;
    raf = requestAnimationFrame(tick);

    const io = typeof IntersectionObserver !== 'undefined' ? new IntersectionObserver(([e]) => {
      const was = visible; visible = e.isIntersecting;
      if (visible && !was) raf = requestAnimationFrame(tick);
    }) : null;
    io?.observe(el);
    return () => { cancelAnimationFrame(raf); ro?.disconnect(); io?.disconnect(); };
  }, [questions]);

  return (
    <section className="swh" aria-labelledby="swh-title">
      <div className="swh__stage" ref={stage} aria-hidden="true">
        <div className="swh__scene swh__scene--q" style={{ background: DARK }}>
          <p className="swh__big swh__big--q" ref={qEl}>{questions[0]}</p>
        </div>
        <div className="swh__scene swh__scene--a" ref={front} style={{ clipPath: 'polygon(0 0, 70% 0, 92% 100%, 0 100%)' }}>
          <p className="swh__big swh__big--a">{answer}</p>
        </div>
        <svg className="swh__string" width="100%" height="100%"><line ref={line} x1="0" y1="0" x2="0" y2="0" /></svg>
        <span className="swh__shadow" ref={shadow} />
        <span className="swh__bob" ref={bob}><Bag /></span>
      </div>

      <div className="wrap swh__info">
        <div>
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h1 className="swh__title" id="swh-title">{title}</h1>
        </div>
        <div className="swh__side">
          {lead && <p className="swh__lead">{lead}</p>}
          {chips.length > 0 && (
            <div className="pill-row">{chips.map((c) => <span key={c.label} className="pill">{c.icon && <Icon name={c.icon} size={16} />} {c.label}</span>)}</div>
          )}
          <div className="swh__ctas">
            {ctas.map((c, i) => (c.href.startsWith('#') || c.external
              ? <a key={c.label} href={c.href} className={`btn${i ? ' btn--ghost' : ''}`} {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}><span className="btn__label">{c.label}</span>{!i && <> <span className="btn__arrow" aria-hidden="true">↗</span></>}</a>
              : <Link key={c.label} href={c.href} className={`btn${i ? ' btn--ghost' : ''}`}><span className="btn__label">{c.label}</span>{!i && <> <span className="btn__arrow" aria-hidden="true">↗</span></>}</Link>))}
          </div>
        </div>
      </div>
    </section>
  );
}
