'use client';
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from 'react';

// Golden globe (three.js, loaded when the section is near the screen): dark ocean, embossed
// gold land, India / UAE / Spain in bright gold. It follows the cursor a little, can be
// dragged, and a click (or pinch / ctrl+wheel) zooms into India, where every client city
// gets its own red pin with the brands' logos popping up. Click again to go back out.
const VIEWS = {
  world: { lat: 27, lng: 38, dist: 4.35, follow: 0.32 },
  india: { lat: 21.5, lng: 78, dist: 2.05, follow: 0.06 },
};

const toVec = (V, lat, lng, r = 1) => {
  const a = (lat * Math.PI) / 180, b = (lng * Math.PI) / 180;
  return new V(Math.cos(a) * Math.sin(b) * r, Math.sin(a) * r, Math.cos(a) * Math.cos(b) * r);
};

const VERT = `
varying vec3 vPos; varying vec3 vN; varying vec3 vV;
void main() {
  vPos = position;
  vN = normalize(normalMatrix * normal);
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vV = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}`;

const FRAG = `
uniform sampler2D land; uniform float time; uniform vec3 ocean; uniform float px;
varying vec3 vPos; varying vec3 vN; varying vec3 vV;
const float PI = 3.14159265;
vec2 uvOf(vec3 p) { p = normalize(p); return vec2(atan(p.x, p.z) / (2.0 * PI) + 0.5, asin(p.y) / PI + 0.5); }
void main() {
  vec2 uv = uvOf(vPos);
  vec2 t = texture2D(land, uv).rg;
  float l = t.r, h = t.g;
  // emboss: compare with a sample toward the light, so coasts get a lit rim and a shadow
  float l2 = texture2D(land, uv + vec2(-px, px * 1.4)).r;
  float edge = l - l2;
  vec3 N = normalize(vN), V = normalize(vV), L = normalize(vec3(0.55, 0.55, 0.65));
  float diff = max(dot(N, L), 0.0);
  float spec = pow(max(dot(reflect(-L, N), V), 0.0), 18.0);
  vec3 sea = ocean * (0.55 + 0.6 * diff) - max(-edge, 0.0) * 0.08;
  vec3 gold = mix(vec3(0.30, 0.22, 0.07), vec3(0.78, 0.58, 0.22), diff);
  gold += spec * vec3(1.0, 0.88, 0.55) * 0.55;
  float pulse = 0.5 + 0.5 * sin(time * 2.0);
  vec3 hot = mix(vec3(1.0, 0.78, 0.22), vec3(1.0, 0.90, 0.45), pulse) * (0.85 + 0.4 * diff) + spec * 0.7;
  gold = mix(gold, hot, h);
  gold += max(edge, 0.0) * vec3(1.0, 0.86, 0.5) * 1.1;
  vec3 col = mix(sea, gold, l);
  float fres = pow(1.0 - max(dot(N, V), 0.0), 3.0);
  col += fres * vec3(0.95, 0.72, 0.30) * 0.45;
  gl_FragColor = vec4(col, 1.0);
}`;

function Pin({ pin, level, index, tick, refFn }) {
  const b = pin.brands[tick % pin.brands.length];
  const many = pin.brands.length > 1;
  // Zoomed into India: every brand of the city at once, as small logo tiles.
  // World view: one logo at a time (India alone has 11).
  const showAll = level === 'india' && many;
  return (
    <div className={`gpin gpin--${level} gpin--${pin.side || 'up'}`} ref={refFn} style={{ '--d': `${index * 0.22}s` }}>
      <div className="gpin__mode">
        <div className="gpin__drop">
          {showAll ? (
            <div className="gpin__bubble gpin__bubble--all">
              <span className="gpin__tiles" style={{ '--cols': Math.min(3, pin.brands.length) }}>
                {pin.brands.map((x, i) => (
                  <span key={x.slug} className={`gpin__tile${x.dark ? ' is-dark' : ''}`} style={{ '--t': `${i * 70}ms` }}>
                    {x.logo ? <img src={x.logo} alt="" width={120} height={40} loading="lazy" decoding="async" /> : <span className="gpin__tile-word">{x.title}</span>}
                  </span>
                ))}
              </span>
              <span className="gpin__city">{pin.name}<em> · {pin.brands.length} brands</em></span>
            </div>
          ) : (
          <div className={`gpin__bubble${b.dark ? ' is-dark' : ''}`}>
            {b.logo
              ? <img key={b.slug} className="gpin__logo" src={b.logo} alt="" width={120} height={40} loading="lazy" decoding="async" />
              : <span key={b.slug} className="gpin__word">{b.title}{b.note ? <small>{b.note}</small> : null}</span>}
            <span className="gpin__city">{pin.name}{many ? <em> · {pin.brands.length} brands</em> : null}</span>
          </div>
          )}
          <svg className="gpin__pin" viewBox="0 0 24 32" width="24" height="32" aria-hidden="true">
            <path d="M12 0C5.4 0 0 5.2 0 11.7 0 20.4 12 32 12 32s12-11.6 12-20.3C24 5.2 18.6 0 12 0z" fill="#e5243b" />
            <circle cx="12" cy="11.5" r="4.6" fill="#fff" />
          </svg>
        </div>
      </div>
      <span className="gpin__pulse" />
    </div>
  );
}

