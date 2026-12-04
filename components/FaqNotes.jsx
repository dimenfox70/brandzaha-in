'use client';
import { useEffect, useRef } from 'react';

// Home FAQ as torn paper notes taped to the page. Each note flies in from the right and
// pops into place as it scrolls into view; on phones the notes sit in a swipe rail and pop
// in together when the rail appears.
const TINTS = ['#fffdf4', '#f4ffd6', '#ffeef3', '#eef0ff'];
const TILTS = [-2.2, 1.6, -1.2, 2.4, 1.4, -2, 2, -1.5];

export default function FaqNotes({ items = [] }) {
  const wrap = useRef(null);
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const notes = [...el.querySelectorAll('.faq-note')];
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { notes.forEach((n) => n.classList.add('is-in')); return; }
    const rail = window.matchMedia('(max-width: 699px)').matches;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        if (rail) notes.forEach((n, i) => setTimeout(() => n.classList.add('is-in'), i * 90));
        else en.target.classList.add('is-in');
        io.unobserve(en.target);
      });
    }, { threshold: rail ? 0.2 : 0.35 });
    if (rail) io.observe(el); else notes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);

  return (
    <div className="faq-notes" ref={wrap}>
      {items.map(([q, a], i) => (
        <article key={q} className={`faq-note faq-note--${i % 3}`} style={{ '--tilt': `${TILTS[i % TILTS.length]}deg`, '--paper': TINTS[i % TINTS.length], '--col': i % 4 }}>
          <div className="faq-note__fly">
            <div className="faq-note__paper">
              <span className="faq-note__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <h3>{q}</h3>
              <p>{a}</p>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
