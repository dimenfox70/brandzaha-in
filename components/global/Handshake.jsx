'use client';
import { useEffect, useRef, useState } from 'react';
import ContactForm from '@/components/ContactForm';

// The filmed koi pond (seamless 7 s loop, no sound). Phones get a lighter portrait crop.
const POND = {
  wide: { src: '/media/pond-1600.mp4', poster: '/media/pond-poster.webp' },
  tall: { src: '/media/pond-m.mp4', poster: '/media/pond-poster-m.webp' },
};

// The one closing call to action on brandzaha.in. Two halftone hands made of dots reach for a
// "Shake on it" button. Press it and the hands dissolve fingertip-first and pour into the
// button, which fills; then the section mists over and clears onto a full-width koi pond with the
// enquiry form floating on frosted glass. The hands are drawn once (shaded) on a hidden canvas
// and turned into dots. The pond video starts playing as soon as the shake begins, so it is already
// moving when the mist lifts (no blank frame).
const HAND = 'M-20 74 C40 66 100 60 150 57 C176 55 196 50 212 43 C224 35 238 20 250 12 C262 4 278 10 272 25 C266 39 255 52 247 62 C282 60 322 58 360 62 C377 64 381 77 366 79 C340 80 312 81 291 83 C320 85 350 87 370 91 C386 94 385 107 368 107 C341 107 313 107 292 107 C318 110 344 114 360 119 C373 122 371 134 356 133 C334 132 311 131 290 131 C311 136 330 140 341 145 C352 150 345 160 332 157 C310 154 281 152 255 151 C228 150 200 150 175 147 C130 146 70 148 -20 152 Z';
const FINGERS = [[62, 83], [83, 107], [107, 131], [131, 157]];

