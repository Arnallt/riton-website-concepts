// Clay renderer. Every body is one to three rounded triangles, ray-marched in a small quad, so pieces
// can melt into each other (smooth minimum) and the light stays put while they turn.
// The view is an oblique projection: the top face lands on screen at exactly its 2D position.

export const UNIT = 143; // side of one triangle in the logo's own coordinates
const T = [
  [0, 0, 143, 0, 72, 124], [143, 0, 215, 124, 72, 124], [143, 0, 286, 0, 215, 124],
  [286, 0, 358, 124, 215, 124], [215, 124, 358, 124, 286, 248], [215, 124, 286, 248, 143, 248],
  [143, 248, 286, 248, 215, 372], [286, 248, 358, 372, 215, 372], [72, 124, 143, 248, 1, 248],
];
// Centre of each logo triangle, in triangle sides, from the middle of the 358 x 372 box.
export const SLOTS = T.map(([a, b, c, d, e, f], i) => ({
  x: ((a + c + e) / 3 - 179) / UNIT,
  y: ((b + d + f) / 3 - 186) / UNIT,
  up: [1, 3, 5, 7, 8].includes(i),
}));
export const THICK = 0.25, LEAN = 0.42; // piece height in sides; how far the front wall shows

const VERT = `#version 300 es
uniform vec4 uRect; uniform vec2 uView; out vec2 vP;
void main(){ vec2 q=vec2(gl_VertexID&1,gl_VertexID>>1); vP=mix(uRect.xy,uRect.zw,q);
 gl_Position=vec4(vP.x/uView.x*2.-1.,1.-vP.y/uView.y*2.,0.,1.); }`;

const COMMON = `#version 300 es
precision highp float; precision highp int;
in vec2 vP; out vec4 o;
uniform vec4 uTri[3]; uniform int uN; uniform float uS,uK,uLift,uSeed;
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float tri(vec2 p,float r){const float k=1.7320508;p.x=abs(p.x)-r;p.y+=r/k;
 if(p.x+k*p.y>0.)p=vec2(p.x-k*p.y,-k*p.x-p.y)*.5;p.x-=clamp(p.x,-2.*r,0.);return -length(p)*sign(p.y);}
float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
vec2 local(int i,vec2 p){return rot(uTri[i].z)*(p-uTri[i].xy);}
float flat2(vec2 p){float d=1e5,R=uS*.105;
 for(int i=0;i<uN;i++){vec2 q=local(i,p);float t=tri(vec2(q.x,-q.y*uTri[i].w),uS*.5-R*1.7320508)-R;d=i==0?t:smin(d,t,uK);}
 return d;}
`;

const SHADOW = COMMON + `
void main(){ float H=uS*${THICK};
 vec2 p=vP-vec2(0.,H*${LEAN});
 float l=uLift*uS*.22;
 float a=flat2(p-vec2(.05,.03)*uS-l*.4), b=flat2(p-vec2(.15,.15)*uS-l);
 float c=(1.-smoothstep(-.02*uS,.07*uS+l*.4,a))*.42*(1.-uLift*.4);
 float w=(1.-smoothstep(-.16*uS-l*.5,.24*uS+l,b))*.46;
 float s=1.-(1.-c)*(1.-w);
 o=vec4(vec3(.012,.085,.11)*s,s); }`;

