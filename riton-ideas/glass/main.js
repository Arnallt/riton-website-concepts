// The lens: a solid glass R, ray-traced in the fragment shader, over a wall of unreadable scraps.
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* ---------- menu ---------- */
const menuBtn = $('.menu-btn'), menu = $('#menu');
const setMenu = open => { menuBtn.setAttribute('aria-expanded', open); menu.toggleAttribute('data-open', open); };
menuBtn.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
menu.addEventListener('click', e => e.target.closest('a') && setMenu(false));
addEventListener('keydown', e => { if (e.key === 'Escape' && menu.hasAttribute('data-open')) { setMenu(false); menuBtn.focus(); } });

/* ---------- findings: the HTML is the source, the glass only draws it ---------- */
const hero = $('.hero'), stage = $('.stage'), canvas = $('#lens'), live = $('#lens-live');
const picks = $$('.pick');
const findings = picks.map(b => ({
  lines: b.dataset.lines.split('|'), where: b.dataset.where.split('|'), step: b.dataset.step.split('|'),
  say: `In focus: ${b.textContent.trim()}. Where: ${b.dataset.where.replace('|', ' ')}. First step: ${b.dataset.step.replace('|', ' ')}.`,
}));
let current = 0;
function mark(i, announce = true) {
  if (i === current) return;
  current = i;
  picks.forEach((b, n) => b.setAttribute('aria-pressed', n === i));
  if (announce) live.textContent = findings[i].say;
}

const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const idle = window.requestIdleCallback || (f => setTimeout(f, 60));
// Two frames plus idle: the headline and the still are on screen before any of this runs.
requestAnimationFrame(() => requestAnimationFrame(() => idle(() => start().catch(noScene))));
function noScene(err) { if (err) console.warn('Lens scene not started:', err.message); hero.dataset.scene = 'still'; picks.forEach(b => b.disabled = true); }

/* ---------- geometry, in the logo's own units (358 x 372, y down) ---------- */
const BODY = [[0, 0], [286, 0], [358, 124], [286, 248], [358, 372], [215, 372], [143, 248], [215, 124], [72, 124]];
const TRI = [[72, 124], [143, 248], [1, 248]];
const BODY_FACES = [[0, 1, 8], [1, 7, 8], [1, 2, 7], [2, 3, 7], [3, 6, 7], [3, 5, 6], [3, 4, 5]];
const CX = 179, CY = 186, DEPTH = 100;

function buildMesh() {
  const v = [];
  const push = (p, z, n) => v.push(p[0] - CX, p[1] - CY, z, ...n);
  for (const [poly, faces] of [[BODY, BODY_FACES], [TRI, [[0, 1, 2]]]]) {
    for (const f of faces) for (const s of [1, -1]) for (const i of f) push(poly[i], s * DEPTH / 2, [0, 0, s]);
    poly.forEach((a, i) => {
      const b = poly[(i + 1) % poly.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]);
      const n = [(b[1] - a[1]) / l, -(b[0] - a[0]) / l, 0], h = DEPTH / 2;
      for (const [p, z] of [[a, h], [b, h], [b, -h], [a, h], [b, -h], [a, -h]]) push(p, z, n);
    });
  }
  return new Float32Array(v);
}
const EDGES = [BODY, TRI].flatMap(p => p.map((a, i) => [...a, ...p[(i + 1) % p.length]]))
  .map(([a, b, c, d]) => [a - CX, b - CY, c - CX, d - CY]);