export default function GlobeCanvas({ worldPins = [], cityPins = [] }) {
  const box = useRef(null);
  const canvas = useRef(null);
  const pinEls = useRef({ world: [], india: [] });
  const modeRef = useRef('world');
  const [mode, setMode] = useState('world');
  const [ready, setReady] = useState(false);
  const [tick, setTick] = useState(0);

  const toggle = (next) => {
    const m = next || (modeRef.current === 'world' ? 'india' : 'world');
    modeRef.current = m;
    setMode(m);
  };

  useEffect(() => {
    const t = setInterval(() => setTick((v) => v + 1), 2600);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let cleanup = () => {};
    let started = false;
    const io = new IntersectionObserver(async ([en]) => {
      if (!en.isIntersecting || started) return;
      started = true;
      io.disconnect();
      cleanup = await start();
    }, { rootMargin: '300px 0px' });
    io.observe(el);

    async function start() {
      const { Scene, PerspectiveCamera, WebGLRenderer, Group, Mesh, SphereGeometry, ShaderMaterial, BackSide, Vector3, Color,
        TextureLoader, LinearFilter, SRGBColorSpace, NoColorSpace, BufferGeometry, Line, LineDashedMaterial } = await import('three');
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      const renderer = new WebGLRenderer({ canvas: canvas.current, antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
      renderer.outputColorSpace = SRGBColorSpace;
      const scene = new Scene();
      const camera = new PerspectiveCamera(32, 1, 0.05, 50);
      const globe = new Group();
      globe.rotation.order = 'XYZ';
      scene.add(globe);

      const tex = await new TextureLoader().loadAsync('/globe-land.webp');
      tex.colorSpace = NoColorSpace;
      tex.generateMipmaps = false;
      tex.minFilter = LinearFilter;
      tex.magFilter = LinearFilter;
      const mat = new ShaderMaterial({
        uniforms: { land: { value: tex }, time: { value: 0 }, ocean: { value: new Color('#57543f') }, px: { value: 1.2 / 4096 } },
        vertexShader: VERT, fragmentShader: FRAG,
      });
      globe.add(new Mesh(new SphereGeometry(1, 128, 96), mat));

      // warm halo
      scene.add(new Mesh(new SphereGeometry(1.12, 64, 48), new ShaderMaterial({
        side: BackSide, transparent: true, depthWrite: false,
        uniforms: { c: { value: new Color('#e3a93a') } },
        vertexShader: 'varying vec3 vN; void main(){ vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
        fragmentShader: 'uniform vec3 c; varying vec3 vN; void main(){ float i = clamp(pow(0.6 + dot(vN, vec3(0.0,0.0,1.0)), 4.0), 0.0, 1.0); gl_FragColor = vec4(c, i * 0.42); }',
      })));

      // gold arcs from Jaipur to every other place we have clients
      const jaipur = cityPins.find((c) => c.key === 'jaipur') || cityPins[0];
      const ends = [...worldPins.filter((p) => p.key !== 'in'), ...cityPins.filter((c) => c !== jaipur)];
      const arcs = ends.map((p) => {
        const a = toVec(Vector3, jaipur.lat, jaipur.lng).normalize();
        const b = toVec(Vector3, p.lat, p.lng).normalize();
        const far = a.angleTo(b);
        const pts = [];
        for (let k = 0; k <= 64; k++) {
          const t = k / 64;
          pts.push(a.clone().lerp(b, t).normalize().multiplyScalar(1.003 + Math.sin(Math.PI * t) * (0.04 + far * 0.18)));
        }
        const ln = new Line(new BufferGeometry().setFromPoints(pts), new LineDashedMaterial({ color: '#ffd56a', dashSize: 0.02, gapSize: 0.014, transparent: true, opacity: 0.95 }));
        ln.computeLineDistances();
        globe.add(ln);
        return ln;
      });

      const anchors = {
        world: worldPins.map((p) => toVec(Vector3, p.lat, p.lng, 1.0)),
        india: cityPins.map((p) => toVec(Vector3, p.lat, p.lng, 1.0)),
      };

      const resize = () => {
        const w = el.clientWidth, h = el.clientHeight || w;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(el);

      // pointer: follow the cursor, drag to turn, click to zoom
      let mx = 0, my = 0, dragging = false, moved = 0, lx = 0, ly = 0, dragY = 0, dragX = 0;
      const onMove = (e) => {
        const r = el.getBoundingClientRect();
        mx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (r.width / 2)));
        my = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / (r.height / 2)));
        if (!dragging) return;
        moved += Math.abs(e.clientX - lx) + Math.abs(e.clientY - ly);
        dragY += (e.clientX - lx) * 0.005; dragX += (e.clientY - ly) * 0.004;
        dragX = Math.max(-0.6, Math.min(0.6, dragX));
        lx = e.clientX; ly = e.clientY;
      };
      const onDown = (e) => {
        if (e.target.closest?.('.globe__guide')) return;
        dragging = true; moved = 0; lx = e.clientX; ly = e.clientY; el.classList.add('is-drag');
      };
      const onUp = () => {
        if (!dragging) return;
        dragging = false; el.classList.remove('is-drag');
        if (moved < 6) toggle();
      };
      const onWheel = (e) => {
        if (!e.ctrlKey) return; // plain wheel scrolls the page; pinch / ctrl+wheel zooms
        e.preventDefault();
        toggle(e.deltaY < 0 ? 'india' : 'world');
      };
      window.addEventListener('pointermove', onMove, { passive: true });
      el.addEventListener('pointerdown', onDown);
      window.addEventListener('pointerup', onUp);
      el.addEventListener('wheel', onWheel, { passive: false });

      // animation: a spin-in to the world view, then ease toward whichever view is chosen
      const cur = { lat: VIEWS.world.lat, lng: VIEWS.world.lng - (reduce ? 0 : 140), dist: reduce ? VIEWS.world.dist : 5.4 };
      let fx = 0, fy = 0, raf = 0, visible = true, dropped = false;
      const t0 = performance.now();
      const vio = new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible && !raf) raf = requestAnimationFrame(frame); });
      vio.observe(el);
      const tmp = new Vector3(), toCam = new Vector3();

      function frame(now) {
        raf = 0;
        const v = VIEWS[modeRef.current];
        const k = reduce ? 1 : 0.045;
        cur.lat += (v.lat - cur.lat) * k;
        cur.lng += (v.lng - cur.lng) * k;
        // small screens: zoom in a little less so the city bubbles have room
        const dist = modeRef.current === 'india' && el.clientWidth < 520 ? v.dist + 0.45 : v.dist;
        cur.dist += (dist - cur.dist) * k;
        if (!dragging) { dragY *= 0.96; dragX *= 0.96; }
        fx += ((reduce ? 0 : mx * v.follow) - fx) * 0.05;
        fy += ((reduce ? 0 : my * v.follow * 0.55) - fy) * 0.05;
        const sway = reduce ? 0 : Math.sin(((now - t0) / 1000) * 0.3) * 0.05;
        globe.rotation.y = -(cur.lng * Math.PI) / 180 + fx + dragY + sway * (modeRef.current === 'world' ? 1 : 0.2);
        globe.rotation.x = (cur.lat * Math.PI) / 180 + fy + dragX;
        camera.position.set(0, 0, cur.dist);
        mat.uniforms.time.value = (now - t0) / 1000;
        arcs.forEach((a) => { a.material.dashOffset -= 0.0012; });
        renderer.render(scene, camera);

        const w = el.clientWidth, h = el.clientHeight;
        globe.updateMatrixWorld();
        ['world', 'india'].forEach((lvl) => {
          anchors[lvl].forEach((a, i) => {
            const pin = pinEls.current[lvl][i];
            if (!pin) return;
            tmp.copy(a).applyMatrix4(globe.matrixWorld);
            toCam.copy(camera.position).sub(tmp).normalize();
            const facing = tmp.clone().normalize().dot(toCam);
            tmp.project(camera);
            const x = ((tmp.x + 1) / 2) * w, y = ((1 - tmp.y) / 2) * h;
            const inside = x > -40 && x < w + 40 && y > -40 && y < h + 60;
            pin.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
            pin.style.opacity = !inside ? '0' : facing > 0.2 ? '1' : facing > 0 ? String(facing / 0.2) : '0';
          });
        });
        if (!dropped && Math.abs(cur.lng - VIEWS.world.lng) < 8) { dropped = true; setReady(true); }
        if (visible) raf = requestAnimationFrame(frame);
      }
      raf = requestAnimationFrame(frame);

      return () => {
        cancelAnimationFrame(raf); ro.disconnect(); vio.disconnect();
        window.removeEventListener('pointermove', onMove);
        el.removeEventListener('pointerdown', onDown);
        window.removeEventListener('pointerup', onUp);
        el.removeEventListener('wheel', onWheel);
        renderer.dispose(); tex.dispose();
      };
    }
    return () => { io.disconnect(); cleanup(); };
  }, [worldPins, cityPins]);

  return (
    <div className={`globe${ready ? ' is-ready' : ''}${mode === 'india' ? ' is-india' : ''}`} ref={box}>
      <canvas ref={canvas} className="globe__canvas" role="img" aria-label="Golden globe showing where our clients are: India, Dubai and Spain" />
      <div className="globe__pins" aria-hidden="true">
        {worldPins.map((p, i) => <Pin key={`w-${p.key}`} pin={p} level="world" index={i} tick={tick} refFn={(n) => { pinEls.current.world[i] = n; }} />)}
        {cityPins.map((p, i) => <Pin key={`c-${p.key}`} pin={p} level="india" index={i} tick={tick} refFn={(n) => { pinEls.current.india[i] = n; }} />)}
      </div>
      <button type="button" className="globe__guide" onClick={() => toggle()} aria-pressed={mode === 'india'}>
        {mode === 'world'
          ? <><span className="globe__guide-dot" aria-hidden="true" /> Click to zoom into India</>
          : <>← Back to the world</>}
      </button>
    </div>
  );
}
