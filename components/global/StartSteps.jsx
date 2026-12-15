'use client';
import { useEffect, useRef } from 'react';
import Icon from '@/components/Icon';

// "How to start a project": four steps on one rail. When the section comes into view the rail
// fills in lime from step 1 to step 4 and each step lights up in turn. Horizontal on desktop,
// a vertical timeline on phones.
export default function StartSteps({ steps = [], id = 'how-to-start' }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (!('IntersectionObserver' in window)) { el.classList.add('is-in'); return undefined; }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add('is-in'); io.disconnect(); }
    }, { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section className="section ss" aria-labelledby={id}>
      <div className="wrap">
        <div className="ss__head">
          <div>
            <p className="eyebrow">How it works</p>
            <h2 className="h2 ss__title" id={id}>How to start a project with BrandZaha.</h2>
          </div>
          <div className="ss__side">
            <p>Four steps, no surprises. Nothing is built until you approve the plan and the price.</p>
            <a href="#book-cta" className="ss__cta">Start with step 1 <span aria-hidden="true">→</span></a>
          </div>
        </div>

        <ol className="ss__rail" ref={ref}>
          <span className="ss__line" aria-hidden="true"><span className="ss__fill" /></span>
          {steps.map((s, i) => (
            <li key={s.title} className="ss__step" style={{ '--i': i }}>
              <span className="ss__node" aria-hidden="true">
                <span className="ss__num">{String(i + 1).padStart(2, '0')}</span>
              </span>
              <div className="ss__card">
                <div className="ss__top">
                  <span className="ss__icon" aria-hidden="true"><Icon name={s.icon} size={18} /></span>
                  <span className="ss__who">{s.who}</span>
                </div>
                <h3 className="ss__h">{s.title}</h3>
                <p className="ss__p">{s.text}</p>
                <ul className="ss__chips">{s.chips.map((c) => <li key={c}>{c}</li>)}</ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