/* ---------- shaders ---------- */
const COMMON = `#version 300 es
precision highp float; precision highp int;
uniform vec2 uRes, uAnchor, uPos, uSpot, uPan; uniform float uDpr, uU, uC, uW, uFocus; uniform vec2 uClear; uniform vec3 uTheme; uniform mat3 uM;
uniform vec4 uE[${EDGES.length}]; uniform int uN; // a uniform bound stops D3D unrolling the tracer, which took a minute to compile
uniform sampler2D uTile, uFind;
const vec3 PAPER=vec3(.965,.959,.935), INK=vec3(.078,.110,.122), TEAL=vec3(.118,.369,.427), GOLD=vec3(.831,.659,.294);
float scraps(vec2 w, float l, out float hot){ vec3 t=textureLod(uTile,(w+uPan)/760.,l).rgb; float lo=min(t.r,min(t.g,t.b)); hot=clamp(dot(t-lo,uTheme),0.,1.); return max(t.r,max(t.g,t.b)); }
`;
const VS_WALL = `#version 300 es
in vec2 p; void main(){ gl_Position=vec4(p,.999,1.); }`;
const FS_WALL = COMMON + `
out vec4 o;
float sd(vec2 p, int from){ // signed distance to the logo, or from edge 9 to its loose triangle
  float d=1e9, s=1.; for(int i=from;i<uN;i++){ vec2 a=uE[i].xy,b=uE[i].zw,e=b-a,w=p-a; vec2 q=w-e*clamp(dot(w,e)/dot(e,e),0.,1.); d=min(d,dot(q,q));
    bvec3 c=bvec3(p.y>=a.y,p.y<b.y,e.x*w.y>e.y*w.x); if(all(c)||all(not(c))) s=-s; } return s*sqrt(d); }
void main(){
  vec2 px=vec2(gl_FragCoord.x/uDpr,uRes.y-gl_FragCoord.y/uDpr); vec2 w=(px-uAnchor)*(1.+uW/uC);
  float hot, c=scraps(w,0.,hot);
  // paper is left clean behind the headline
  float veil=smoothstep(uClear.x-60.,uClear.x+260.,px.x)*smoothstep(uClear.y-10.,uClear.y+70.,px.y);
  float foot=smoothstep(0.,90.,uRes.y-px.y)*mix(.3,1.,smoothstep(50.,150.,px.y));
  vec3 col=PAPER*mix(1.012,.985,px.y/uRes.y);
  col=mix(col,mix(INK,TEAL,.35),c*.46*veil*foot);
  col=mix(col,GOLD*.86,hot*uFocus*.85*veil*foot);
  // the shadow turns with the glass
  vec2 s=(w-uPos-vec2(.10,.17)*uU*372.)/uU; float cy=abs(uM[0][0]); s.x/=max(cy+.26*(1.-cy),.2);
  float d=sd(s,0), g=sd(s-vec2(0.,6.),9);
  float sh=1.-smoothstep(-40.,44.,d), core=1.-smoothstep(-34.,-4.,d);
  col*=mix(vec3(1.),vec3(.76,.83,.84),sh*.62);
  col+=vec3(.09,.09,.08)*core;                     // light gathered by the glass
  col=mix(col,col*vec3(1.10,.96,.60),(1.-smoothstep(-30.,22.,g))*uFocus*.8); // and gold through the loose triangle once it has found something
  o=vec4(col,1.);
}`;
const VS_R = `#version 300 es
in vec3 p; in vec3 n; uniform vec2 uRes,uAnchor,uPos; uniform float uU,uC; uniform mat3 uM; out vec3 vO; flat out vec3 vN;
void main(){ vO=p; vN=n; vec3 P=uM*p*uU+vec3(uPos,0.); float w=(uC-P.z)/uC; vec2 s=uAnchor+P.xy/w; vec2 c=vec2(s.x/uRes.x*2.-1.,1.-s.y/uRes.y*2.); gl_Position=vec4(c*w,2.*w-1.5,w); }`;
const FS_R = COMMON + `
in vec3 vO; flat in vec3 vN; out vec4 o; const float H=${(DEPTH / 2).toFixed(1)}, BV=7.;
vec3 bevel(vec3 p, vec3 n){ // rounds the arris so it catches light
  if(abs(n.z)>.5){ float d=1e9; vec2 m=vec2(0.); for(int i=0;i<uN;i++){ vec2 a=uE[i].xy,e=uE[i].zw-a,w=p.xy-a; float l=length(w-e*clamp(dot(w,e)/dot(e,e),0.,1.)); if(l<d){d=l; m=normalize(vec2(e.y,-e.x));} }
    float k=1.-clamp(d/BV,0.,1.); return normalize(n+vec3(m,0.)*k*k*.95); }
  float k=1.-clamp((H-abs(p.z))/BV,0.,1.); return normalize(n+vec3(0.,0.,sign(p.z))*k*k*.95); }
vec3 env(vec3 d){ // a daylit studio: tall window upper left, dark board to the right
  float up=-d.y; vec3 c=mix(vec3(.60,.70,.71),vec3(.99,.985,.955),smoothstep(-.6,.55,up));
  vec2 q=d.xy/max(abs(d.z),.12);
  float win=smoothstep(-2.4,-2.2,q.x)*(1.-smoothstep(-.62,-.5,q.x))*smoothstep(.25,.35,-q.y)*(1.-smoothstep(2.6,2.9,-q.y));
  win*=1.-.75*(1.-smoothstep(.03,.06,abs(q.x+1.45))); c+=win*vec3(1.1,1.08,1.0);
  c=mix(c,vec3(.05,.20,.25),smoothstep(.45,.95,d.x)*.85); c=mix(c,vec3(.10,.27,.32),smoothstep(.35,.95,d.y)*.6); 
  c+=vec3(1.,1.,.97)*1.1*smoothstep(-.56,-.40,q.x+q.y*.55)*(1.-smoothstep(-.33,-.27,q.x+q.y*.55))*step(0.,d.z); return c; }
vec3 through(vec2 w, float rough){ // the wall as the glass shows it
  float hot,c=scraps(w,rough,hot); vec3 col=PAPER*1.035;
  col=mix(col,mix(INK,TEAL,.35),c*.50*(1.-uFocus*.86)); col=mix(col,GOLD,hot*(1.-uFocus)*.5);
  vec2 q=(w-uSpot)/(uU*(1.+uW/uC)); vec2 uv=(q+vec2(${CX}.,${CY}.))/vec2(358.,372.);
  if(uv.x>0.&&uv.y>0.&&uv.x<1.&&uv.y<1.){ float l=max((1.-uFocus)*5.,rough+.6); float r=(1.-uFocus)*.014; vec3 f=vec3(0.);
    for(int i=0;i<4;i++){ vec2 k=vec2(i&1,i>>1)*2.-1.; f+=textureLod(uFind,uv+k*r,l).rgb*.25; }
    float a=smoothstep(.0,.6,uFocus); col=mix(col,mix(vec3(1.,.86,.52),GOLD*1.02,uv.y*2.4-.7),f.b*a); col=mix(col,TEAL,f.g*a); col=mix(col,INK,f.r*a); }
  return col; }
vec3 trace(vec3 p, vec3 d, float ior, float rough){ // inside the glass: up to five faces, total internal reflection included
  float path=0.; vec3 c=vec3(1.); bool inside=true;
  for(int b=0;b<uN/2-1;b++) if(inside){
    float z=d.z<0.?-1.:1., t=(z*H-p.z)/(z*max(abs(d.z),1e-5)); vec3 n=vec3(0.,0.,z); // no if around these: D3D drops the assignment
    for(int i=0;i<uN;i++){ vec2 a=uE[i].xy,e=uE[i].zw-a,m=vec2(e.y,-e.x); float dn=dot(d.xy,m), s=dn>1e-5?dot(a-p.xy,m)/dn:1e9;
      float k=dot(p.xy+d.xy*min(s,1e4)-a,e)/dot(e,e); if(s>.02&&s<t&&k>=0.&&k<=1.){ t=s; n=vec3(m/length(m),0.); } }
    p+=d*t; path+=t; vec3 nb=bevel(p,n); rough=max(rough,(1.-dot(nb,n))*45.); if(dot(nb,d)<.02) nb=n;
    vec3 r=refract(d,-nb,ior);
    if(dot(r,r)>0.){ inside=false; vec3 P=uM*p*uU+vec3(uPos,0.), D=uM*r; c=env(D);
      if(D.z<-.08){ vec2 w=P.xy+D.xy*((-uW-P.z)/D.z); c=mix(through(w,min(rough,4.6)),c,1.-smoothstep(.12,.55,-D.z)); } }
    else d=reflect(d,-n);
  }
  if(inside) c=env(uM*d)*.8;
  return c*exp(-max(path-104.,0.)*vec3(.0105,.0034,.0027))*vec3(.945,.985,.98); }
void main(){
  vec3 dx=dFdx(vO), dy=dFdy(vO), sum=vec3(0.); float edge=abs(vN.z)<.5?1.:0.;
  for(int i=0;i<uN/4;i++) edge=max(edge,length(bevel(vO+(dx+dy)*float(i-1)*2.,vN)-vN));
  int count=edge>.001?uN/3:1; // the flat middle needs one sample; edges and sides get four
  for(int i=0;i<count;i++){
    float a=float(i)*1.5708+.46; vec3 q=count>1?vO+(dx*cos(a)+dy*sin(a))*.42:vO;
    vec3 D=normalize(uM*q*uU+vec3(uPos,-uC)), d=D*uM, n=bevel(q,vN); if(dot(n,d)>-.02) n=vN; float ro=(1.-dot(n,vN))*45.;
    vec3 c=vec3(0.); // three wavelengths, slightly different glass for each
    for(int k=0;k<uN/4;k++){ float ior=1.490+.017*float(k); vec3 m=vec3(k==0,k==1,k==2); c+=m*trace(q,refract(d,n,1./ior),ior,ro); }
    c.r=min(c.r,c.g*1.3); c.g=min(c.g,max(c.r,c.b)*1.1); // where only one wavelength escapes, keep the split inside the palette
    float F=.04+.96*pow(1.-clamp(-dot(n,d),0.,1.),5.); vec3 R=env(uM*reflect(d,n));
    sum+=min(c*(1.-F)+R*F+max(R-1.02,0.)*.05,1.);
  }
  o=vec4(sum/float(count),1.);
}`;

