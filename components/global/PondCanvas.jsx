'use client';
import { useEffect, useRef } from 'react';

// A calm koi pond seen from above, drawn live in a WebGL shader: clear water with moving light
// caustics over pebbles, lily pads with a lotus, and koi circling slowly. No video file to load.
// Renders only while on screen; falls back to a plain water gradient without WebGL.
const FRAG = `
precision mediump float;
uniform vec2 R; uniform float T;
#define TAU 6.28318530718
float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
  return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
float caustic(vec2 uv, float t){
  vec2 p = mod(uv * TAU * 1.6, TAU) - 250.; vec2 i = p; float c = 1.;
  for (int k = 0; k < 4; k++) { float tt = t * (1. - 3.5 / float(k + 1));
    i = p + vec2(cos(tt - i.x) + sin(tt + i.y), sin(tt - i.y) + cos(tt + i.x));
    c += 1. / length(vec2(p.x / (sin(i.x + tt) / .005), p.y / (cos(i.y + tt) / .005))); }
  c /= 4.; c = 1.17 - pow(c, 1.4); return pow(abs(c), 8.);
}
vec2 koiPos(float id, float t){
  float r = .17 + .05 * sin(id * 2.1); float w = .2 + .025 * id; float a = t * w + id * 1.26;
  return vec2(cos(a), sin(a) * .82) * r + vec2(.03 * sin(t * .7 + id), .02 * cos(t * .9 + id));
}
// distance to a koi body: a chain of circles along its recent path, thick behind the head
float koi(vec2 uv, float id, float t, out float patch){
  float d = 1e3; patch = 0.;
  for (int j = 0; j < 10; j++) { float fj = float(j);
    vec2 c = koiPos(id, t - fj * .3);
    float rr = .024 * (1. - pow(fj / 10., 1.3) * .82) * (j == 0 ? .82 : 1.);
    float dj = length(uv - c) - rr;
    if (dj < d) { d = dj; patch = step(.55, h(vec2(floor(fj / 2.), id + 1.7))); }
  }
  // tail fin, flicking
  vec2 a = koiPos(id, t - 2.7), b = koiPos(id, t - 3.3);
  vec2 dir = normalize(b - a); vec2 q = uv - b; vec2 qq = vec2(dot(q, dir), dot(q, vec2(-dir.y, dir.x)));
  qq.y += .006 * sin(t * 7. + id);
  float tail = length(qq * vec2(1.6, .9)) - .016;
  d = min(d, tail);
  // two side fins near the head
  vec2 f0 = koiPos(id, t - .45), f1 = koiPos(id, t - .75); vec2 fd = normalize(f0 - f1); vec2 fn = vec2(-fd.y, fd.x);
  d = min(d, length((uv - f0 - fn * .022) * vec2(1., 1.)) - .009);
  d = min(d, length((uv - f0 + fn * .022) * vec2(1., 1.)) - .009);
  return d;
}
float pad(vec2 uv, vec2 c, float r, float rot){
  vec2 q = uv - c; float d = length(q) - r;
  float a = atan(q.y, q.x) + rot; float notch = abs(mod(a + 3.14159, TAU) - 3.14159);
  if (notch < .22 && length(q) < r + .01) d = max(d, .004);
  return d;
}
void main(){
  vec2 uv = (gl_FragCoord.xy - .5 * R) / R.y;
  float t = T;
  // pebbles under the water, gently bent by ripples
  vec2 wv = uv + .006 * vec2(sin(uv.y * 30. + t * 1.3), cos(uv.x * 28. - t * 1.1));
  float peb = n(wv * 22.) * .6 + n(wv * 7.) * .4;
  vec3 deep = vec3(.22, .55, .55), shallow = vec3(.55, .8, .74);
  vec3 col = mix(deep, shallow, smoothstep(.2, .9, peb));
  col *= .85 + .15 * smoothstep(.45, .75, n(wv * 40.));
  // soft depth: darker towards the middle
  col *= 1. - .18 * smoothstep(.55, 0., length(uv));
  // koi shadows on the floor
  for (int i = 0; i < 5; i++) { float pt; float ds = koi(uv - vec2(.018, -.026), float(i), t, pt); col *= 1. - .35 * smoothstep(.012, -.004, ds); }
  // light caustics
  col += vec3(.75, .95, .9) * caustic(wv * .9 + vec2(t * .01, 0.), t * .45) * .55;
  // koi
  for (int i = 0; i < 5; i++) { float fi = float(i); float pt; float d = koi(uv, fi, t, pt);
    vec3 base = mix(vec3(.93, .36, .16), vec3(.86, .12, .1), step(3.5, fi));
    if (i == 2) base = vec3(.98, .78, .22);
    vec3 kc = mix(base, vec3(.97, .95, .9), pt * .85);
    float m = smoothstep(.003, -.002, d);
    kc *= .9 + .25 * smoothstep(0., -.02, d);
    col = mix(col, kc, m * .96); }
  // lily pads and their shadows
  vec2 P[5]; P[0] = vec2(-.3, .38); P[1] = vec2(-.36, .12); P[2] = vec2(.3, -.36); P[3] = vec2(.28, .4); P[4] = vec2(-.27, -.42);
  float S[5]; S[0] = .075; S[1] = .05; S[2] = .085; S[3] = .055; S[4] = .06;
  for (int i = 0; i < 5; i++) { float fi = float(i);
    vec2 c = P[i] + .004 * vec2(sin(t * .6 + fi), cos(t * .5 + fi));
    float sd = pad(uv - vec2(.014, -.02), c, S[i], fi);
    col *= 1. - .3 * smoothstep(.01, -.004, sd);
    float d = pad(uv, c, S[i], fi);
    vec3 g = mix(vec3(.33, .55, .22), vec3(.48, .7, .3), smoothstep(-S[i], 0., d));
    float veins = smoothstep(.02, 0., abs(sin(atan(uv.y - c.y, uv.x - c.x) * 9.))) * smoothstep(0., -S[i] * .3, d);
    g *= 1. - .12 * veins;
    col = mix(col, g, smoothstep(.002, -.002, d)); }
  // a lotus on one pad
  vec2 lc = P[3] + vec2(.012, .008); float la = atan(uv.y - lc.y, uv.x - lc.x);
  float lr = length(uv - lc); float petals = .028 + .008 * cos(la * 8. + .3);
  col = mix(col, mix(vec3(1., .92, .95), vec3(1., .75, .85), smoothstep(0., .03, lr)), smoothstep(.002, -.002, lr - petals));
  col = mix(col, vec3(1., .86, .3), smoothstep(.009, .005, lr));
  // vignette
  col *= 1. - .25 * smoothstep(.45, 1.05, length(uv * vec2(.8, 1.)));
  gl_FragColor = vec4(col, 1.);
}`;

