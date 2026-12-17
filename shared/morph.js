// Point-cloud shapes for the particle versions (v11, v13). Each sampler returns
// { pos: Float32Array(n*3), col: Float32Array(n*3) } in world units, centred on 0,0.
const R_MAIN = [[0, 0], [286, 0], [358, 121], [286, 247.5], [357, 373.5], [214.5, 371], [143.5, 247.5], [216, 122], [72, 122]];
const R_TRI = [[72, 123.5], [143.5, 247.5], [1, 247.5]];

function hex(h) { const n = parseInt(h.slice(1), 16); return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]; }

// Ordered (Bayer 4x4) dither to a small palette: gives the riso / dot-matrix look.
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
function dither(rgb, x, y, palette) {
  const t = (BAYER[(y % 4) * 4 + (x % 4)] / 16 - .5) * .28;
  let best = palette[0], bd = 1e9;
  for (const p of palette) {
    const d = (rgb[0] + t - p[0]) ** 2 + (rgb[1] + t - p[1]) ** 2 + (rgb[2] + t - p[2]) ** 2;
    if (d < bd) { bd = d; best = p; }
  }
  return best;
}

// Rasterise anything drawable onto a canvas, then keep one point per lit grid cell.
function fromCanvas(draw, w, h, step, worldH, palette, tint) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d', { willReadFrequently: true });
  draw(g, w, h);
  const d = g.getImageData(0, 0, w, h).data, pts = [], cols = [];
  const s = worldH / h;
  for (let y = 0; y < h; y += step) for (let x = 0; x < w; x += step) {
    const i = (y * w + x) * 4;
    if (d[i + 3] < 140) continue;
    pts.push((x - w / 2) * s, (h / 2 - y) * s, 0);
    const rgb = tint || [d[i] / 255, d[i + 1] / 255, d[i + 2] / 255];
    cols.push(...(palette ? dither(rgb, x / step | 0, y / step | 0, palette) : rgb));
  }
  return { pos: new Float32Array(pts), col: new Float32Array(cols) };
}

export const loadImage = (src) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });

// Several images side by side (the five characters)
export function sampleImages(imgs, { width = 9, step = 3, palette } = {}) {
  const ih = 260, gap = 10;
  const ws = imgs.map((im) => Math.round(im.width * ih / im.height));
  const w = ws.reduce((a, b) => a + b, 0) + gap * (imgs.length - 1);
  return fromCanvas((g) => { let x = 0; imgs.forEach((im, k) => { g.drawImage(im, x, 0, ws[k], ih); x += ws[k] + gap; }); }, w, ih, step, width * ih / w, palette);
}

export function sampleR({ height = 4, step = 4, color = '#2C7A8C' } = {}) {
  const k = 300 / 374;
  return fromCanvas((g) => {
    g.fillStyle = '#000'; g.beginPath();
    for (const poly of [R_MAIN, R_TRI]) { poly.forEach(([x, y], i) => (i ? g.lineTo : g.moveTo).call(g, 10 + x * k, 10 + y * k)); g.closePath(); }
    g.fill();
  }, 310, 320, step, height * 320 / 300, null, hex(color));
}

export function sampleText(lines, { height = 3, step = 4, color = '#F6D46B', font = '900 120px Doto, monospace' } = {}) {
  const lh = 130, w = 900, h = lh * lines.length + 20;
  return fromCanvas((g) => {
    g.font = font; g.fillStyle = '#000'; g.textAlign = 'center'; g.textBaseline = 'top';
    lines.forEach((l, i) => g.fillText(l, w / 2, 10 + i * lh, w - 20));
  }, w, h, step, height * h / (lh * 2), null, hex(color));
}

export function sampleCloud(n, { w = 14, h = 8, d = 6, colors = ['#2C7A8C'] } = {}) {
  const pos = new Float32Array(n * 3), col = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    pos.set([(Math.random() - .5) * w, (Math.random() - .5) * h, (Math.random() - .5) * d], i * 3);
    col.set(hex(colors[i % colors.length]), i * 3);
  }
  return { pos, col };
}

// Stretch or thin a shape to exactly n points so every shape can morph into every other.
export function fit(shape, n) {
  const m = shape.pos.length / 3, pos = new Float32Array(n * 3), col = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const j = m ? Math.floor((i * 2654435761 % 4294967296) / 4294967296 * m) : 0;
    pos.set(shape.pos.subarray(j * 3, j * 3 + 3), i * 3);
    col.set(shape.col.subarray(j * 3, j * 3 + 3), i * 3);
    pos[i * 3 + 2] += (Math.random() - .5) * .08;
  }
  return { pos, col };
}

export const palette = (...hexes) => hexes.map(hex);
export { hex };

// A THREE.Points cloud that morphs through shapes[0..k] as set(t) goes 0..k.
// Points leave in a staggered wave and swirl outward mid-flight, so every change reads as "breaking apart".
export function createMorph(THREE, shapes, { n = 9000, size = 5, round = true } = {}) {
  const S = shapes.map((s) => fit(s, n));
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(n * 3), col = new Float32Array(n * 3), seed = new Float32Array(n);
  for (let i = 0; i < n; i++) seed[i] = Math.random();
  pos.set(S[0].pos); col.set(S[0].col);
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: { uSize: { value: size * Math.min(2, devicePixelRatio) }, uRound: { value: round ? 1 : 0 } },
    vertexShader: `uniform float uSize; varying vec3 vC; attribute vec3 color;
      void main(){ vC=color; vec4 mv=modelViewMatrix*vec4(position,1.); gl_PointSize=uSize*(10./-mv.z); gl_Position=projectionMatrix*mv; }`,
    fragmentShader: `uniform float uRound; varying vec3 vC;
      void main(){ vec2 p=gl_PointCoord-.5; if(uRound>.5 && dot(p,p)>.25) discard; gl_FragColor=vec4(vC,1.); }`,
  });
  const points = new THREE.Points(geo, mat);
  const ease = (x) => x < .5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2;
  let last = -1;
  function set(t, time = 0) {
    t = Math.max(0, Math.min(S.length - 1, t));
    if (t === last && !time) return;
    last = t;
    const a = Math.min(S.length - 2, Math.floor(t)), f = t - a, A = S[a], B = S[a + 1];
    for (let i = 0; i < n; i++) {
      const k = Math.max(0, Math.min(1, (f - seed[i] * .35) / .65)), e = ease(k), bump = Math.sin(Math.PI * k);
      const j = i * 3, ang = seed[i] * 40 + time * .4;
      pos[j] = A.pos[j] + (B.pos[j] - A.pos[j]) * e + Math.cos(ang) * bump * 2.2;
      pos[j + 1] = A.pos[j + 1] + (B.pos[j + 1] - A.pos[j + 1]) * e + Math.sin(ang * 1.3) * bump * 1.6;
      pos[j + 2] = A.pos[j + 2] + (B.pos[j + 2] - A.pos[j + 2]) * e + Math.sin(ang) * bump * 2.5;
      col[j] = A.col[j] + (B.col[j] - A.col[j]) * e;
      col[j + 1] = A.col[j + 1] + (B.col[j + 1] - A.col[j + 1]) * e;
      col[j + 2] = A.col[j + 2] + (B.col[j + 2] - A.col[j + 2]) * e;
    }
    geo.attributes.position.needsUpdate = true;
    geo.attributes.color.needsUpdate = true;
  }
  set(0);
  return { points, set, count: S.length };
}
