'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { site } from '@/lib/site';

// Shopify sections we built, each playing in a MacBook and an iPhone, lined up in a sideways
// queue (swipe, arrows or dots). Each set's clips load and play only while that set is on
// screen, and the queue moves on by itself every few seconds unless the visitor is using it.
// Visitors who ask for reduced motion see still frames and can press play themselves.
const SETS = [
  {
    id: 'lookbook',
    title: 'Lookbook that steps forward',
    note: 'Models walk out of the scene as shoppers flip through the looks.',
    desk: { src: '/media/standout/desktop.mp4', poster: '/media/standout/desktop.webp', w: 1440, h: 802 },
    phone: { src: '/media/standout/phone.mp4', poster: '/media/standout/phone.webp', w: 414, h: 884 },
  },
  {
    id: 'deck',
    title: 'Product card deck',
    note: 'Products fan out like a hand of cards and slide past as you swipe.',
    desk: { src: '/media/standout/deck-desktop.mp4', poster: '/media/standout/deck-desktop.webp', w: 1440, h: 770 },
    phone: { src: '/media/standout/deck-phone.mp4', poster: '/media/standout/deck-phone.webp', w: 414, h: 894 },
  },
];
const ADVANCE_MS = 9000;

function DeviceSet({ set, active }) {
  const box = useRef(null);
  const vids = useRef([]);
  const paused = useRef(false); // the visitor pressed Pause
  const [playing, setPlaying] = useState(false);

  // the button follows what the laptop video is really doing (a phone in battery saver can refuse to autoplay)
  const playAll = () => {
    vids.current.forEach((v) => { if (v) { v.preload = 'auto'; v.play().then(() => setPlaying(true)).catch(() => setPlaying(false)); } });
  };
  const pauseAll = () => {
    vids.current.forEach((v) => v?.pause());
    setPlaying(false);
  };

  useEffect(() => {
    const el = box.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) pauseAll();
      else if (!reduce && !paused.current) playAll();
    }, { threshold: 0.55 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    if (playing) { paused.current = true; pauseAll(); } else { paused.current = false; playAll(); }
  };

  return (
    <figure className={`sos__item${active ? ' is-active' : ''}`} aria-label={set.title}>
      <div className="sos__stage" ref={box}>
        <div className="sos__laptop">
          <div className="sos__lid">
            <span className="sos__cam" aria-hidden="true" />
            <div className="sos__screen">
              <video ref={(v) => { vids.current[0] = v; }} src={set.desk.src} poster={set.desk.poster}
                muted loop playsInline preload="none" width={set.desk.w} height={set.desk.h}
                aria-label={`${set.title} on a laptop. ${set.note}`} />
            </div>
          </div>
          <div className="sos__base"><span className="sos__lip" /></div>
        </div>
        <div className="sos__phone">
          <span className="sos__btn sos__btn--action" aria-hidden="true" />
          <span className="sos__btn sos__btn--up" aria-hidden="true" />
          <span className="sos__btn sos__btn--down" aria-hidden="true" />
          <span className="sos__btn sos__btn--power" aria-hidden="true" />
          <div className="sos__island" aria-hidden="true" />
          <div className="sos__pscreen">
            <video ref={(v) => { vids.current[1] = v; }} src={set.phone.src} poster={set.phone.poster}
              muted loop playsInline preload="none" width={set.phone.w} height={set.phone.h}
              aria-label={`${set.title} on a phone`} />
          </div>
        </div>
        <button type="button" className="sos__toggle" onClick={toggle} aria-label={playing ? `Pause ${set.title}` : `Play ${set.title}`}>
          {playing ? (
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" /></svg>
          ) : (
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M8 5.5v13l11-6.5z" /></svg>
          )}
          <span>{playing ? 'Pause' : 'Play'}</span>
        </button>
      </div>
      <figcaption className="sos__cap"><strong>{set.title}</strong><span>{set.note}</span></figcaption>
    </figure>
  );
}

