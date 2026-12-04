'use client';
import { useEffect, useRef } from 'react';

// "How it works" as a chain: a chain grows down the page as you scroll, and each step
// swings in and locks onto it when the chain reaches its link. Without JS (or with reduced
// motion) every step is simply shown.
export default function StepsChain({ children }) {
  const ref = useRef(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return undefined;
    const steps = [...root.querySelectorAll('.chain-step')];
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      root.style.setProperty('--p', 1);
      steps.forEach((s) => s.classList.add('is-in'));
      return undefined;
    }
    root.classList.add('chain--js');
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = root.getBoundingClientRect();
      const tip = window.innerHeight * 0.72 - r.top; // the chain's tip sits ~72% down the screen
      const p = Math.max(0, Math.min(1, tip / r.height));
      root.style.setProperty('--p', p.toFixed(4));
      steps.forEach((s) => {
        const node = s.querySelector('.chain-step__node');
        const nr = node.getBoundingClientRect();
        const at = nr.top + nr.height / 2 - r.top;
        s.classList.toggle('is-in', tip >= at);
      });
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <div className="chain" ref={ref}>
      <span className="chain__track" aria-hidden="true"><span className="chain__fill" /></span>
      <ol className="chain__list">{children}</ol>
    </div>
  );
}
