'use client';
import { useEffect, useId, useRef } from 'react';

// The big BRANDZAHA at the foot of every page. The letters rise in when it scrolls into view;
// then a liquid wave runs through the word every few seconds (and when the cursor comes in):
// each letter ripples like water as the wave passes, changes colour, and settles back crisp.
// Thin contour lines trail behind the wave. Built with SVG turbulence + displacement filters.
const WORD = 'BRANDZAHA';
const COLOURS = 3; // ink → violet → logo spectrum (see .fw__ch[data-c])
const SWEEP_MS = 1700;
const EVERY_MS = 5600;

export default function FooterWordmark() {
  const el = useRef(null);
  const uid = useId().replace(/:/g, '');
  const fillCh = useRef([]);
  const outCh = useRef([]);
  const dispF = useRef([]);
  const dispO = useRef([]);
  const turbF = useRef([]);

  useEffect(() => {
    const node = el.current;
    if (!node) return undefined;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    let inView = false; let raf = 0; let sweep = null; let timer = 0; let colour = 0;
    let centres = []; let fontPx = 200;

    const measure = () => {
      const r = node.getBoundingClientRect();
      fontPx = parseFloat(getComputedStyle(node).fontSize) || 200;
      centres = fillCh.current.map((s) => { const b = s.getBoundingClientRect(); return (b.left + b.width / 2 - r.left) / (r.width || 1); });
    };

    const setLetter = (i, a, t) => {
      const f = fillCh.current[i]; const o = outCh.current[i];
      if (!f || !o) return;
      if (a < 0.003) { f.style.filter = ''; o.style.filter = ''; return; }
      dispF.current[i]?.setAttribute('scale', (a * fontPx * 0.42).toFixed(1));
      dispO.current[i]?.setAttribute('scale', (a * fontPx * 0.8).toFixed(1));
      turbF.current[i]?.setAttribute('baseFrequency', `0.0022 ${(0.009 + 0.0025 * Math.sin(t / 240 + i)).toFixed(4)}`);
      f.style.filter = `url(#fw-f-${uid}-${i})`;
      o.style.filter = `url(#fw-o-${uid}-${i})`;
    };

    const frame = (now) => {
      if (!sweep) return;
      const p = (now - sweep.t0) / SWEEP_MS;
      const front = -0.2 + p * 1.4; // left edge → right edge, in parts of the width
      centres.forEach((c, i) => {
        const x = sweep.dir > 0 ? c : 1 - c;
        const a = Math.exp(-(((x - front) / 0.14) ** 2));
        const trail = x < front ? Math.exp(-(((x - front) / 0.32) ** 2)) * 0.35 : 0;
        setLetter(i, Math.max(a, trail), now);
        if (!sweep.done[i] && front >= x) { sweep.done[i] = true; fillCh.current[i]?.setAttribute('data-c', String(sweep.colour)); }
      });
      if (p < 1.25) raf = requestAnimationFrame(frame);
      else { centres.forEach((_, i) => setLetter(i, 0, now)); sweep = null; }
    };

    const run = (dir = 1) => {
      if (sweep || reduce) return;
      measure();
      colour = (colour + 1) % COLOURS;
      sweep = { t0: performance.now(), dir, colour, done: [] };
      raf = requestAnimationFrame(frame);
    };

    const io = new IntersectionObserver(([en]) => {
      inView = en.isIntersecting;
      if (inView && !node.classList.contains('is-in')) {
        node.classList.add('is-in');
        setTimeout(() => run(1), 1100); // after the rise-in
      }
    }, { threshold: 0.25 });
    io.observe(node);
    if (!reduce) timer = setInterval(() => { if (inView && document.visibilityState === 'visible') run(1); }, EVERY_MS);

    const enter = (e) => {
      const r = node.getBoundingClientRect();
      run(e.clientX - r.left < r.width / 2 ? 1 : -1);
    };
    node.addEventListener('pointerenter', enter);
    window.addEventListener('resize', measure);
    return () => {
      io.disconnect(); clearInterval(timer); cancelAnimationFrame(raf);
      node.removeEventListener('pointerenter', enter); window.removeEventListener('resize', measure);
    };
  }, [uid]);

  const chars = WORD.split('');
  return (
    <div className="fw" ref={el} aria-hidden="true">
      <svg className="fw__defs" width="0" height="0" focusable="false">
        <defs>
          {chars.map((_, i) => (
            <g key={i}>
              <filter id={`fw-f-${uid}-${i}`} x="-25%" y="-15%" width="150%" height="130%" colorInterpolationFilters="sRGB">
                <feTurbulence ref={(n) => { turbF.current[i] = n; }} type="fractalNoise" baseFrequency="0.0022 0.009" numOctaves="1" seed={i + 3} result="n" />
                <feColorMatrix in="n" type="matrix" values="1 0 0 0 0  0 .25 0 0 .375  0 0 1 0 0  0 0 0 0 1" result="m" />
                <feDisplacementMap ref={(n) => { dispF.current[i] = n; }} in="SourceGraphic" in2="m" scale="0" xChannelSelector="R" yChannelSelector="G" />
              </filter>
              <filter id={`fw-o-${uid}-${i}`} x="-35%" y="-20%" width="170%" height="140%" colorInterpolationFilters="sRGB">
                <feTurbulence type="fractalNoise" baseFrequency="0.0018 0.007" numOctaves="1" seed={i + 11} result="n" />
                <feColorMatrix in="n" type="matrix" values="1 0 0 0 0  0 .3 0 0 .35  0 0 1 0 0  0 0 0 0 1" result="m" />
                <feDisplacementMap ref={(n) => { dispO.current[i] = n; }} in="SourceGraphic" in2="m" scale="0" xChannelSelector="R" yChannelSelector="G" />
              </filter>
            </g>
          ))}
        </defs>
      </svg>
      <div className="fw__line fw__line--outline">
        {chars.map((ch, i) => <span key={i} ref={(n) => { outCh.current[i] = n; }} className="fw__ch" style={{ '--i': i }}>{ch}</span>)}
      </div>
      <div className="fw__line fw__line--fill">
        {chars.map((ch, i) => <span key={i} ref={(n) => { fillCh.current[i] = n; }} className="fw__ch" data-c="0" style={{ '--i': i }}>{ch}</span>)}
      </div>
    </div>
  );
}
