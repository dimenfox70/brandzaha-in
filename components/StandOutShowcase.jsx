'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { site } from '@/lib/site';

// A Shopify lookbook we built, playing inside a laptop and a phone, with a call to action under it.
// The clips only load and play while the section is on screen, so they don't slow the page down.
// Visitors who ask for reduced motion see the still frame and can press play themselves.
const CLIPS = {
  desk: { src: '/media/standout/desktop.mp4', poster: '/media/standout/desktop.webp', w: 1440, h: 802 },
  phone: { src: '/media/standout/phone.mp4', poster: '/media/standout/phone.webp', w: 414, h: 884 },
};

export default function StandOutShowcase({ page = 'home' }) {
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
    }, { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    if (playing) { paused.current = true; pauseAll(); } else { paused.current = false; playAll(); }
  };

  const subject = 'Stand-out animation for my website';
  const wa = `https://wa.me/${site.contact.phoneRaw}?text=${encodeURIComponent('Hi BrandZaha, I found you on brandzaha.in and I want the stand-out lookbook animation on my website.')}`;

  return (
    <section className="section wrap sos" aria-labelledby={`sos-${page}`}>
      <div className="sos__head">
        <p className="eyebrow">Built on Shopify</p>
        <h2 className="h2 sos__title" id={`sos-${page}`}>Products that step out of the screen.</h2>
        <p className="muted sos__lead">
          A lookbook section we built for a Shopify fashion store. As shoppers flip through the looks, the models walk
          forward and the rest of the scene falls back. It runs smoothly on laptops and phones.
        </p>
      </div>

      <div className="sos__stage" ref={box}>
        <div className="sos__laptop">
          <div className="sos__lid">
            <span className="sos__cam" aria-hidden="true" />
            <div className="sos__screen" style={{ aspectRatio: `${CLIPS.desk.w} / ${CLIPS.desk.h}` }}>
              <video ref={(v) => { vids.current[0] = v; }} src={CLIPS.desk.src} poster={CLIPS.desk.poster}
                muted loop playsInline preload="none" width={CLIPS.desk.w} height={CLIPS.desk.h}
                aria-label="Shopify lookbook on a laptop: the model in each look walks forward as the slides change" />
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
          <div className="sos__pscreen" style={{ aspectRatio: `${CLIPS.phone.w} / ${CLIPS.phone.h}` }}>
            <video ref={(v) => { vids.current[1] = v; }} src={CLIPS.phone.src} poster={CLIPS.phone.poster}
              muted loop playsInline preload="none" width={CLIPS.phone.w} height={CLIPS.phone.h}
              aria-label="The same lookbook on a phone" />
          </div>
        </div>
        <button type="button" className="sos__toggle" onClick={toggle}
          aria-label={playing ? 'Pause the videos' : 'Play the videos'}>
          {playing ? (
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" /></svg>
          ) : (
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M8 5.5v13l11-6.5z" /></svg>
          )}
          <span>{playing ? 'Pause' : 'Play'}</span>
        </button>
      </div>

      <div className="sos__cta">
        <p className="sos__ask">Want this <span className="sos__pop">stand-out</span> effect on your website as well?</p>
        <div className="sos__btns">
          <Link href={`/contact?subject=${encodeURIComponent(subject)}`} className="btn"><span className="btn__label">Yes, I want this</span> <span className="btn__arrow" aria-hidden="true">↗</span></Link>
          <a href={wa} className="btn btn--ghost" target="_blank" rel="noopener noreferrer"><span className="btn__label">WhatsApp us</span></a>
        </div>
      </div>
    </section>
  );
}
