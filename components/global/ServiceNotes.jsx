'use client';
import { useEffect, useRef } from 'react';
import Link from 'next/link';
import Icon from '@/components/Icon';

// /services as sticky notes stuck to the page: each note drops in, tilts and settles as it
// scrolls into view (staggered across the row), and straightens up on hover.
const PAPERS = ['#fff6b8', '#dff7c8', '#ffe1ea', '#dfe9ff', '#ffe8cc', '#ecdfff'];
const TILTS = [-2.4, 1.8, -1.2, 2.2, -1.8, 1.2, 2.6, -2, 1.4, -1.4];

export default function ServiceNotes({ services }) {
  const wrap = useRef(null);
  useEffect(() => {
    const el = wrap.current;
    if (!el) return undefined;
    const notes = [...el.querySelectorAll('.snote')];
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { notes.forEach((n) => n.classList.add('is-in')); return undefined; }
    el.classList.add('snotes--js');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        en.target.classList.add('is-in');
        io.unobserve(en.target);
      });
    }, { threshold: 0.2, rootMargin: '0px 0px -8% 0px' });
    notes.forEach((n) => io.observe(n));
    // A link to /services#slug: show that note at once.
    const hash = window.location.hash.slice(1);
    if (hash) el.querySelector(`#${CSS.escape(hash)}`)?.classList.add('is-in');
    return () => io.disconnect();
  }, []);

  return (
    <div className="snotes" ref={wrap}>
      {services.map((s, i) => (
        <article
          key={s.slug}
          id={s.slug}
          className={`snote snote--${i % 3}`}
          style={{ '--paper': PAPERS[i % PAPERS.length], '--tilt': `${TILTS[i % TILTS.length]}deg`, '--col': i % 3 }}
          aria-labelledby={`${s.slug}-h`}
        >
          <div className="snote__drop">
            <div className="snote__paper">
              <div className="snote__top">
                <span className="snote__icon" aria-hidden="true"><Icon name={s.icon} size={20} /></span>
                <span className="snote__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <h2 id={`${s.slug}-h`}>{s.title}</h2>
              <p>{s.intro}</p>
              <ul>
                {s.items.map((t) => <li key={t}><Icon name="check" size={13} /><span>{t}</span></li>)}
              </ul>
              <Link href={`/contact?subject=${encodeURIComponent(s.title)}`} className="snote__cta">Get a quote <span aria-hidden="true">↗</span></Link>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