const VERT = 'attribute vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }';

export default function PondCanvas({ className = '' }) {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return undefined;
    const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' });
    if (!gl) return undefined;
    const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const prog = gl.createProgram();
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return undefined;
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'p');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const uR = gl.getUniformLocation(prog, 'R');
    const uT = gl.getUniformLocation(prog, 'T');
    canvas.classList.add('is-live');

    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    let raf = 0; let visible = false; const t0 = performance.now();
    const size = () => {
      // keep the shader cheap on a full-width stage: about one million pixels at most
      const area = Math.max(1, canvas.clientWidth * canvas.clientHeight);
      const dpr = Math.min(1.25, window.devicePixelRatio || 1, Math.sqrt(1.0e6 / area));
      const w = Math.max(1, Math.round(canvas.clientWidth * dpr)); const h = Math.max(1, Math.round(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; gl.viewport(0, 0, w, h); }
    };
    const draw = (now) => {
      size();
      gl.uniform2f(uR, canvas.width, canvas.height);
      gl.uniform1f(uT, reduce ? 8 : (now - t0) / 1000 + 8);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      if (visible && !reduce) raf = requestAnimationFrame(draw);
    };
    const io = new IntersectionObserver(([e]) => {
      const was = visible; visible = e.isIntersecting;
      if (visible && !was) raf = requestAnimationFrame(draw);
    }, { threshold: 0.05 });
    io.observe(canvas);
    return () => { cancelAnimationFrame(raf); io.disconnect(); };
  }, []);
  return <canvas ref={ref} className={`pond ${className}`} aria-hidden="true" />;
}
