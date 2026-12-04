'use client';
import { useEffect, useRef, useState } from 'react';

// Counts up once when it scrolls into view. The final value is in the server HTML.
export default function Counter({ value, className }) {
  const ref = useRef(null);
  const [txt, setTxt] = useState(String(value));

  useEffect(() => {
    const el = ref.current;
    const raw = String(value);
    const num = parseFloat(raw.replace(/[^0-9.]/g, ''));
    if (!el || isNaN(num) || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const prefix = raw.match(/^[^0-9.-]*/)[0];
    const suffix = raw.match(/[^0-9.]*$/)[0];
    const dec = (raw.split('.')[1] || '').replace(/[^0-9]/g, '').length;
    let raf;
    const run = () => {
      let t0;
      const step = (t) => {
        if (!t0) t0 = t;
        const p = Math.min(1, (t - t0) / 1500);
        const e = 1 - Math.pow(1 - p, 3);
        setTxt(p < 1 ? prefix + (num * e).toFixed(dec) + suffix : raw);
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    };
    const io = new IntersectionObserver(([en]) => {
      if (en.isIntersecting) { io.disconnect(); run(); }
    }, { threshold: 0.6 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [value]);

  return <span ref={ref} className={className}>{txt}</span>;
}
