// One field of points in the picture panel. It re-forms for whatever is being read or pointed at. No library: plain WebGL2.
// Each scene is a buffer of vec4 (x, y, z, kind); the vertex shader moves the points and blends two scenes.
{
const canvas = document.getElementById('cloud');
const gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false });
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const api = window.cloud = { route() {}, tune() {}, show() {}, view: 1 };

if (!gl) document.documentElement.classList.add('nogl');
else {
const N = innerWidth < 900 ? 14000 : 26000;
const R = Math.random, TAU = Math.PI * 2;
const gauss = () => (R() + R() + R() + R() - 2) * .87;

/* ---------- shapes ---------- */

// Half-width of the Mole Antonelliana at height h (0 to 1)
const mole = h => h < .17 ? .27 : h < .2 ? .285 : h < .33 ? .232 : h < .36 ? .245
  : h < .64 ? .052 + .175 * Math.pow(1 - Math.pow((h - .36) / .28, 1.75), .8)
  : h < .66 ? .078 : h < .73 ? .05 : h < .75 ? .06 : h < .79 ? .034 : .024 * (1 - (h - .79) / .21) + .003;

function molePoint(size, cx, cy, cz) {
  let h, w;
  do { h = R(); w = mole(h) } while (R() > w * 3.1 + .16);
  h = Math.round(h * 170) / 170; w = mole(h);
  if (h > .975 && R() < .6) { // star on the spire
    const a = Math.floor(R() * 5) * TAU / 5, r = R() * .03;
    return [cx + Math.cos(a) * r * size, cy + (.99 * 2) * size + Math.sin(a) * r * size, cz, 0];
  }
  let v = R() * 2 - 1;
  const open = h < .17 || (h > .2 && h < .33) || (h > .66 && h < .73);
  if (open && R() < .82) v = Math.round(v * 6) / 6 + gauss() * .012;      // columns
  else if (h > .36 && h < .64 && R() < .5) v = Math.round(v * 2) / 2;     // ribs of the dome
  const s = Math.floor(R() * 4), x = s < 2 ? v * w : (s === 2 ? w : -w), z = s < 2 ? (s ? w : -w) : v * w;
  return [cx + x * size, cy + h * 2 * size, cz + z * size, 0];
}
// Atakule in Ankara: a slim shaft with a wide round top
function atakule(size, cx, cy) {
  let h, r;
  const at = h => h < .06 ? .12 : h < .66 ? .045 : h < .76 ? .045 + (h - .66) * 1.15 : h < .84 ? .165 : h < .9 ? .165 - (h - .84) * 2 : .008;
  do { h = R(); r = at(h) } while (R() > r * 4.5 + .16);
  h = Math.round(h * 90) / 90; r = at(h);
  const a = h > .64 && h < .9 ? Math.round(R() * 40) / 40 * TAU : R() * TAU;
  return [cx + Math.cos(a) * r * size, cy + h * 2 * size, Math.sin(a) * r * size, 0];
}
// Turin: straight streets, blocks built around courtyards
function city() {
  let i, j;
  do { i = Math.floor(R() * 15) - 7; j = Math.floor(R() * 12) - 6 } while (Math.abs(i) < 2 && Math.abs(j) < 2);
  const n = Math.abs(Math.sin(i * 12.99 + j * 78.2) * 4375.5) % 1, hgt = .05 + n * .09, v = R() * 2 - 1, e = .1, s = Math.floor(R() * 4);
  const x = s < 2 ? v * e : (s === 2 ? e : -e), z = s < 2 ? (s ? e : -e) : v * e;
  return [i * .29 + x, -1 + (R() < .55 ? hgt : R() * hgt), j * .29 + z, 1];
}
const ridge = x => .34 + .2 * Math.abs(Math.sin(x * 1.7 + 1)) + .13 * Math.abs(Math.sin(x * 4.1)) + .06 * Math.abs(Math.sin(x * 9.7 + 2));
function alps() {
  const x = (R() * 2 - 1) * 4.2, top = ridge(x), d = Math.pow(R(), 2.2);
  return [x, -1 + top * (1 - d * .7), -2.6 - d * .4, 2];
}

const nodes = [[0, .6, 0], [-.8, -.36, 0], [0, -.66, 0], [.8, -.36, 0]];
function graph(u) {
  if (u < .15) { // hub: two nested shells
    const a = R() * TAU, y = R() * 2 - 1, q = Math.sqrt(1 - y * y), r = R() < .7 ? .24 : .12;
    return [Math.cos(a) * q * r, Math.round(y * 12) / 12 * r, Math.sin(a) * q * r, 0];
  }
  if (u < .29) { // manuals: stacked pages
    const p = Math.floor(R() * 6), edge = R() < .5, v = R() * 2 - 1, w = edge ? (R() < .5 ? 1 : -1) : R() * 2 - 1, sw = R() < .5;
    return [(edge && !sw ? w : v) * .19, (p - 2.5) * .062, (edge && !sw ? v : w) * .14, 1];
  }
  if (u < .43) { // diagnostics: a vibration trace
    const x = R() * 2 - 1, k = Math.floor(R() * 3) - 1;
    return [x * .25, Math.sin(x * 9) * Math.exp(-x * x * 2.2) * .17 + gauss() * .008, k * .1, 2];
  }
  if (u < .57) { // commercial: columns
    const c = Math.floor(R() * 5), h = [.14, .24, .19, .33, .28][c], a = Math.floor(R() * 4) * TAU / 4 + TAU / 8;
    return [(c - 2) * .1 + Math.cos(a) * .035, -.18 + Math.round(R() * 14) / 14 * h, Math.sin(a) * .06, 3];
  }
  if (u < .89) return [R(), gauss() * .022, gauss() * .022, 10 + Math.floor((u - .57) / .08)]; // links, x is progress along them
  return [(R() * 2 - 1) * 1.7, (R() * 2 - 1) * 1.3, -1 - R() * 1.4, 20];
}

const places = Array.from({ length: 11 }, (_, i) => {
  const y = 1 - (i + .5) / 11 * 2, r = Math.sqrt(1 - y * y), a = i * 2.39996;
  return [Math.cos(a) * r * .95, y * .95, Math.sin(a) * r * .95];
});
const leaf = i => { // documents along a spiral of time
  const u = i / 150, a = u * TAU * 5, r = .66;
  return { x: Math.cos(a) * r, y: (u - .5) * 2.5, z: Math.sin(a) * r, a };
};
let words = ['Hello', 'Merhaba', 'Ciao'];
function word(text) {
  const c = document.createElement('canvas'), W = c.width = 900, H = c.height = 300, x = c.getContext('2d', { willReadFrequently: true });
  let fs = 230; x.font = `600 ${fs}px Newsreader, Georgia, serif`;
  fs *= Math.min(1.15, 860 / x.measureText(text).width); x.font = `600 ${fs}px Newsreader, Georgia, serif`;
  x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(text, W / 2, H / 2 + 8);
  const d = x.getImageData(0, 0, W, H).data, on = [];
  for (let j = 0; j < H; j += 3) for (let i = 0; i < W; i += 3) if (d[(j * W + i) * 4 + 3] > 120) on.push(i, j);
  const n = on.length / 2 || 1;
  return () => { const k = Math.floor(R() * n) * 2; return [((on[k] || 0) + R() * 3 - W / 2) / 340, -((on[k + 1] || 0) + R() * 3 - H / 2) / 340, gauss() * .05, 0] };
}

const make = [
  u => u < .5 ? molePoint(1, 0, -1, 0) : u < .82 ? city() : alps(),
  () => { const l = Math.floor(R() * 13) - 6, d = Math.floor(R() * 5) - 2; return [(R() * 2 - 1) * 3.6, l * .17, d * .5, R() < .16 ? 1 : 0] },
  graph,
  () => { const i = Math.floor(R() * 11), p = places[i]; return [p[0] + gauss() * .13, p[1] + gauss() * .13, p[2] + gauss() * .13, i] },
  () => { const l = leaf(Math.floor(R() * 150)), e = R() < .55, v = (R() * 2 - 1) * .085, w = (e ? (R() < .5 ? 1 : -1) : Math.round((R() * 2 - 1) * 3) / 3) * .055; return [l.x - Math.sin(l.a) * v, l.y + w, l.z + Math.cos(l.a) * v, 0] },
  u => {
    if (u < .3) return molePoint(.6, -.82, -.62, 0);
    if (u < .5) return atakule(.5, .82, -.62);
    if (u < .72) return [R(), gauss() * .012, gauss() * .012, 2];
    const s = R() < .5 ? -.82 : .82, a = R() * TAU, r = .14 * (1 + Math.floor(R() * 5)); return [s + Math.cos(a) * r, -.62, Math.sin(a) * r, 1];
  },
];

/* ---------- GL ---------- */
const VS = `#version 300 es
precision highp float;
layout(location=0) in vec4 a; layout(location=1) in vec4 b; layout(location=2) in vec4 s;
uniform float ia, ib, t, time, flow, tune, route, prog, intro, px, asp, dist, ms;
uniform vec2 rot, off, mouse; uniform vec3 ping; uniform vec3 nd[4];
out float vh; out float va; out float vz;
vec3 link(vec3 p, vec3 q, float u) { float y = mix(p.y, q.y, .5), v = 1. - u;
  return v*v*v*p + 3.*v*v*u*vec3(p.x, y, .12) + 3.*v*u*u*vec3(q.x, y, .12) + u*u*u*q; }
vec3 act(float n, vec4 q, out float h, out float al) {
  vec3 p = q.xyz; h = 0.; al = 1.;
  if (n < .5) {
    float line = -1.05 + mod(time * .22, 3.2);
    if (q.w < .5) { h = smoothstep(.035, 0., abs(p.y - line)); }
    else if (q.w < 1.5) { al = .5; h = .7 * smoothstep(.07, 0., abs(length(p.xz) - mod(time * .35, 3.6))); }
    else al = .42;
    al *= smoothstep(0., .06, intro - p.y - .12 * s.x);
  } else if (n < 1.5) {
    float v = .55 + s.x * .9;
    p.x = mod(p.x + flow * v + 3.6, 7.2) - 3.6;
    p.y += .018 * sin(p.x * 4. + q.y * 9.);
    h = q.w; al = mix(.5, 1., q.w);
  } else if (n < 2.5) {
    if (q.w < 3.5) {
      int k = int(q.w + .5); float c = cos(time * .35), d = sin(time * .35);
      if (k == 0) p.xz = mat2(c, d, -d, c) * p.xz; else { float e = .45 * sin(time * .5 + q.w); p.xz = mat2(cos(e), sin(e), -sin(e), cos(e)) * p.xz; }
      p += nd[k];
      if (k == 0) h = route < -1.5 ? smoothstep(.9, 1.1, prog) : 0.;
      else { bool me = abs(route - q.w) < .5; h = me ? smoothstep(1.9, 2.1, prog) : 0.; al = me || route < -2.5 ? 1. : .55; }
    } else if (q.w < 15.) {
      float k = q.w - 10., u = fract(p.x + time * .1 * (.6 + s.x * .5)); bool me;
      vec3 j = vec3(0., p.yz);
      if (k < .5) { p = mix(vec3(0., 1.4, 0.), nd[0], u) + j; me = route > -2.5; h = me ? smoothstep(0., .06, prog - u) : 0.; }
      else { p = link(nd[0], nd[int(k + .5)], u) + j; me = abs(route - k) < .5; h = me ? smoothstep(0., .06, prog - 1. - u) : 0.; }
      al = me ? 1. : .5;
    } else al = .28;
  } else if (n < 3.5) {
    vec3 m = normalize(s.xyz - .5) * pow(s.w, .4) * 1.05;
    float k = smoothstep(0., 1., clamp(tune * 1.6 - s.x * .6, 0., 1.));
    p = mix(m, p, k); h = abs(q.w - 4.) < .5 ? 1. : 0.; al = mix(.75, 1., h);
  } else if (n < 4.5) {
    float w = 1.15 * sin(time * .35); h = smoothstep(.13, .09, abs(p.y - w)); al = .8;
  } else if (n < 5.5) {
    if (q.w > 1.5) { float u = fract(p.x + time * .05); vec2 j = p.yz; p = vec3(.82 - 1.64 * u, -.5 + 1.35 * sin(3.1416 * u), 0.) + vec3(0., j); h = step(fract(u * 3. - time * .35), .22); }
    else if (q.w > .5) al = .5;
  } else { p.z += .07 * sin(p.x * 3. + time * 1.3); p.y += .02 * sin(p.x * 2.2 + time); }
  return p;
}
void main() {
  float h1, h2, a1, a2;
  vec3 p = act(ia, a, h1, a1), q = act(ib, b, h2, a2);
  float k = smoothstep(s.y * .45, s.y * .45 + .55, t);
  vec3 w = mix(p, q, k) + (s.xzw - .5) * vec3(1.7, 1.3, 1.7) * sin(3.1416 * k);
  vh = mix(h1, h2, k); va = mix(a1, a2, k);
  float cy = cos(rot.x), sy = sin(rot.x), cx = cos(rot.y), sx = sin(rot.y);
  w.xz = mat2(cy, sy, -sy, cy) * w.xz; w.yz = mat2(cx, sx, -sx, cx) * w.yz;
  float d = max(dist - w.z, .05);
  vec2 n = vec2(w.x * 2. / asp, w.y * 2.) / d + off;
  vec2 g = (n - mouse) * vec2(asp, 1.); float r = length(g) + 1e-4;
  n += g / r * vec2(1. / asp, 1.) * exp(-r * r * 26.) * .075 * ms;
  vec2 o = (n - ping.xy) * vec2(asp, 1.); float l = length(o) + 1e-4, ring = exp(-pow((l - ping.z * 1.5) * 9., 2.)) * max(0., 1. - ping.z);
  n += o / l * vec2(1. / asp, 1.) * ring * .07; vh = max(vh, ring * .9);
  vz = clamp((d - dist) * .45 + .5, 0., 1.);
  gl_Position = vec4(n * d, 0., d);
  gl_PointSize = px * (.75 + s.w * .9 + vh * .7) / d;
  if (w.z > dist - .1) gl_Position = vec4(9., 9., 9., 1.);
}`;
const FS = `#version 300 es
precision highp float;
in float vh; in float va; in float vz; out vec4 o;
void main() {
  float a = smoothstep(.5, .22, length(gl_PointCoord - .5)) * va * mix(.95, .55, vz);
  vec3 c = mix(mix(vec3(.87, .98, .93), vec3(.3, .7, .65), vz), vec3(1., .42, .27), vh);
  o = vec4(c * a, a * mix(.35, .95, vh));
}`;
const sh = (type, src) => { const x = gl.createShader(type); gl.shaderSource(x, src); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(x)); return x };
const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); gl.useProgram(pr);
const U = {}; for (const n of ['ia', 'ib', 't', 'time', 'flow', 'tune', 'route', 'prog', 'intro', 'px', 'asp', 'dist', 'ms', 'rot', 'off', 'mouse', 'ping', 'nd']) U[n] = gl.getUniformLocation(pr, n);
gl.uniform3fv(U.nd, nodes.flat());

