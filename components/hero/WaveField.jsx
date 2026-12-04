'use client';
import { useEffect, useRef } from 'react';

// A calm three.js "ocean of dots" behind the hero ring: a grid of points rolling in slow waves,
// tinted lime → violet, with a soft ripple that follows the cursor. Pauses when off screen or
// in a background tab; a single still frame for reduced motion.
export default function WaveField({ className = '' }) {
  const host = useRef(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return undefined;
    let disposed = false;
    let cleanup = () => {};

    // Start after the page has loaded and the browser is idle, so the wave never
    // competes with the first paint or the first tap.
    const idle = () => new Promise((resolve) => {
      const go = () => (window.requestIdleCallback || ((cb) => setTimeout(cb, 300)))(resolve, { timeout: 3000 });
      if (document.readyState === 'complete') setTimeout(go, 600); else window.addEventListener('load', () => setTimeout(go, 600), { once: true });
    });
    (async () => {
      await idle();
      if (disposed) return;
      const THREE = await import('three');
      if (disposed) return;
      const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const small = window.innerWidth < 700;
      const COLS = small ? 70 : 170;
      const ROWS = small ? 40 : 80;

      const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: 'low-power' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
      el.appendChild(renderer.domElement);
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
      camera.position.set(0, 2.6, 7);
      camera.lookAt(0, 0.2, -2);

      const count = COLS * ROWS;
      const pos = new Float32Array(count * 3);
      let i = 0;
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          pos[i++] = (c / (COLS - 1) - 0.5) * 22;
          pos[i++] = 0;
          pos[i++] = (r / (ROWS - 1) - 0.5) * 12 - 2;
        }
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));

      const uniforms = {
        uTime: { value: 0 },
        uMouse: { value: new THREE.Vector2(9, 9) },
        uDark: { value: 0 },
        uPix: { value: renderer.getPixelRatio() },
        uFade: { value: 0 },
      };
      const mat = new THREE.ShaderMaterial({
        uniforms,
        transparent: true,
        depthWrite: false,
        vertexShader: `
          uniform float uTime; uniform vec2 uMouse; uniform float uPix;
          varying float vH; varying float vX; varying float vZ;
          void main() {
            vec3 p = position;
            float w = sin(p.x * 0.45 + uTime * 0.55) * 0.35
                    + cos(p.z * 0.6 + uTime * 0.4) * 0.28
                    + sin((p.x + p.z) * 0.25 + uTime * 0.3) * 0.22;
            float d = distance(p.xz, uMouse);
            w += sin(d * 2.2 - uTime * 2.4) * 0.22 * exp(-d * 0.45);
            p.y = w;
            vH = w; vX = position.x / 22.0 + 0.5; vZ = position.z;
            vec4 mv = modelViewMatrix * vec4(p, 1.0);
            gl_Position = projectionMatrix * mv;
            gl_PointSize = (3.2 + w * 2.2) * uPix * (10.0 / -mv.z);
          }`,
        fragmentShader: `
          uniform float uDark; uniform float uFade;
          varying float vH; varying float vX; varying float vZ;
          void main() {
            vec2 c = gl_PointCoord - 0.5;
            float r = length(c);
            if (r > 0.5) discard;
            float soft = smoothstep(0.5, 0.0, r);
            vec3 lime = mix(vec3(0.36, 0.42, 0.18), vec3(0.85, 1.0, 0.21), uDark);
            vec3 violet = mix(vec3(0.45, 0.38, 0.62), vec3(0.65, 0.55, 1.0), uDark);
            vec3 col = mix(lime, violet, smoothstep(0.15, 0.85, vX));
            float depth = smoothstep(-8.0, 3.0, vZ);           // far rows fade out
            float a = soft * clamp(0.55 + vH * 0.7, 0.2, 1.0) * depth * mix(0.55, 1.0, uDark) * uFade;
            gl_FragColor = vec4(col, a);
          }`,
      });
      const points = new THREE.Points(geo, mat);
      scene.add(points);

      const readTheme = () => { uniforms.uDark.value = document.documentElement.dataset.theme === 'dark' ? 1 : 0; };
      readTheme();
      const themeObs = new MutationObserver(readTheme);
      themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

      const size = () => {
        const w = el.clientWidth || 1;
        const h = el.clientHeight || 1;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      size();
      const ro = new ResizeObserver(size);
      ro.observe(el);

      // Cursor → a point on the wave plane (y = 0).
      const ray = new THREE.Raycaster();
      const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
      const hit = new THREE.Vector3();
      const target = new THREE.Vector2(9, 9);
      const onMove = (e) => {
        const r = el.getBoundingClientRect();
        const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
        const ny = -((e.clientY - r.top) / r.height) * 2 + 1;
        ray.setFromCamera({ x: nx, y: ny }, camera);
        if (ray.ray.intersectPlane(plane, hit)) target.set(hit.x, hit.z);
      };
      window.addEventListener('pointermove', onMove, { passive: true });

      let raf = 0;
      let visible = true;
      let last = performance.now();
      const frame = (now) => {
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        uniforms.uTime.value += dt;
        uniforms.uFade.value = Math.min(1, uniforms.uFade.value + dt * 0.6);
        uniforms.uMouse.value.lerp(target, 0.06);
        points.rotation.y = Math.sin(uniforms.uTime.value * 0.05) * 0.06;
        renderer.render(scene, camera);
        raf = visible && !document.hidden ? requestAnimationFrame(frame) : 0;
      };
      const wake = () => { if (!raf && visible && !document.hidden && !still) { last = performance.now(); raf = requestAnimationFrame(frame); } };
      const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; wake(); });
      io.observe(el);
      document.addEventListener('visibilitychange', wake);

      if (still) { uniforms.uFade.value = 1; uniforms.uTime.value = 2; renderer.render(scene, camera); } else wake();

      cleanup = () => {
        cancelAnimationFrame(raf);
        io.disconnect(); ro.disconnect(); themeObs.disconnect();
        window.removeEventListener('pointermove', onMove);
        document.removeEventListener('visibilitychange', wake);
        geo.dispose(); mat.dispose(); renderer.dispose();
        renderer.domElement.remove();
      };
    })().catch(() => {});

    return () => { disposed = true; cleanup(); };
  }, []);

  return <div ref={host} className={`wavefield ${className}`} aria-hidden="true" />;
}