/* ---------- textures ---------- */
const rnd = (s => () => (s = (s * 16807) % 2147483647) / 2147483647)(2027);
const WORDS = 'release again weekend estimate nobody asked meeting moved cancelled handover ticket between teams owner waiting decided without told late review promised date sprint quiet manager answer changed priority scope hiring load notes budget repeat unclear shift rota lead ops stuck twice still'.split(' ');
const THEMES = ['#f00', '#0f0', '#00f'];
// Shuffled word fragments, cut mid-word and blurred: nothing on the wall is, or could be, a sentence.
function tile() {
  const S = 1024, k = S / 760, a = new OffscreenCanvas(S, S).getContext('2d');
  a.fillStyle = '#000'; a.fillRect(0, 0, S, S); a.scale(k, k); a.textBaseline = 'middle';
  for (let y = 8; y < 760; y += 17) {
    let x = rnd() * 40; const row = [];
    while (x < 740) {
      const len = 2 + rnd() * 4 | 0, r = rnd(); a.fillStyle = r < .1 ? THEMES[0] : r < .2 ? THEMES[1] : r < .3 ? THEMES[2] : `rgb(${Array(3).fill(120 + rnd() * 135 | 0)})`;
      a.font = `${rnd() < .25 ? 600 : 450} ${12 + rnd() * 2.5}px "Instrument Sans", sans-serif`;
      let s = ''; for (let i = 0; i < len; i++) { const w = WORDS[rnd() * WORDS.length | 0]; s += (rnd() < .45 ? w.slice(1 + rnd() * 2 | 0) : rnd() < .4 ? w.slice(0, -2) : w) + ' '; }
      const w = a.measureText(s).width; if (x + w > 752) break;
      a.fillText(s, x, y + rnd() * 3); x += w + 10 + rnd() * 34;
    }
  }
  const b = new OffscreenCanvas(S, S).getContext('2d'), n = 14; // average of offsets: a blur that also works in Safari
  for (let i = 0; i < n; i++) { const g = i * 2.4, r = 3 * Math.sqrt((i + .5) / n) * k; b.globalAlpha = 1 / (i + 1);
    const dx = Math.cos(g) * r, dy = Math.sin(g) * r; for (const ox of [-S, 0, S]) for (const oy of [-S, 0, S]) if (Math.abs(ox + dx) < S && Math.abs(oy + dy) < S) b.drawImage(a.canvas, ox + dx, oy + dy); }
  return b.canvas;
}
// A finding, set to the slant of the R: statement in the bar, team in the bowl, first step in the leg.
function findingImage(f) {
  const K = 3, x = new OffscreenCanvas(358 * K, 372 * K).getContext('2d'); x.scale(K, K); x.fillStyle = '#000'; x.fillRect(0, 0, 358, 372);
  x.globalCompositeOperation = 'lighter'; x.textBaseline = 'alphabetic';
  let size = 28.5; const set = s => x.font = `620 ${s}px "Funnel Display", sans-serif`;
  for (set(size); Math.max(...f.lines.map(l => x.measureText(l).width)) > 230; set(size -= .5));
  x.fillStyle = '#f00'; const lead = 31;
  f.lines.forEach((l, i) => { const y = 46 + i * lead; x.fillText(l, 33 + (y - 8) * 72 / 124, y); });
  const small = (label, rows, y0, edge) => { x.fillStyle = '#0f0'; x.font = '600 12.5px "Instrument Sans", sans-serif'; x.fillText(label, edge(y0) , y0);
    x.fillStyle = '#f00'; x.font = '600 16px "Instrument Sans", sans-serif'; rows.forEach((r, i) => { const y = y0 + 20 + i * 19; x.fillText(r, edge(y), y); }); };
  small('Where', f.where, 166, y => 215 - (y - 124) * 71 / 124 + 26);
  small('First step', f.step, 283, y => 143 + (y - 248) * 72 / 124 + 22);
  x.fillStyle = '#00f'; x.beginPath(); x.moveTo(72, 124); x.lineTo(143, 248); x.lineTo(1, 248); x.fill();
  return x.canvas;
}