const vbo = [];
function fill(i, fn) {
  const d = new Float32Array(N * 4); for (let j = 0; j < N; j++) d.set(fn(R()), j * 4);
  vbo[i] ??= gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, vbo[i]); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW);
}
make.forEach((f, i) => fill(i, f));
const spell = () => words.forEach((w, i) => fill(6 + i, word(w))); spell();
document.fonts?.load('600 100px Newsreader').then(spell, () => {});
const seed = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, seed);
gl.bufferData(gl.ARRAY_BUFFER, Float32Array.from({ length: N * 4 }, R), gl.STATIC_DRAW);
gl.enableVertexAttribArray(0); gl.enableVertexAttribArray(1); gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2, 4, gl.FLOAT, false, 0, 0);
gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

/* ---------- camera: each scene is fitted into the panel, above its caption ---------- */
// size in world units, centre and half-size on the panel (-1 to 1), then yaw and pitch
const cam = [
  { w: 1.5, h: 2.1, at: [0, .1, .82, .72], yaw: .62, pitch: .1 },
  { w: 2, h: 2.1, at: [0, .06, 1, 1], yaw: -.5, pitch: .16 },
  { w: 2.15, h: 2.2, at: [0, .14, .94, .74], yaw: 0, pitch: 0 },
  { w: 2.4, h: 2.4, at: [0, .12, .92, .76], yaw: 0, pitch: .15, spin: .12 },
  { w: 1.6, h: 2.6, at: [0, .08, .86, .82], yaw: 0, pitch: .22, spin: .16 },
  { w: 2.3, h: 1.7, at: [0, .08, .92, .7], yaw: 0, pitch: .16 },
  { w: 2.6, h: .9, at: [0, .06, .92, .6], yaw: 0, pitch: 0 },
];
let W, H, asp, dpr;
function measure() {
  W = canvas.clientWidth || 1; H = canvas.clientHeight || 1; dpr = Math.min(devicePixelRatio || 1, 1.75); asp = W / H;
  const w = Math.round(W * dpr), h = Math.round(H * dpr); if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h }
  gl.viewport(0, 0, w, h);
}
measure(); const seen = new ResizeObserver(() => { measure(); draw(0) }); seen.observe(canvas);