const CLAY = COMMON + `
uniform float uGold,uWarm,uDpr; uniform sampler2D uText;
uniform vec4 uCell[4]; uniform vec4 uCellBox[4]; uniform float uCellA[4]; uniform vec4 uBody;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
int nearest(vec2 p){int b=0;float m=1e9;for(int i=0;i<uN;i++){vec2 d=p-uTri[i].xy;float l=dot(d,d);if(l<m){m=l;b=i;}}return b;}
float seedOf(int i){return uSeed+float(i)*3.7;}
// slow, hand-made unevenness, fixed to the piece
float lump(vec2 p){int i=nearest(p);vec2 q=local(i,p)/uS;float s=seedOf(i);
 float near=1.;for(int j=0;j<uN;j++)if(j!=i)near=min(near,smoothstep(0.,.16,(distance(p,uTri[j].xy)-distance(p,uTri[i].xy))/uS));
 return near*(vn(q*4.+s*7.1)-.5)*.03+near*(vn(q*9.+s*3.3)-.5)*.012;}
float top(vec2 p,float d){ // pressed thumbs near two corners
 float t=0.;for(int i=0;i<uN;i++){vec2 q=local(i,p)/uS;float s=seedOf(i);float a=1.5708*uTri[i].w+2.0944*floor(fract(s*.37)*3.);
  vec2 c=vec2(cos(a),-sin(a))*.33;q-=c;t+=exp(-dot(q,q)*95.)*.035-exp(-dot(q+c,q+c)*9.)*.03;}
 return -t*(1.-uGold*.6);}
float map(vec3 p,float lm){float H=uS*${THICK},e=uS*.085;float d=flat2(p.xy)+lm*uS*.55;
 vec2 q=vec2(d+e,p.z-H-uS*(top(p.xy,d)+lm*.6)+e);return min(max(q.x,q.y),0.)+length(max(q,0.))-e;}
float skin(vec2 q,float s){ // grain and one fingerprint, only ever used as a bump
 float g=vn(q*46.+s)*.6+vn(q*110.+s)*.4+vn(vec2(q.x*16.,q.y*70.)+s)*.5;
 float a=2.0944*floor(fract(s*.71)*3.)+.5;vec2 c=q-vec2(cos(a),sin(a))*.24;c=rot(s)*c;c.y*=.72;
 c+=.05*(vec2(vn(q*11.+s),vn(q*11.+s+9.))-.5);float r=length(c)+.02*vn(c*15.+s);
 return g*.0024+sin(r*290.)*.0009*step(.45,fract(s*.53))*smoothstep(.12,.05,length(c));}
void main(){
 float H=uS*${THICK},s=${LEAN},zt=H+uS*.05;
 vec3 d=normalize(vec3(0.,-s,-1.));vec3 p=vec3(vP.x,vP.y+(zt-H)*s,zt);
 float t=0.,m=0.,near=1e5;float lm=lump(vP);
 for(int i=0;i<34;i++){m=map(p,lm);near=min(near,m);if(m<.12||p.z<0.)break;p+=d*m*.86;}
 float a=1.-smoothstep(.1,1.1/uDpr+.15,near);
 if(a<=0.)discard;
 p.z=max(p.z,0.);
 vec2 e=vec2(.9,0.);
 vec3 n=normalize(vec3(map(p+e.xyy,lump(p.xy+e.xy))-map(p-e.xyy,lump(p.xy-e.xy)),
  map(p+e.yxy,lump(p.xy+e.yx))-map(p-e.yxy,lump(p.xy-e.yx)),map(p+e.yyx,lm)-map(p-e.yyx,lm)));
 int id=nearest(p.xy);float sd=seedOf(id);vec2 q=local(id,p.xy)/uS;float w=.0045;
 float k0=skin(q,sd);vec2 g=vec2(skin(q+vec2(w,0),sd)-k0,skin(q+vec2(0,w),sd)-k0)/w;g=g*rot(uTri[id].z);
 n=normalize(n-vec3(g*(1.-uGold*.35),0.)*.9);
 // words: ink sitting in a shallow stamped groove
 float ink=0.;vec2 tg=vec2(0);
 for(int i=0;i<4;i++){if(uCellA[i]<=.004)continue;
  vec2 l=i<3?local(i,p.xy):rot(uBody.z)*(p.xy-uBody.xy);vec2 u=l/uCellBox[i].xy+.5;
  if(u.x<0.||u.y<0.||u.x>1.||u.y>1.)continue;vec2 v=uCell[i].xy+u*uCell[i].zw;
  ink=max(ink,textureLod(uText,v,0.).a*uCellA[i]);
  vec2 x=vec2(1.4)*uCell[i].zw/uCellBox[i].xy;
  float b=textureLod(uText,v,1.).a;tg+=vec2(textureLod(uText,v+vec2(x.x,0),1.).a-b,textureLod(uText,v+vec2(0,x.y),1.).a-b)*uCellA[i];}
 n=normalize(n+vec3(tg,0.)*.55);
 vec3 L=normalize(vec3(-.5,-.62,.86));
 float dl=dot(n,L);float dif=max(dl,0.)*.86+max((dl+.45)/1.45,0.)*.14;
 vec3 cream=vec3(.925,.895,.82),gold=vec3(.815,.64,.29);
 float mt=vn(q*7.+sd)*.6+vn(q*19.+sd)*.4;
 vec3 c=mix(cream*(.985+.03*sin(sd*5.)),mix(cream,gold,.42),uWarm*(1.-uGold));c=mix(c,gold,uGold);
 c*=.95+.1*mt;c*=c;
 float ao=mix(.5,1.,smoothstep(0.,H*.8,p.z));
 float fl=flat2(p.xy);ao*=mix(.8,1.,smoothstep(-.002,-.05,fl/uS)*step(.5,n.z)+step(n.z,.5));
 vec3 sky=mix(vec3(.18,.36,.41),vec3(.47,.49,.48),n.z*.5+.5);sky=mix(sky,vec3(.36,.36,.3),uGold*.5*(1.-n.z));
 vec3 col=c*(vec3(1.0,.965,.9)*dif*.83+sky*ao);
 vec3 hv=normalize(L+vec3(0.,.35,1.));float sp=pow(max(dot(n,hv),0.),22.);
 col+=vec3(1.,.95,.85)*sp*.035*ao;
 col+=c*vec3(.9,.35,.12)*.09*(1.-smoothstep(0.,.5,abs(dl)));
 col=mix(col,vec3(.0065,.0125,.015),ink);
 col=sqrt(clamp(col,0.,1.));
 o=vec4(col*a,a); }`;