/* ---------- scene ---------- */
async function start() {
  if (typeof OffscreenCanvas === 'undefined') return noScene();
  const gl = canvas.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'low-power' });
  if (!gl) return noScene();
  await Promise.all(['620 30px "Funnel Display"', '600 16px "Instrument Sans"'].map(f => document.fonts.load(f)));

  const par = gl.getExtension('KHR_parallel_shader_compile');
  const program = async (vs, fs) => {
    const p = gl.createProgram();
    for (const [t, s] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) { const sh = gl.createShader(t); gl.shaderSource(sh, s); gl.compileShader(sh); gl.attachShader(p, sh); }
    gl.linkProgram(p);
    while (par && !gl.getProgramParameter(p, par.COMPLETION_STATUS_KHR)) await new Promise(f => setTimeout(f, 30)); // never block the page
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getAttachedShaders(p).map(s => gl.getShaderInfoLog(s)).join('\n') || gl.getProgramInfoLog(p));
    const u = {}; for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const n = gl.getActiveUniform(p, i).name; u[n.replace('[0]', '')] = gl.getUniformLocation(p, n); }
    gl.useProgram(p); gl.uniform4fv(u.uE, EDGES.flat()); gl.uniform1i(u.uN, EDGES.length); if (u.uTile) gl.uniform1i(u.uTile, 0); if (u.uFind) gl.uniform1i(u.uFind, 1);
    return { p, u };
  };
  const texture = (img, wrap) => {
    const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrap); return t;
  };
  const vao = (p, data, attrs) => {
    const v = gl.createVertexArray(); gl.bindVertexArray(v); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    const stride = attrs.reduce((s, a) => s + a[1], 0) * 4; let off = 0;
    for (const [n, c] of attrs) { const l = gl.getAttribLocation(p, n); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, c, gl.FLOAT, false, stride, off); off += c * 4; } return v;
  };
  const [wall, glass] = await Promise.all([program(VS_WALL, FS_WALL), program(VS_R, FS_R)]);
  const mesh = buildMesh(), wallVao = vao(wall.p, new Float32Array([-1, -1, 3, -1, -1, 3]), [['p', 2]]), rVao = vao(glass.p, mesh, [['p', 3], ['n', 3]]);
  const tileTex = texture(tile(), gl.REPEAT), findTex = findings.map(f => texture(findingImage(f), gl.CLAMP_TO_EDGE));
  gl.enable(gl.DEPTH_TEST);

  /* layout: the stage box decides where the lens can go */
  let W, H, dpr, ax, ay, size, follow, clear, spots;
  function layout() {
    const h = hero.getBoundingClientRect(), s = stage.getBoundingClientRect(); W = h.width; H = h.height;
    dpr = Math.min(devicePixelRatio || 1, 2); if (W * H * dpr * dpr > 3.4e6) dpr = Math.max(1, Math.sqrt(3.4e6 / (W * H)));
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    ax = s.left - h.left + s.width / 2; ay = s.top - h.top + s.height / 2;
    const narrow = W < 900; clear = narrow ? [-400, s.top - h.top] : [s.left - h.left - 40, -100];
    size = Math.min(s.height * (narrow ? .86 : .84), s.width * (narrow ? .78 : .62) / .962);
    const sx = Math.max(narrow ? 110 : 80, (s.width - size * .962) / 2 - 24), sy = (s.height - size) / 2;
    follow = narrow ? .22 : 1; // on a phone the wall slides under the glass instead
    spots = [[-sx, -sy * .35], [0, sy * .5], [sx, -sy * .6]];
  }
  layout();

  /* motion state */
  const REST = -.2; // rests a little turned, so its thickness shows
  const st = { x: spots[0][0], y: spots[0][1], vx: 0, vy: 0, yaw: REST, vyaw: 0, pitch: .045, vp: 0 };
  let target = 0, turns = 0, tiltX = 0, tiltY = 0, drag = null, clock = 0;
  const TAU = Math.PI * 2, SPIN = .0052; // radians of turn for each pixel dragged
  const nearest = (x, y) => spots.reduce((b, s, i) => { const d = Math.hypot(s[0] - x, (s[1] - y) * .6); return d < b[1] ? [i, d] : b; }, [0, 1e9])[0];

  function step(dt) {
    const sway = reduce.matches ? 0 : Math.sin(clock * .42) * .11;
    if (!drag) {
      const [tx, ty] = spots[target], ty2 = turns * TAU + (reduce.matches ? REST : REST + sway + tiltX);
      st.vx += ((tx - st.x) * 90 - st.vx * 16) * dt; st.vy += ((ty - st.y) * 90 - st.vy * 16) * dt; st.x += st.vx * dt; st.y += st.vy * dt;
      st.vyaw += ((ty2 - st.yaw) * 24 - st.vyaw * 8) * dt; st.yaw += st.vyaw * dt;
    }
    const pt = reduce.matches ? .045 : .045 + tiltY + (drag ? drag.pitch : 0) + Math.sin(clock * .31) * .03;
    st.vp += ((pt - st.pitch) * 60 - st.vp * 14) * dt; st.pitch += st.vp * dt; clock += dt;
  }
  const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

  function draw() {
    const i = nearest(st.x, st.y), s = spots[i], gap = Math.abs(spots[1][0] - spots[0][0]);
    const off = Math.hypot(s[0] - st.x, s[1] - st.y) / gap;
    const focus = (1 - smooth(.1, .46, off)) * smooth(.5, .9, Math.cos(st.yaw));
    if (drag && drag.moved) mark(i);
    const cy = Math.cos(st.yaw), sy = Math.sin(st.yaw), cp = Math.cos(st.pitch), sp = Math.sin(st.pitch);
    const m = [cy, sp * sy, -cp * sy, 0, cp, sp, sy, -sp * cy, cp * cy]; // column-major Rx * Ry
    const px = st.x * follow, py = st.y * follow, C = size * 3.6, Wd = size * .34, k = 1 + Wd / C;
    gl.viewport(0, 0, canvas.width, canvas.height); gl.clear(gl.DEPTH_BUFFER_BIT);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tileTex); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, findTex[i]);
    for (const [{ p, u }, v, n] of [[wall, wallVao, 3], [glass, rVao, mesh.length / 6]]) {
      gl.useProgram(p); gl.bindVertexArray(v); const d = dpr;
      gl.uniform2f(u.uRes, canvas.width / d, canvas.height / d); gl.uniform2f(u.uAnchor, ax, ay); gl.uniform2f(u.uPos, px, py);
      // the finding is fixed to the wall; the glass slides over it
      gl.uniform2f(u.uSpot, (px + (s[0] - st.x) * .7) * k, (py + (s[1] - st.y) * .7) * k); gl.uniform2f(u.uPan, st.x * (1 - follow), 0);
      gl.uniform1f(u.uU, size / 372); gl.uniform1f(u.uC, C); gl.uniform1f(u.uW, Wd); gl.uniform1f(u.uFocus, focus); gl.uniform2fv(u.uClear, clear); gl.uniform1f(u.uDpr, d);
      gl.uniform3f(u.uTheme, +(i === 0), +(i === 1), +(i === 2)); gl.uniformMatrix3fv(u.uM, false, m);
      gl.drawArrays(gl.TRIANGLES, 0, n);
    }
  }

  /* loop: only while on screen, half rate when nobody is touching it */
  let raf = 0, last = 0, seen = true, skip = false, dead = false;
  const busy = () => drag || Math.abs(st.vx) + Math.abs(st.vy) > 4 || Math.abs(st.vyaw) > .25;
  function frame(now) {
    raf = requestAnimationFrame(frame);
    if (!busy() && (skip = !skip)) return;
    let dt = Math.min(.05, (now - last) / 1000 || .016); last = now; for (; dt > 0; dt -= 1 / 120) step(Math.min(dt, 1 / 120)); draw();
  }
  function run() {
    const on = seen && !document.hidden && !dead;
    if (reduce.matches && on && !drag) { cancelAnimationFrame(raf); raf = 0; Object.assign(st, { x: spots[target][0], y: spots[target][1], vx: 0, vy: 0, yaw: REST, vyaw: 0, pitch: .045 }); turns = 0; draw(); return; }
    if (on && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); } else if (!on) { cancelAnimationFrame(raf); raf = 0; }
  }
  function go(i, spin) { const d = Math.sign(i - target); target = i; if (spin && d) turns += d; mark(i); run(); }

  picks.forEach((b, i) => b.addEventListener('click', e => go(i, e.detail > 0))); // keyboard clicks skip the flourish
  $('.picks').addEventListener('keydown', e => {
    const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return;
    e.preventDefault(); const i = Math.min(2, Math.max(0, target + d)); go(i, false); picks[i].focus();
  });

  /* drag: 1:1 while held, spring with the release velocity after */
  const at = e => { const r = hero.getBoundingClientRect(); return [e.clientX - r.left - ax, e.clientY - r.top - ay]; };
  const band = (v, lo, hi) => v < lo ? lo + (v - lo) * .25 : v > hi ? hi + (v - hi) * .25 : v;
  stage.addEventListener('pointerdown', e => {
    if (!e.isPrimary || e.button) return;
    stage.setPointerCapture(e.pointerId); const mouse = e.pointerType !== 'touch';
    drag = { id: e.pointerId, sx: e.clientX, sy: e.clientY, x: st.x, y: st.y, yaw: st.yaw, mouse, pitch: 0, moved: false, trail: [[e.timeStamp, e.clientX, e.clientY]] }; st.vx = st.vy = st.vyaw = 0; run();
  });
  stage.addEventListener('pointermove', e => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.sx, dy = e.clientY - drag.sy; if (!drag.moved && Math.hypot(dx, dy) < 5) return;
    if (!drag.moved) { drag.moved = true; drag.sx = e.clientX; drag.sy = e.clientY; stage.dataset.held = ''; return; }
    st.x = band(drag.x + dx, spots[0][0], spots[2][0]); if (drag.mouse) { st.y = band(drag.y + dy, spots[2][1], spots[1][1]); drag.pitch = Math.max(-.5, Math.min(.5, -dy * .0022)); }
    st.yaw = drag.yaw + dx * SPIN; drag.trail.push([e.timeStamp, e.clientX, e.clientY]); if (drag.trail.length > 6) drag.trail.shift();
    if (reduce.matches) draw();
  });
  const drop = e => {
    if (!drag || e.pointerId !== drag.id) return;
    const d = drag; drag = null; delete stage.dataset.held;
    if (!d.moved) { if (e.type === 'pointerup') { const [x, y] = at(e), n = nearest(x, y); go(n, true); } else run(); return; }
    const old = d.trail.find(t => e.timeStamp - t[0] < 110), fin = d.trail.at(-1);
    if (old && fin[0] > old[0]) { const s = 1000 / (fin[0] - old[0]); st.vx = (fin[1] - old[1]) * s; st.vy = d.mouse ? (fin[2] - old[2]) * s : 0; st.vyaw = st.vx * SPIN; }
    turns = Math.round((st.yaw + st.vyaw * .6) / TAU); target = nearest(st.x + st.vx * .12, st.y + st.vy * .12); mark(target); run();
  };
  stage.addEventListener('pointerup', drop); stage.addEventListener('pointercancel', drop); stage.addEventListener('lostpointercapture', drop);
  if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
    hero.addEventListener('pointermove', e => { if (reduce.matches) return; const [x, y] = at(e); tiltX = Math.max(-1, Math.min(1, x / 700)) * .17; tiltY = Math.max(-1, Math.min(1, y / 450)) * -.11; });
    hero.addEventListener('pointerleave', () => { tiltX = tiltY = 0; });
  }

  new ResizeObserver(() => { layout(); if (!drag) { st.x = spots[target][0]; st.y = spots[target][1]; } draw(); run(); }).observe(hero);
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; run(); }).observe(hero);
  document.addEventListener('visibilitychange', run); reduce.addEventListener('change', run);
  canvas.addEventListener('webglcontextlost', () => { dead = true; run(); noScene(new Error('context lost')); });
  canvas.lens = { st, spots: () => spots, target: () => target, running: () => !!raf }; // read by the interaction test
  draw(); hero.dataset.scene = 'live'; run();
}