function fit(i) { // on phones the panel shrinks while scrolling; view is the part of the canvas still showing, from the top
  i = Math.min(i, 6); const c = cam[i], v = api.view, k = i > 1 && i < 5 ? Math.min(1, (1 - v) * 2.5) : 0; // shapes with a caption step aside for it
  const r = c.at.map((q, j) => q + ([.42, -.12, .54, .8][j] - q) * k);
  return { d: Math.max(c.w / (asp * r[2]), c.h / (r[3] * v)) + .3, x: r[0], y: 1 - v + r[1] * v, yaw: c.yaw, pitch: c.pitch, spin: c.spin || 0 };
}

/* ---------- labels that follow points in the scene ---------- */
const box = document.getElementById('labels');
const tag = (scene, p, key, side = 0) => { const el = document.createElement('span'); el.dataset.l = key; el.classList.toggle('side', !!side); box.append(el); return { scene, p, el, side } };
const tags = [tag(2, [.22, .72, 0], 'hub', 1), tag(2, [-.8, -.6, 0], 'a1'), tag(2, [0, -.93, 0], 'a2'), tag(2, [.8, -.66, 0], 'a3'), tag(5, [-.8, -.97, 0], 'turin'), tag(5, [.8, -.97, 0], 'ankara')];

/* ---------- state and loop ---------- */
const m = { x: 9, y: 9, tx: 9, ty: 9, s: 0, ts: 0 }, ping = [0, 0, 2];
let from = 0, to = 0, t = 1, want = 0, flow = 0, time = 4, intro = still ? 3 : -1.1, tune = 1, tuneTo = 1, route = -3, prog = 0, said = 0, wi = 0, last = 0;
api.show = n => { want = n; if (still) { from = to = n; t = 1; draw(0) } };
api.route = r => { route = r; prog = still ? 3 : 0; if (still) draw(0) };
api.tune = v => { tuneTo = v; if (still) { tune = v; draw(0) } };
const spot = e => { const r = canvas.getBoundingClientRect(); return [(e.clientX - r.left) / W * 2 - 1, 1 - (e.clientY - r.top) / H * 2] };
addEventListener('pointermove', e => { const [x, y] = spot(e), over = e.pointerType !== 'touch' && Math.abs(x) < 1 && Math.abs(y) < 1; m.ts = over ? 1 : 0; if (over) { m.tx = x; m.ty = y; if (m.s < .02) { m.x = x; m.y = y } } });
document.documentElement.addEventListener('pointerleave', () => m.ts = 0);
canvas.addEventListener('pointerdown', e => { if (!still) { [ping[0], ping[1]] = spot(e); ping[2] = 0 } });