// draw a shaded hand (400 × 200 units) on a hidden canvas; returns a tone lookup
function handTone() {
  const S = 3; const W = 400 * S; const H = 200 * S;
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d', { willReadFrequently: true });
  g.scale(S, S);
  const p = new Path2D(HAND);
  let gr = g.createLinearGradient(0, 40, 0, 160); gr.addColorStop(0, '#d9d9d9'); gr.addColorStop(1, '#4d4d4d');
  g.fillStyle = gr; g.fill(p);
  g.save(); g.clip(p);
  // forearm: a soft cylinder
  gr = g.createLinearGradient(0, 60, 0, 155); gr.addColorStop(0, 'rgba(255,255,255,.55)'); gr.addColorStop(.45, 'rgba(255,255,255,0)'); gr.addColorStop(1, 'rgba(0,0,0,.45)');
  g.fillStyle = gr; g.fillRect(-20, 50, 200, 110);
  // back of the hand catches the light
  gr = g.createRadialGradient(205, 82, 4, 205, 82, 80); gr.addColorStop(0, 'rgba(255,255,255,.7)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(120, 30, 180, 130);
  // thumb
  gr = g.createLinearGradient(235, 15, 265, 55); gr.addColorStop(0, 'rgba(255,255,255,.6)'); gr.addColorStop(1, 'rgba(0,0,0,.35)');
  g.fillStyle = gr; g.fillRect(205, 0, 80, 70);
  // each finger is a little cylinder: light on top, dark underneath
  FINGERS.forEach(([a, b], i) => {
    gr = g.createLinearGradient(0, a, 0, b);
    gr.addColorStop(0, 'rgba(255,255,255,.55)'); gr.addColorStop(.45, 'rgba(255,255,255,.05)'); gr.addColorStop(1, `rgba(0,0,0,${0.35 + i * 0.06})`);
    g.fillStyle = gr; g.fillRect(232, a, 170, b - a);
  });
  // creases and the wrist
  g.strokeStyle = 'rgba(0,0,0,.55)'; g.lineWidth = 2.4; g.lineCap = 'round';
  [[291, 83, 248, 88], [292, 107, 250, 109], [290, 131, 252, 131]].forEach(([x1, y1, x2, y2]) => { g.beginPath(); g.moveTo(x1, y1); g.quadraticCurveTo((x1 + x2) / 2, y1 + 2, x2, y2); g.stroke(); });
  g.beginPath(); g.moveTo(247, 62); g.quadraticCurveTo(228, 76, 216, 94); g.stroke();
  g.lineWidth = 1.6; g.strokeStyle = 'rgba(0,0,0,.3)'; g.beginPath(); g.moveTo(150, 58); g.quadraticCurveTo(144, 100, 150, 147); g.stroke();
  // a darker rim so the outline reads
  g.lineWidth = 5; g.strokeStyle = 'rgba(0,0,0,.35)'; g.stroke(p);
  g.restore();

  const img = g.getImageData(0, 0, W, H).data;
  // tone at a point in hand units: null outside the hand, else 0 (light) … 1 (dark)
  return (x, y) => {
    if (x < 0 || y < 0 || x >= 400 || y >= 200) return null;
    const i = (Math.floor(y * S) * W + Math.floor(x * S)) * 4;
    if (img[i + 3] < 140) return null;
    return 1 - (img[i] * 0.3 + img[i + 1] * 0.59 + img[i + 2] * 0.11) / 255;
  };
}

const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

export default function Handshake({ title, text, formName = 'Enquiry', pageUrl = '/', wa, email }) {
  const [phase, setPhase] = useState('idle'); // idle → pour → done
  const [open, setOpen] = useState(false); // after the deal: the hands step aside and the form takes their place
  const [pond, setPond] = useState(null); // which pond clip to load; set early so it is ready before it shows
  const video = useRef(null);
  const root = useRef(null);
  const loadPond = () => setPond((p) => p || (window.matchMedia('(max-width: 899px)').matches ? POND.tall : POND.wide));
  const intro = useRef(null);
  const canvas = useRef(null);
  const btn = useRef(null);
  const panel = useRef(null);
  const anim = useRef({ start: 0, settled: 0 });
  const phaseRef = useRef('idle');

  useEffect(() => { phaseRef.current = phase; }, [phase]);

  // links to #book-cta (e.g. from the e-commerce hero) open the form straight away
  useEffect(() => {
    const fromHash = () => { if (window.location.hash === '#book-cta') { loadPond(); setPhase('done'); setOpen(true); } };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
  }, []);

  useEffect(() => {
    const cv = canvas.current; const box = intro.current;
    if (!cv || !box) return undefined;
    const ctx = cv.getContext('2d');
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const tone = handTone();
    let W = 0; let H = 0; let dpr = 1; let hw = 400; let cx = 0; let cy = 0; let bw = 0; let bh = 0;
    let parts = [];
    const layout = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      W = box.clientWidth; H = box.clientHeight;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      const b = btn.current.getBoundingClientRect(); const r = box.getBoundingClientRect();
      cx = b.left - r.left + b.width / 2; cy = b.top - r.top + b.height / 2; bw = b.width; bh = b.height;
      hw = Math.min(520, Math.max(160, W * (W < 700 ? 0.44 : 0.34)));
      const sc = hw / 400; const gap = W < 700 ? -hw * 0.24 : -hw * 0.06;
      parts = [];
      // an even screen-space dot grid (hex), sampled from the shaded hand
      const G = W < 700 ? 5 : 6.2; const sy = sc * 1.18;
      [1, -1].forEach((side) => {
        for (let y = cy - 100 * sy, row = 0; y < cy + 100 * sy; y += G * 0.87, row += 1) {
          for (let xs = 0; xs < hw + gap + 40; xs += G) {
            const x = xs + (row % 2 ? G / 2 : 0);
            const hx = (x - gap) / sc; const hy = (y - cy) / sy + 100;
            const k = tone(hx, hy);
            if (k === null) continue;
            parts.push({ x0: side === 1 ? x : W - x, y0: y, r: G * 0.46 * (0.12 + 0.88 * k), side, u: hx / 400, sd: Math.random() });
          }
        }
      });
    };
    layout();
    const ro = new ResizeObserver(() => { if (phaseRef.current === 'idle') layout(); });
    ro.observe(box);

    const colour = () => (document.documentElement.dataset.theme === 'dark' ? '#c9f05a' : '#2f5a22');
    let raf = 0; let visible = false;
    const draw = (now) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      const ink = colour();
      const ph = phaseRef.current; const a = anim.current;
      const sway = reduce ? 0 : Math.sin(now / 900) * 6;
      let arrived = 0;
      ctx.fillStyle = ink;
      ctx.beginPath();
      for (const p of parts) {
        if (ph === 'done' && !a.start) break;
        let x = p.x0 + sway * p.side; let y = p.y0; let r = p.r;
        if (ph !== 'idle' && a.start) {
          const delay = (1 - p.u) * 900 + p.sd * 140;
          const t = Math.min(1, Math.max(0, (now - a.start - delay) / 750));
          if (t >= 1) { arrived += 1; continue; }
          if (t > 0) {
            const e = ease(t);
            const mx = (p.x0 + cx) / 2; const my = Math.min(p.y0, cy) - 40 - p.sd * 70;
            x = (1 - e) * (1 - e) * p.x0 + 2 * (1 - e) * e * mx + e * e * (cx + (p.sd - 0.5) * bw * 0.6);
            y = (1 - e) * (1 - e) * p.y0 + 2 * (1 - e) * e * my + e * e * (cy + (p.sd - 0.5) * bh * 0.4);
            r *= 1 - 0.45 * e;
          }
        }
        ctx.moveTo(x + r, y); ctx.arc(x, y, r, 0, Math.PI * 2);
      }
      ctx.fill();

      if (ph !== 'idle' && a.start) {
        const fill = arrived / parts.length;
        btn.current?.style.setProperty('--fill', fill.toFixed(3));
        if (fill > 0.985 && !a.settled) {
          a.settled = now;
          btn.current?.classList.add('is-settled');
          setTimeout(() => setPhase('done'), 700);
        }
      }
      // ripples across a dot grid once the button has filled
      if (a.settled) {
        const t = (now - a.settled) / 1500;
        if (t < 1.4) {
          const G = 18;
          for (let gy = G / 2; gy < H; gy += G) {
            for (let gx = G / 2; gx < W; gx += G) {
              const d = Math.hypot(gx - cx, gy - cy);
              let al = 0;
              [0, 0.28].forEach((off) => {
                const R = (t - off) * Math.max(W, H) * 0.9;
                if (R > 0) al += Math.exp(-(((d - R) / 26) ** 2)) * (1 - Math.min(1, t - off));
              });
              if (al > 0.02) { ctx.globalAlpha = Math.min(0.6, al * 0.6); ctx.beginPath(); ctx.arc(gx, gy, 1.7, 0, Math.PI * 2); ctx.fill(); }
            }
          }
          ctx.globalAlpha = 1;
        }
      }
      const busy = a.start && (!a.settled || now - a.settled < 2200);
      if ((visible && !reduce) || busy) raf = requestAnimationFrame(draw);
    };
    const io = new IntersectionObserver(([e]) => {
      const was = visible; visible = e.isIntersecting;
      if (visible && !was) { cancelAnimationFrame(raf); raf = requestAnimationFrame(draw); }
    }, { threshold: 0.05 });
    io.observe(box);
    raf = requestAnimationFrame(draw);
    anim.current.kick = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(draw); };
    return () => { cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); };
  }, []);

  const start = () => {
    if (phase !== 'idle') return;
    loadPond();
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) { setPhase('done'); setOpen(true); return; }
    anim.current.start = performance.now();
    setPhase('pour');
    anim.current.kick?.();
  };

  useEffect(() => {
    if (phase !== 'done') return undefined;
    btn.current?.classList.add('is-settled');
    btn.current?.style.setProperty('--fill', '1');
    // let "✓ It's a deal" land for a moment, then swap the hands for the form
    const t = setTimeout(() => setOpen(true), 900);
    return () => clearTimeout(t);
  }, [phase]);

  // start downloading the pond while the visitor scrolls towards this section
  useEffect(() => {
    const el = root.current;
    if (!el || !('IntersectionObserver' in window)) { loadPond(); return undefined; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { loadPond(); io.disconnect(); } }, { rootMargin: '900px 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // the pond plays from the moment the hands start pouring, so it is already moving when the mist lifts
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (phase !== 'idle') v.play?.().catch(() => {});
  }, [phase, pond]);

  useEffect(() => {
    if (!open) return undefined;
    const t = setTimeout(() => {
      const r = panel.current?.getBoundingClientRect();
      if (r && (r.top < 0 || r.bottom > window.innerHeight)) panel.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      panel.current?.querySelector('input:not([type=hidden]):not([tabindex="-1"]), textarea')?.focus({ preventScroll: true });
    }, 1300);
    return () => clearTimeout(t);
  }, [open]);

  return (
    <section ref={root} className={`section hs hs--${phase}${open ? ' hs--open' : ''}`} aria-labelledby="book-cta">
      <div className="hs__layers">
        <div className="hs__intro" ref={intro} {...(open ? { inert: '' } : {})}>
          <canvas ref={canvas} className="hs__canvas" aria-hidden="true" />
          <p className="eyebrow">Free plan &amp; quote</p>
          <h2 className="hs__title" id="book-cta">{title}</h2>
          <p className="hs__text">{text}</p>
          <div className="hs__row">
            <button type="button" ref={btn} className="hs__btn" onClick={start} aria-expanded={open} aria-controls="hs-panel">
              <span className="hs__btn-fill" aria-hidden="true" />
              <span className="hs__btn-label">{phase === 'done' ? <>✓ It’s a deal</> : <>Shake on it <span aria-hidden="true">→</span></>}</span>
            </button>
          </div>
          <p className="hs__alt">or <a href={wa} target="_blank" rel="noopener noreferrer">WhatsApp us</a> · <a href={`mailto:${email}`}>{email}</a></p>
        </div>

        <div className="hs__stage" id="hs-panel" ref={panel} {...(open ? {} : { inert: '', 'aria-hidden': 'true' })}>
          <div className={`hs__pond${pond ? ' is-ready' : ''}`} aria-hidden="true">
            {pond && (
              <video ref={video} className="hs__pond-media" src={pond.src} poster={pond.poster} muted loop playsInline preload="auto" disablePictureInPicture tabIndex={-1} />
            )}
          </div>
          <div className="hs__fog" aria-hidden="true" />
          <p className="hs__note">Take a breath.<br />We’ll take it from here.</p>
          <div className="hs__glass">
            <p className="hs__form-deal">✓ It’s a deal</p>
            <h3 className="hs__form-title">Tell us about your project</h3>
            <p className="hs__form-sub">Reply within one business day, with a plan and a quote.</p>
            <div className="hs__form"><ContactForm variant="short" formName={formName} pageUrl={pageUrl} /></div>
          </div>
        </div>
      </div>
    </section>
  );
}
