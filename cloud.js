// One field of points that re-forms for every section. No library: plain WebGL2.
// Each scene is a buffer of vec4 (x, y, z, kind); the vertex shader moves the points and blends two scenes.
{
const canvas = document.getElementById('cloud');
const gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false });
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const api = window.cloud = { route() {}, tune() {}, gain: 1 };

if (!gl) document.documentElement.classList.add('nogl');
else {
const N = innerWidth < 900 ? 17000 : 32000;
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

const nodes = [[-.45, 0, 0], [.82, .74, 0], [.95, 0, 0], [.82, -.74, 0]];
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
  let fs = 230; x.font = `850 ${fs}px Anybody, "Arial Black", sans-serif`;
  fs *= Math.min(1.15, 860 / x.measureText(text).width); x.font = `850 ${fs}px Anybody, "Arial Black", sans-serif`;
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
    if (u < .3) return molePoint(.52, -1.15, -.62, 0);
    if (u < .5) return atakule(.42, 1.15, -.62);
    if (u < .72) return [R(), gauss() * .012, gauss() * .012, 2];
    const s = R() < .5 ? -1.15 : 1.15, a = R() * TAU, r = .14 * (1 + Math.floor(R() * 5)); return [s + Math.cos(a) * r, -.62, Math.sin(a) * r, 1];
  },
];

/* ---------- GL ---------- */
const VS = `#version 300 es
precision highp float;
layout(location=0) in vec4 a; layout(location=1) in vec4 b; layout(location=2) in vec4 s;
uniform float ia, ib, t, time, flow, tune, route, prog, intro, px, asp, dist, ms;
uniform vec2 rot, off, mouse; uniform vec3 ping; uniform vec3 nd[4];
out float vh; out float va; out float vz;
vec3 link(vec3 p, vec3 q, float u) { vec3 m = vec3(mix(p.x, q.x, .5), 0., 0.); float v = 1. - u;
  return v*v*v*p + 3.*v*v*u*vec3(m.x, p.y, .12) + 3.*v*u*u*vec3(m.x, q.y, .12) + u*u*u*q; }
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
      if (k < .5) { p = mix(vec3(-1.35, 0., 0.), nd[0], u) + j; me = route > -2.5; h = me ? smoothstep(0., .06, prog - u) : 0.; }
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
    if (q.w > 1.5) { float u = fract(p.x + time * .05); vec2 j = p.yz; p = vec3(1.15 - 2.3 * u, -.55 + 1.3 * sin(3.1416 * u) , 0.) + vec3(0., j); h = step(fract(u * 3. - time * .35), .22); }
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
  if (asp < .95) va *= mix(smoothstep(-.28, .06, n.y), 1., min(1., mix(ia, ib, t)));
  float lane = abs(mix(ia, ib, t) - 1.); va *= mix(mix(.3, 1., smoothstep(-.55, .25, n.x)), 1., min(1., lane * 2.));
  gl_Position = vec4(n * d, 0., d);
  gl_PointSize = px * (.75 + s.w * .9 + vh * .7) / d;
  if (w.z > dist - .1) gl_Position = vec4(9., 9., 9., 1.);
}`;
const FS = `#version 300 es
precision highp float;
in float vh; in float va; in float vz; out vec4 o; uniform vec4 band; // light section and coral section, in framebuffer pixels
void main() {
  float r = length(gl_PointCoord - .5), a = smoothstep(.5, .22, r) * va, y = gl_FragCoord.y;
  bool li = y < band.x && y > band.y, co = y < band.z && y > band.w;
  if (li) { a *= mix(.95, .5, vz); o = vec4(mix(vec3(.02, .16, .17), vec3(.86, .2, .08), vh) * a, a); }
  else if (co) { a *= .92; o = vec4(mix(vec3(.11, .04, .02), vec3(1., .95, .9), vh) * a, a); }
  else { vec3 c = mix(mix(vec3(.87, .98, .93), vec3(.22, .62, .58), vz), vec3(1., .42, .27), vh); a *= mix(.8, .5, vz); o = vec4(c * a, a * mix(.35, .95, vh)); }
}`;
const sh = (type, src) => { const x = gl.createShader(type); gl.shaderSource(x, src); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(x)); return x };
const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); gl.useProgram(pr);
const U = {}; for (const n of ['ia', 'ib', 't', 'time', 'flow', 'tune', 'route', 'prog', 'intro', 'px', 'asp', 'dist', 'ms', 'rot', 'off', 'mouse', 'ping', 'nd', 'band']) U[n] = gl.getUniformLocation(pr, n);
gl.uniform3fv(U.nd, nodes.flat());

