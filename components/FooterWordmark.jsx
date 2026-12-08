'use client';
import { useEffect, useRef } from 'react';

// The big BRANDZAHA at the foot of every page. Outline letters rise in one by one when it
// scrolls into view; a spotlight of the logo's colour spectrum follows the cursor across the
// letters (when the cursor is elsewhere, or on touch screens, it sweeps on its own).
const WORD = 'BRANDZAHA';

export default function FooterWordmark() {
  const el = useRef(null);
  useEffect(() => {
    const node = el.current;
    if (!node) return;
    const io = new IntersectionObserver(([en]) => { if (en.isIntersecting) { node.classList.add('is-in'); io.disconnect(); } }, { threshold: 0.25 });
    io.observe(node);
    const move = (e) => {
      const r = node.getBoundingClientRect();
      node.style.setProperty('--mx', `${e.clientX - r.left}px`);
      node.style.setProperty('--my', `${e.clientY - r.top}px`);
    };
    const enter = () => node.classList.add('is-hover');
    const leave = () => node.classList.remove('is-hover');
    node.addEventListener('pointermove', move);
    node.addEventListener('pointerenter', enter);
    node.addEventListener('pointerleave', leave);
    return () => { io.disconnect(); node.removeEventListener('pointermove', move); node.removeEventListener('pointerenter', enter); node.removeEventListener('pointerleave', leave); };
  }, []);

  const letters = WORD.split('').map((ch, i) => <span key={i} className="fw__ch" style={{ '--i': i }}>{ch}</span>);
  return (
    <div className="fw" ref={el} aria-hidden="true">
      <div className="fw__line fw__line--outline">{letters}</div>
      <div className="fw__line fw__line--fill">{letters}</div>
    </div>
  );
}
