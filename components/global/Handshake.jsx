'use client';
import { useEffect, useRef, useState } from 'react';
import ContactForm from '@/components/ContactForm';
import PondCanvas from './PondCanvas';

// The one closing call to action on brandzaha.in: two dotted hands reach for a "Shake on it"
// button. Click it and the hands meet, shake, and break up into dots; then the enquiry form
// opens beside a calm, living koi pond.
function Hand({ id }) {
  // one open hand in profile, thumb up, reaching to the right; the right-hand side is a mirror
  return (
    <svg viewBox="0 0 400 200" width="100%" height="100%" aria-hidden="true">
      <defs>
        <pattern id={`${id}-d`} width="6" height="6" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="2.15" fill="currentColor" />
        </pattern>
        <pattern id={`${id}-s`} width="6" height="6" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="1.25" fill="currentColor" />
        </pattern>
        <linearGradient id={`${id}-g`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset=".55" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#fff" stopOpacity="1" />
        </linearGradient>
        <mask id={`${id}-m`}><rect x="0" y="0" width="400" height="200" fill={`url(#${id}-g)`} /></mask>
        <path id={`${id}-p`} d="M-20 74 C40 66 100 60 150 57 C176 55 196 50 212 43 C224 35 238 20 250 12 C262 4 278 10 272 25 C266 39 255 52 247 62 C282 60 322 58 360 62 C377 64 381 77 366 79 C340 80 312 81 291 83 C320 85 350 87 370 91 C386 94 385 107 368 107 C341 107 313 107 292 107 C318 110 344 114 360 119 C373 122 371 134 356 133 C334 132 311 131 290 131 C311 136 330 140 341 145 C352 150 345 160 332 157 C310 154 281 152 255 151 C228 150 200 150 175 147 C130 146 70 148 -20 152 Z" />
      </defs>
      <use href={`#${id}-p`} fill={`url(#${id}-d)`} />
      {/* darker dots along the underside for a little shape */}
      <use href={`#${id}-p`} fill={`url(#${id}-s)`} mask={`url(#${id}-m)`} transform="translate(3 3)" />
      {/* creases between the fingers and under the thumb */}
      <g fill="none" stroke="var(--hs-bg)" strokeWidth="3.5" strokeLinecap="round">
        <path d="M291 83 C276 84 262 86 250 88" />
        <path d="M292 107 C276 107 262 108 252 109" />
        <path d="M290 131 C276 130 264 130 254 131" />
        <path d="M247 62 C234 70 224 80 216 94" />
        <path d="M150 57 C146 80 146 120 150 148" strokeWidth="2" />
      </g>
    </svg>
  );
}

export default function Handshake({ title, text, formName = 'Enquiry', pageUrl = '/', wa, email }) {
  const [phase, setPhase] = useState('idle'); // idle → meet → shake → done
  const box = useRef(null);
  const btn = useRef(null);
  const left = useRef(null);
  const right = useRef(null);
  const panel = useRef(null);
  const [bits, setBits] = useState([]);

  const start = () => {
    if (phase !== 'idle') return;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { setPhase('done'); return; }
    // move each hand so its fingers overlap the middle of the button
    const b = btn.current.getBoundingClientRect(); const cx = b.left + b.width / 2;
    const l = left.current.getBoundingClientRect(); const r = right.current.getBoundingClientRect();
    left.current.style.setProperty('--dx', `${(cx - (l.right - l.width * 0.06)).toFixed(0)}px`);
    right.current.style.setProperty('--dx', `${(cx - (r.left + r.width * 0.06)).toFixed(0)}px`);
    setPhase('meet');
    setTimeout(() => setPhase('shake'), 650);
    setTimeout(() => {
      setBits(Array.from({ length: 46 }, (_, i) => ({ i, a: Math.random() * 360, d: 60 + Math.random() * 260, s: 3 + Math.random() * 5, t: Math.random() * 0.15 })));
      setPhase('done');
    }, 1700);
  };

  // links to #book-cta (e.g. from the e-commerce hero) open the form straight away
  useEffect(() => {
    const open = () => { if (window.location.hash === '#book-cta') setPhase('done'); };
    open();
    window.addEventListener('hashchange', open);
    return () => window.removeEventListener('hashchange', open);
  }, []);

  useEffect(() => {
    if (phase !== 'done') return;
    const t = setTimeout(() => {
      panel.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      panel.current?.querySelector('input:not([type=hidden]), textarea')?.focus({ preventScroll: true });
    }, 650);
    return () => clearTimeout(t);
  }, [phase]);

  return (
    <section className={`section hs hs--${phase}`} aria-labelledby="book-cta" ref={box}>
      <div className="hs__intro">
        <p className="eyebrow">Free plan &amp; quote</p>
        <h2 className="hs__title" id="book-cta">{title}</h2>
        <p className="hs__text">{text}</p>
        <div className="hs__row">
          <span className="hs__hand hs__hand--l" ref={left}><Hand id="hl" /></span>
          <button type="button" ref={btn} className="hs__btn" onClick={start} aria-expanded={phase === 'done'} aria-controls="hs-panel">
            {phase === 'done' ? <>✓ It’s a deal</> : <>Shake on it <span aria-hidden="true">→</span></>}
          </button>
          <span className="hs__hand hs__hand--r" ref={right}><Hand id="hr" /></span>
          <span className="hs__bits" aria-hidden="true">
            {bits.map((p) => <i key={p.i} style={{ '--a': `${p.a}deg`, '--d': `${p.d}px`, '--s': `${p.s}px`, '--t': `${p.t}s` }} />)}
          </span>
        </div>
        <p className="hs__alt">or <a href={wa} target="_blank" rel="noopener noreferrer">WhatsApp us</a> · <a href={`mailto:${email}`}>{email}</a></p>
      </div>

      <div className="hs__panel" id="hs-panel" ref={panel} {...(phase === 'done' ? {} : { inert: '' })}>
        <div className="hs__panel-in">
          <div className="hs__visual">
            <PondCanvas />
            <p className="hs__visual-note">Take a breath. We’ll take it from here.</p>
          </div>
          <div className="hs__form">
            <h3 className="hs__form-title">Tell us about your project</h3>
            <p className="hs__form-sub">We reply within one business day with a plan and a quote. Nothing starts until you approve it.</p>
            <ContactForm variant="short" formName={formName} pageUrl={pageUrl} />
          </div>
        </div>
      </div>
    </section>
  );
}