function draw(dt) {
  if (t < 1) { // one change at a time: turn back if the reader did, hurry if something else is waiting
    const back = want === from && from !== to; t += dt * (back ? -1.3 : want === to ? .95 : 2);
    if (t <= 0) { to = from; t = 1 } t = Math.min(1, t);
  }
  if (t >= 1 && want !== to) { from = to; to = want; t = 0 }
  time += dt; flow += dt * .8; intro = Math.min(3, intro + dt * 1.05); prog = Math.min(3, prog + dt * 1.7);
  tune += (tuneTo - tune) * Math.min(1, dt * 2.6); ping[2] = Math.min(2, ping[2] + dt * .8);
  if (m.x > 8) { m.x = m.tx; m.y = m.ty } m.x += (m.tx - m.x) * Math.min(1, dt * 9); m.y += (m.ty - m.y) * Math.min(1, dt * 9); m.s += (m.ts - m.s) * Math.min(1, dt * 6);

  let A = from, B = to, k = t;
  if (to === 6 && t >= 1) { // the greeting cycles through three languages
    said += dt; if (said > 3.2) { said = 0; wi = (wi + 1) % 3 }
    A = 6 + wi; B = 6 + (wi + 1) % 3; k = Math.min(1, Math.max(0, (said - 2.1) / 1.1));
  } else { if (A === 6) A += wi; if (B === 6) B += wi; said = 0 }
  const a = fit(A), b = fit(B), e = k * k * (3 - 2 * k), mix = (p, q) => p + (q - p) * e, mx = m.x > 8 ? 0 : m.x * m.s, my = m.y > 8 ? 0 : m.y * m.s;
  const yaw = mix(a.yaw + a.spin * time, b.yaw + b.spin * time) + mx * .22 + (A === 0 ? (1 - e) * .1 * Math.sin(time * .16) : 0), pitch = mix(a.pitch, b.pitch) - my * .09;
  const dist = mix(a.d, b.d), ox = mix(a.x, b.x), oy = mix(a.y, b.y);

  gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
  gl.bindBuffer(gl.ARRAY_BUFFER, vbo[A]); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0);
  gl.bindBuffer(gl.ARRAY_BUFFER, vbo[B]); gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 0, 0);
  const f = (n, v) => gl.uniform1f(U[n], v);
  f('ia', A); f('ib', B); f('t', k); f('time', time); f('flow', flow); f('tune', tune); f('route', route); f('prog', prog); f('intro', intro);
  f('px', Math.min(H, 1000) * dpr * .0088 * Math.min(1.15, Math.max(.8, dist / 3.4))); f('asp', asp); f('dist', dist); f('ms', m.s);
  gl.uniform2f(U.rot, yaw, pitch); gl.uniform2f(U.off, ox, oy); gl.uniform2f(U.mouse, m.x, m.y); gl.uniform3fv(U.ping, ping);
  gl.drawArrays(gl.POINTS, 0, N);

  for (const g of tags) {
    const part = from === to ? +(to === g.scene) : from === g.scene ? 1 - t : to === g.scene ? t : 0, o = api.view < .8 ? 0 : Math.max(0, part * 3 - 2);
    g.el.style.opacity = o; if (!o) continue;
    let [x, y, z] = g.p, c = Math.cos(yaw), s = Math.sin(yaw); [x, z] = [c * x - s * z, s * x + c * z]; c = Math.cos(pitch); s = Math.sin(pitch); [y, z] = [c * y - s * z, s * y + c * z];
    const d = dist - z, X = ((x * 2 / asp) / d + ox + 1) / 2 * W, Y = (1 - (y * 2 / d + oy)) / 2 * H;
    g.el.style.transform = `translate(${X.toFixed(1)}px,${Y.toFixed(1)}px) translate(${g.side ? '18px,-50%' : '-50%,-30%'})`;
  }
}
function loop(now) { const dt = Math.min(.05, (now - last) / 1000 || 0); last = now; if (dt) draw(dt); requestAnimationFrame(loop) }
if (still) draw(0); else requestAnimationFrame(loop);
canvas.addEventListener('webglcontextlost', () => document.documentElement.classList.add('nogl'));
}
}