export default function StandOutShowcase({ page = 'home' }) {
  const track = useRef(null);
  const section = useRef(null);
  const [current, setCurrent] = useState(0);
  const hold = useRef(false); // the visitor is hovering, touching or using the keyboard in the queue
  const inView = useRef(false);

  const go = (i) => {
    const el = track.current;
    if (!el) return;
    const n = (i + SETS.length) % SETS.length;
    const item = el.children[n];
    if (item) el.scrollTo({ left: item.offsetLeft - (el.clientWidth - item.clientWidth) / 2, behavior: 'smooth' });
  };

  // which set is in the middle of the queue
  useEffect(() => {
    const el = track.current;
    if (!el) return undefined;
    const onScroll = () => {
      const mid = el.scrollLeft + el.clientWidth / 2;
      let best = 0; let dist = Infinity;
      [...el.children].forEach((c, i) => { const d = Math.abs(c.offsetLeft + c.clientWidth / 2 - mid); if (d < dist) { dist = d; best = i; } });
      setCurrent(best);
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, []);

  // move on by itself while the section is on screen
  useEffect(() => {
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce || typeof IntersectionObserver === 'undefined') return undefined;
    const io = new IntersectionObserver(([e]) => { inView.current = e.isIntersecting; }, { threshold: 0.4 });
    if (section.current) io.observe(section.current);
    const t = setInterval(() => {
      if (inView.current && !hold.current && document.visibilityState === 'visible') go(current + 1);
    }, ADVANCE_MS);
    return () => { clearInterval(t); io.disconnect(); };
  }, [current]);

  const subject = 'Stand-out animation for my website';
  const host = site.domain.replace(/^https?:\/\//, '');
  const wa = `https://wa.me/${site.contact.phoneRaw}?text=${encodeURIComponent(`Hi BrandZaha, I found you on ${host} and I want a stand-out animation like this on my website.`)}`;

  return (
    <section className="section sos" aria-labelledby={`sos-${page}`} ref={section}>
      <div className="wrap sos__head">
        <p className="eyebrow">Built on Shopify</p>
        <h2 className="h2 sos__title" id={`sos-${page}`}>Products that step out of the screen.</h2>
        <p className="muted sos__lead">
          Sections we built for a Shopify fashion store, shown on a laptop and a phone. Swipe or use the arrows to see the next one.
        </p>
      </div>

      <div className="sos__queue" ref={track}
        onMouseEnter={() => { hold.current = true; }} onMouseLeave={() => { hold.current = false; }}
        onTouchStart={() => { hold.current = true; }} onTouchEnd={() => { setTimeout(() => { hold.current = false; }, 4000); }}
        onFocus={() => { hold.current = true; }} onBlur={() => { hold.current = false; }}>
        {SETS.map((s, i) => <DeviceSet key={s.id} set={s} active={i === current} />)}
      </div>

      <div className="wrap sos__nav">
        <button type="button" className="sos__arrow" onClick={() => go(current - 1)} aria-label="Previous animation">←</button>
        <div className="sos__dots">
          {SETS.map((s, i) => (
            <button key={s.id} type="button" className={`sos__dot${i === current ? ' is-on' : ''}`} onClick={() => go(i)}
              aria-label={`Show ${s.title}`} aria-current={i === current ? 'true' : undefined} />
          ))}
        </div>
        <button type="button" className="sos__arrow" onClick={() => go(current + 1)} aria-label="Next animation">→</button>
      </div>

      <div className="wrap sos__cta">
        <p className="sos__ask">Want this <span className="sos__pop">stand-out</span> effect on your website as well?</p>
        <div className="sos__btns">
          <Link href={`/contact?subject=${encodeURIComponent(subject)}`} className="btn"><span className="btn__label">Yes, I want this</span> <span className="btn__arrow" aria-hidden="true">↗</span></Link>
          <a href={wa} className="btn btn--ghost" target="_blank" rel="noopener noreferrer"><span className="btn__label">WhatsApp us</span></a>
        </div>
      </div>
    </section>
  );
}
