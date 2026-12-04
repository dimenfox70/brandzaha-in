'use client';
import { useEffect, useRef, useState } from 'react';

const AVATAR_TINTS = ['#2f7d32', '#6a3fd8', '#0f8b8d', '#c2185b', '#ef6c00', '#3949ab', '#00897b', '#8e24aa'];
const tintFor = (name) => AVATAR_TINTS[[...name].reduce((a, c) => a + c.charCodeAt(0), 0) % AVATAR_TINTS.length];

// Google's full-colour "G" (public/google-g.webp).
function GoogleG({ size = 22 }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img className="gr-g" src="/google-g.webp" width={size} height={size} alt="Google" loading="lazy" decoding="async" />;
}

function Stars({ value = 5, size = 18 }) {
  const pct = Math.max(0, Math.min(100, (value / 5) * 100));
  const row = (
    <span aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} width={size} height={size} viewBox="0 0 24 24"><path d="M12 2.6l2.9 6 6.6.8-4.9 4.6 1.2 6.5L12 17.3l-5.8 3.2 1.2-6.5L2.5 9.4l6.6-.8z" /></svg>
      ))}
    </span>
  );
  return (
    <span className="gr-stars" role="img" aria-label={`${value} out of 5 stars`}>
      <span className="gr-stars__base">{row}</span>
      <span className="gr-stars__fill" style={{ width: `${pct}%` }}>{row}</span>
    </span>
  );
}

function Avatar({ r }) {
  const [failed, setFailed] = useState(false);
  if (r.photo && !failed) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img className="gr-avatar" src={r.photo} alt="" width={44} height={44} loading="lazy" referrerPolicy="no-referrer" onError={() => setFailed(true)} />;
  }
  return <span className="gr-avatar gr-avatar--initial" style={{ background: tintFor(r.author) }} aria-hidden="true">{r.author[0]?.toUpperCase()}</span>;
}

function ReviewCard({ r }) {
  const [open, setOpen] = useState(false);
  const [clamped, setClamped] = useState(false);
  const textRef = useRef(null);
  useEffect(() => {
    const el = textRef.current;
    if (el) setClamped(el.scrollHeight > el.clientHeight + 2);
  }, []);
  const Name = r.authorUrl ? 'a' : 'span';
  return (
    <article className={`gr-card ${open ? 'is-open' : ''}`}>
      <div className="gr-card__top">
        <Stars value={r.rating} />
        <GoogleG />
      </div>
      <p ref={textRef} className="gr-card__text">{r.text}</p>
      {(clamped || open) && (
        <button type="button" className="gr-card__more" onClick={() => setOpen((v) => !v)} aria-expanded={open}>
          {open ? 'Less' : 'More'}
        </button>
      )}
      <footer className="gr-card__by">
        <Avatar r={r} />
        <span>
          <Name className="gr-card__name" {...(r.authorUrl ? { href: r.authorUrl, target: '_blank', rel: 'noopener noreferrer' } : {})}>{r.author}</Name>
          {r.when && <span className="gr-card__when">{r.when}</span>}
        </span>
      </footer>
    </article>
  );
}

export default function ReviewsCarousel({ data }) {
  const track = useRef(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const update = () => {
    const el = track.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
  };
  useEffect(() => {
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const go = (dir) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector('.gr-card');
    const step = card ? card.getBoundingClientRect().width + parseFloat(getComputedStyle(el).columnGap || '0') : el.clientWidth;
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  return (
    <div className="gr-wrap">
      <div className="gr-head glass">
        <div className="gr-head__biz">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="gr-head__logo" src="/logo.png" alt="" width={64} height={64} loading="lazy" decoding="async" />
          <div>
            <div className="gr-head__name">{data.name}</div>
            {data.rating && (
              <div className="gr-head__score">
                <strong>{data.rating.toFixed(1)}</strong>
                <Stars value={data.rating} size={22} />
                {data.count && <a href={data.mapsUrl} target="_blank" rel="noopener noreferrer">{data.count} reviews</a>}
              </div>
            )}
          </div>
        </div>
        <div className="gr-head__actions">
          <span className="gr-head__source"><GoogleG size={18} /> Google reviews</span>
          {data.writeUrl && <a className="btn gr-head__btn" href={data.writeUrl} target="_blank" rel="noopener noreferrer"><span className="btn__label">Review us</span></a>}
        </div>
      </div>

      <div className="gr-rail">
        <button type="button" className="gr-arrow gr-arrow--prev" onClick={() => go(-1)} disabled={edge.start} aria-label="Previous reviews">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 5l-7 7 7 7" /></svg>
        </button>
        <div className="gr-track" ref={track} onScroll={update} tabIndex={0} aria-label="Google reviews">
          {data.reviews.map((r, i) => <ReviewCard key={`${r.author}-${i}`} r={r} />)}
        </div>
        <button type="button" className="gr-arrow gr-arrow--next" onClick={() => go(1)} disabled={edge.end} aria-label="Next reviews">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 5l7 7-7 7" /></svg>
        </button>
      </div>
    </div>
  );
}