export function createClay(canvas) {
  const gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'high-performance' });
  if (!gl) return null;
  let P, tex, W = 0, H = 0, dpr = 1, atlas;
  const program = (fs) => {
    const p = gl.createProgram();
    for (const [t, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, fs]]) {
      const s = gl.createShader(t); gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(p, s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) throw Error(gl.getShaderInfoLog(s));
    }
    gl.linkProgram(p);
    const u = {};
    for (let i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS) || 0; i < n; i++) {
      const name = gl.getActiveUniform(p, i).name; u[name.replace('[0]', '')] = gl.getUniformLocation(p, name);
    }
    return { p, u };
  };
  const upload = () => {
    tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex);
    if (atlas) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, atlas);
    else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  };
  const init = () => {
    P = [program(SHADOW), program(CLAY)];
    gl.bindVertexArray(gl.createVertexArray());
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.clearColor(0, 0, 0, 0);
    upload();
  };
  init();

  const triBuf = new Float32Array(12), cell = new Float32Array(16), box = new Float32Array(16), cellA = new Float32Array(4);
  // body: {parts:[{x,y,a,up,cell,ink}], k, gold, warm, lift, seed, label:{x,y,a,cell,ink}}
  function pass(b, S, i) {
    const { p, u } = P[i];
    gl.useProgram(p);
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    cellA.fill(0);
    b.parts.forEach((q, j) => {
      triBuf.set([q.x, q.y, q.a, q.up ? 1 : -1], j * 4);
      x0 = Math.min(x0, q.x); x1 = Math.max(x1, q.x); y0 = Math.min(y0, q.y); y1 = Math.max(y1, q.y);
      if (i && q.ink > 0) { cell.set(q.cell.uv, j * 4); box.set([q.cell.w, q.cell.h, 0, 0], j * 4); cellA[j] = q.ink; }
    });
    const r = S * 0.62;
    gl.uniform4f(u.uRect, x0 - r, y0 - r, x1 + r + (i ? 0 : S * (0.35 + 0.5 * (b.lift || 0))), y1 + r + S * (i ? 0.12 : 0.5 + 0.5 * (b.lift || 0)));
    gl.uniform2f(u.uView, W, H);
    gl.uniform4fv(u.uTri, triBuf); gl.uniform1i(u.uN, b.parts.length);
    gl.uniform1f(u.uS, S); gl.uniform1f(u.uK, Math.max(0.5, b.k * S)); gl.uniform1f(u.uLift, b.lift || 0);
    if (i) {
      if (b.label && b.label.ink > 0) { cell.set(b.label.cell.uv, 12); box.set([b.label.cell.w, b.label.cell.h, 0, 0], 12); cellA[3] = b.label.ink; gl.uniform4f(u.uBody, b.label.x, b.label.y, b.label.a, 0); }
      gl.uniform1f(u.uSeed, b.seed); gl.uniform1f(u.uGold, b.gold); gl.uniform1f(u.uWarm, b.warm); gl.uniform1f(u.uDpr, dpr);
      gl.uniform4fv(u.uCell, cell); gl.uniform4fv(u.uCellBox, box); gl.uniform1fv(u.uCellA, cellA);
    }
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  return {
    onlost(lost, back) {
      canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); lost(); });
      canvas.addEventListener('webglcontextrestored', () => { init(); back(); });
    },
    resize(w, h, d) {
      W = w; H = h; dpr = d;
      canvas.width = Math.round(w * d); canvas.height = Math.round(h * d);
      gl.viewport(0, 0, canvas.width, canvas.height);
    },
    setAtlas(c) { atlas = c; gl.deleteTexture(tex); upload(); },
    draw(bodies, S) {
      gl.clear(gl.COLOR_BUFFER_BIT);
      const order = [...bodies].sort((a, b) => a.y - b.y);
      for (const up of [false, true]) for (const i of [0, 1]) for (const b of order) if ((b.lift > 0.05) === up) pass(b, S, i);
    },
  };
}