const vbo = [];
function fill(i, fn) {
  const d = new Float32Array(N * 4); for (let j = 0; j < N; j++) d.set(fn(R()), j * 4);
  vbo[i] ??= gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, vbo[i]); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW);
}
make.forEach((f, i) => fill(i, f));
const spell = () => words.forEach((w, i) => fill(6 + i, word(w))); spell();
document.fonts?.load('850 100px Anybody').then(spell, () => {});
const seed = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, seed);
gl.bufferData(gl.ARRAY_BUFFER, Float32Array.from({ length: N * 4 }, R), gl.STATIC_DRAW);
gl.enableVertexAttribArray(0); gl.enableVertexAttribArray(1); gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2, 4, gl.FLOAT, false, 0, 0);
gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

/* ---------- camera: each scene is fitted into a region of the screen ---------- */
// size in world units, then region centre and half-size in screen units (-1 to 1), then yaw and pitch
const cam = [
  { w: 1.5, h: 2.1, wide: [.42, .2, .6, .74], tall: [0, .4, .95, .5], yaw: .62, pitch: .1 },
  { w: 3, h: 2.1, wide: [0, 0, 1.6, .8], tall: [0, .1, 2.6, .55], yaw: -.55, pitch: .16 },
  { w: 2.5, h: 1.95, wide: [.5, -.02, .43, .8], tall: [0, .38, .84, .42], yaw: 0, pitch: 0 },
  { w: 2.4, h: 2.4, wide: [-.5, -.02, .44, .8], tall: [0, .38, .9, .46], yaw: 0, pitch: .15, spin: .12 },
  { w: 1.6, h: 2.6, wide: [.52, -.02, .4, .86], tall: [0, .38, .8, .5], yaw: 0, pitch: .22, spin: .16 },
  { w: 2.9, h: 1.7, wide: [.06, -.12, .72, .66], tall: [0, .2, .88, .55], yaw: 0, pitch: .16 },
  { w: 2.7, h: .9, wide: [0, .36, .84, .42], tall: [0, .4, .92, .4], yaw: 0, pitch: 0 },
];
const secs = [...document.querySelectorAll('[data-scene]')], ice = document.querySelector('.ice'), coral = document.querySelector('.coral');
let W, H, tops, iceBox, coralBox, asp, dpr;
function measure() {
  W = innerWidth; H = innerHeight; dpr = Math.min(devicePixelRatio || 1, 1.75);
  if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(H * dpr)) { canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr) }
  gl.viewport(0, 0, canvas.width, canvas.height); asp = W / H;
  const y = e => e.getBoundingClientRect().top + scrollY;
  tops = secs.map(y); iceBox = [y(ice), y(ice) + ice.offsetHeight]; coralBox = [y(coral), y(coral) + coral.offsetHeight + 2000];
}
measure(); const seen = new ResizeObserver(() => { measure(); if (still) draw(0) }); seen.observe(document.body); addEventListener('resize', measure);

function fit(i) {
  const c = cam[Math.min(i, 6)], r = W > 900 ? c.wide : c.tall;
  return { d: Math.max(c.w / (asp * r[2]), c.h / r[3]) + .3, x: r[0], y: r[1], yaw: c.yaw, pitch: c.pitch, spin: c.spin || 0 };
}

/* ---------- labels that follow points in the scene ---------- */
const box = document.getElementById('labels');
const tag = (scene, p, key, side = 0) => { const el = document.createElement('span'); el.dataset.l = key; el.classList.toggle('side', !!side); box.append(el); return { scene, p, el, side } };
const tags = [tag(0, [0, .92, 0], 'mole', 1), tag(2, [-.45, -.34, 0], 'hub'), tag(2, [.82, .47, 0], 'a1'), tag(2, [.95, -.27, 0], 'a2'), tag(2, [.82, -1.0, 0], 'a3'), tag(5, [-1.15, -.82, 0], 'turin'), tag(5, [1.15, -.82, 0], 'ankara')];

/* ---------- state and loop ---------- */
const m = { x: 9, y: 9, tx: 9, ty: 9, s: 0, ts: 0 }, ping = [0, 0, 2];
let cur = 0, flow = 0, time = 4, intro = still ? 3 : -1.1, tune = 1, tuneTo = 1, route = -3, prog = 0, said = 0, wi = 0, last = 0;
api.route = r => { route = r; prog = still ? 3 : 0; if (still) draw(0) };
api.tune = v => { tuneTo = v; if (still) { tune = v; draw(0) } };
addEventListener('pointermove', e => { m.tx = e.clientX / W * 2 - 1; m.ty = 1 - e.clientY / H * 2; m.ts = e.pointerType === 'touch' ? 0 : 1 });
document.documentElement.addEventListener('pointerleave', () => m.ts = 0);
addEventListener('pointerdown', e => { if (!still && !e.target.closest('a,button')) { ping[0] = e.clientX / W * 2 - 1; ping[1] = 1 - e.clientY / H * 2; ping[2] = 0 } });

function scene() { // whole number = a section holds the screen; fraction = the cloud is between two shapes
  let s = 0; for (let i = 1; i < tops.length; i++) s += Math.min(1, Math.max(0, (.82 * H - (tops[i] - scrollY)) / (.62 * H)));
  return s;
}
function draw(dt) {
  const goal = scene(); cur = dt ? cur + (goal - cur) * Math.min(1, dt * 7) : goal;
  time += dt; flow += dt * .3 * api.gain; intro = Math.min(3, intro + dt * 1.05); prog = Math.min(3, prog + dt * 1.7);
  tune += (tuneTo - tune) * Math.min(1, dt * 2.6); ping[2] = Math.min(2, ping[2] + dt * .8);
  if (m.x > 8) { m.x = m.tx; m.y = m.ty } m.x += (m.tx - m.x) * Math.min(1, dt * 9); m.y += (m.ty - m.y) * Math.min(1, dt * 9); m.s += (m.ts - m.s) * Math.min(1, dt * 6);

  let A = Math.min(5, Math.floor(cur + .0005)), B = A + 1, t = Math.max(0, cur - A);
  if (B === 6) { // the greeting cycles through three languages
    if (cur > 5.985) { said += dt; if (said > 3.2) { said = 0; wi = (wi + 1) % 3 } const p = Math.min(1, Math.max(0, (said - 2.1) / 1.1)); A = 6 + wi; B = 6 + (wi + 1) % 3; t = p }
    else { B = 6 + wi; said = Math.min(said, 1) }
  }
  const a = fit(A), b = fit(B), e = t * t * (3 - 2 * t), mix = (p, q) => p + (q - p) * e, mx = m.x > 8 ? 0 : m.x * m.s, my = m.y > 8 ? 0 : m.y * m.s;
  const yaw = mix(a.yaw + a.spin * time, b.yaw + b.spin * time) + mx * .22 + (A === 0 ? (1 - e) * .1 * Math.sin(time * .16) : 0), pitch = mix(a.pitch, b.pitch) - my * .09;
  const dist = mix(a.d, b.d), ox = mix(a.x, b.x), oy = mix(a.y, b.y);

  gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
  gl.bindBuffer(gl.ARRAY_BUFFER, vbo[A]); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0);
  gl.bindBuffer(gl.ARRAY_BUFFER, vbo[B]); gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 0, 0);
  const f = (n, v) => gl.uniform1f(U[n], v), px = y => (H - (y - scrollY)) * dpr;
  f('ia', A); f('ib', B); f('t', t); f('time', time); f('flow', flow); f('tune', tune); f('route', route); f('prog', prog); f('intro', intro);
  f('px', Math.min(H, 1000) * dpr * .0088 * Math.min(1.15, Math.max(.8, dist / 3.4))); f('asp', asp); f('dist', dist); f('ms', m.s);
  gl.uniform2f(U.rot, yaw, pitch); gl.uniform2f(U.off, ox, oy); gl.uniform2f(U.mouse, m.x, m.y); gl.uniform3fv(U.ping, ping);
  gl.uniform4f(U.band, px(iceBox[0]), px(iceBox[1]), px(coralBox[0]), px(coralBox[1]));
  gl.drawArrays(gl.POINTS, 0, N);

  for (const g of tags) {
    const o = Math.max(0, 1 - Math.abs(cur - g.scene) * 6) * (g.scene ? 1 : Math.min(1, Math.max(0, intro - 1.2)));
    g.el.style.opacity = o; if (!o) continue;
    let [x, y, z] = g.p, c = Math.cos(yaw), s = Math.sin(yaw); [x, z] = [c * x - s * z, s * x + c * z]; c = Math.cos(pitch); s = Math.sin(pitch); [y, z] = [c * y - s * z, s * y + c * z];
    const d = dist - z, X = ((x * 2 / asp) / d + ox + 1) / 2 * W, Y = (1 - (y * 2 / d + oy)) / 2 * H;
    g.el.style.transform = `translate(${X.toFixed(1)}px,${(g.side ? Math.max(Y, 86) : Y).toFixed(1)}px) translate(${g.side ? '18px,-50%' : '-50%,-30%'})`;
    const doc = Y + scrollY; g.el.style.color = doc > iceBox[0] && doc < iceBox[1] ? '#062120' : doc > coralBox[0] ? '#1d0a05' : '#def3ea';
  }
}
function loop(now) { const dt = Math.min(.05, (now - last) / 1000 || 0); last = now; if (dt) draw(dt); requestAnimationFrame(loop) }
if (still) { addEventListener('scroll', () => draw(0), { passive: true }); draw(0) } else requestAnimationFrame(loop);
canvas.addEventListener('webglcontextlost', () => document.documentElement.classList.add('nogl'));
}
}
