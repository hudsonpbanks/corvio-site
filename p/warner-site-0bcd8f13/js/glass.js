// Raw WebGL2, no library. A sheet of glass in front of Warner's own photo: sprinkler spray fogs it, drops gather, run and clear a path; a finger wipes it.
// Fogged glass in front of his own blow-out photo. Drag to wipe it.
(async()=>{const photoUrl='img/glass.webp';
const q = new URLSearchParams(''), still = null, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const small = q.has('phone') || matchMedia('(max-width:760px),(pointer:coarse)').matches;
const el = document.querySelector('.glass picture'), cv = document.querySelector('.glass canvas'); if(!el)return; const pad = document.querySelector('.glass-in'), tip = document.querySelector('[data-gtip]');
const g = cv.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: still !== null });
if(!g){tip?.remove();cv.remove();return}
const HF = !!(g.getExtension('EXT_color_buffer_float') || g.getExtension('EXT_color_buffer_half_float'));
const N = `float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}`;
const FULL = `#version 300 es
in vec2 p;out vec2 u;void main(){u=p*.5+.5;gl_Position=vec4(p,0.,1.);}`;
const prog = (vs, fs) => { const o = g.createProgram(); for (const [t, s] of [[g.VERTEX_SHADER, vs], [g.FRAGMENT_SHADER, '#version 300 es\nprecision highp float;out vec4 o;' + fs]]) { const h = g.createShader(t); g.shaderSource(h, s); g.compileShader(h); if (!g.getShaderParameter(h, g.COMPILE_STATUS)) console.error(g.getShaderInfoLog(h)); g.attachShader(o, h); } g.bindAttribLocation(o, 0, 'p'); g.linkProgram(o); const c = {}; return { o, u: n => c[n] ??= g.getUniformLocation(o, n) }; };
// drops as soft height bumps, added together so close ones pull into one
const pDrop = prog(`#version 300 es
in vec2 p;layout(location=1) in vec4 d;layout(location=2) in vec2 e;uniform vec2 res;out vec2 q;flat out vec4 k;void main(){q=p*1.6;k=vec4(e,d.zw);vec2 c=d.xy+p*1.6*vec2(d.z,d.z*(1.+e.x*.55));gl_Position=vec4(c/res*2.-1.,0.,1.);}`,
  N + `in vec2 q;flat in vec4 k;void main(){vec2 v=q;v.y*=1.+k.x*.12;                      // running drops are fat at the bottom, thin on top
   v.x*=1.+k.x*max(v.y,0.)*.75; float a=atan(v.y,v.x);v*=1.+(vn(vec2(a*1.1+k.y*40.,k.y*90.))-.5)*.34*(1.-k.x*.6);
   float r=dot(v,v);if(r>2.4)discard;float f=exp(-r*1.55);o=vec4(f*k.w,0.,0.,1.);}`);
// wipe / trail strokes: R = how clear the glass is
const pWipe = prog(`#version 300 es
in vec2 p;layout(location=1) in vec4 d;layout(location=2) in vec2 e;uniform vec2 res;out vec2 q;flat out float a;void main(){q=p;a=d.w;gl_Position=vec4((d.xy+p*d.z)/res*2.-1.,0.,1.);}`,
  `in vec2 q;flat in float a;void main(){o=vec4((1.-smoothstep(.45,1.,length(q)))*a);}`);
const pFog = prog(FULL, `in vec2 u;uniform float k;void main(){o=vec4(k);}`);
const pOut = prog(FULL, N + `in vec2 u;uniform sampler2D img,hgt,clr;uniform vec2 res,cover,off;uniform vec2 sun;uniform float t,dpr,fogA;
vec3 ph(vec2 v,float l){return pow(textureLod(img,clamp(v,.002,.998)*cover+off,l).rgb,vec3(2.2));}
vec3 soft(vec2 v,float l,float r){vec3 s=ph(v,l)*.28;for(int i=0;i<8;i++){float a=float(i)*.7854+.3;s+=ph(v+vec2(cos(a),sin(a))*r*vec2(res.y/res.x,1.)*(.6+.4*float(i&1)),l)*.09;}return s;}
// beads of condensation: one per cell, three sizes, only where the glass is not wiped
vec3 beads(vec2 px,float c,float seed,float keep){vec2 i=floor(px/c),b=vec2(0.);float m=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 j=i+vec2(x,y);float h=h21(j+seed);if(h>keep)continue;vec2 cc=(j+.5+(vec2(h21(j+seed+3.1),h21(j+seed+7.7))-.5)*.75)*c;float r=c*(.20+.30*h21(j+seed+1.3));vec2 d=(px-cc)/r;d*=1.+(h21(j+9.)-.5)*.3;float l=dot(d,d);if(l<1.){float z=sqrt(1.-l);if(z>m){m=z;b=d;}}}return vec3(b,m);}
void main(){
  vec2 e=1./res; float R=dpr;
  float h=texture(hgt,u).r,hx=texture(hgt,u+vec2(e.x*R,0)).r-texture(hgt,u-vec2(e.x*R,0)).r,hy=texture(hgt,u+vec2(0,e.y*R)).r-texture(hgt,u-vec2(0,e.y*R)).r;
  float T=.42, m=smoothstep(T-.045,T+.045,h);                                                    // surface of a big drop
  float cap=sqrt(clamp((h-T)/(1.-T),0.,1.)); vec2 sl=-vec2(hx,hy); float rim=length(sl);
  vec2 nb=rim>1e-5?sl/rim*pow(1.-min(cap,1.),1.25):vec2(0.);                                     // 0 on top, 1 at the edge
  float cl=clamp(texture(clr,u).r+(vn(u*res/(60.*dpr))-.5)*.10,0.,1.);
  vec2 px=u*res/dpr; vec3 b1=beads(px,9.,1.,.55),b2=beads(px,4.6,21.,.62),b=b1.z>0.?b1:b2; float wet=1.-smoothstep(.10,.55,cl);
  float bm=smoothstep(0.,.45,b.z)*wet; vec2 n=mix(b.xy*bm,nb,m); float isDrop=max(m,bm*.68);
  // glass itself
  vec3 sharp=ph(u,0.), hazeC=soft(u,4.6,.030);
  float lum=dot(hazeC,vec3(.33)); float fog=fogA*(1.-smoothstep(.0,.75,cl));
  float streak=.9+.2*vn(vec2(px.x/70.,px.y/420.+3.));
  vec3 milk=hazeC*.80+vec3(.62,.68,.74)*.085*streak+hazeC*lum*.55;
  float gl=1.-smoothstep(0.,.5,distance((u-sun)*vec2(res.x/res.y,1.),vec2(0.))); milk+=vec3(1.,.90,.74)*gl*gl*.20;
  vec3 c=mix(sharp,milk,fog);
  // a drop is a little fisheye: it shows the yard upside down, bright at the bottom
  if(isDrop>.003){ vec2 v=u-n*vec2(res.y/res.x,1.)*mix(.10,.34,m)-(m>.5?n*.0:vec2(0.)); vec2 inv=mix(u,vec2(.5+(u.x-.5)*.6,.52),m*.75)-n*vec2(.36,.46)*mix(.35,1.,m);
    vec3 r=ph(inv,mix(4.2,2.6,m)); float edge=length(n); r*=mix(1.12,.30,smoothstep(.55,1.,edge)*mix(.65,1.,m)); r*=1.+.55*n.y*-1.*mix(.5,1.,m);
    vec2 ld=normalize((sun-u)*vec2(res.x/res.y,1.)+1e-4); float sp=pow(max(0.,1.-length(n-ld*.60)*1.9),3.); r+=vec3(1.,.95,.86)*sp*mix(.40,1.6,m); r+=vec3(1.,.93,.82)*pow(max(0.,1.-length(n+ld*.72)*1.8),2.)*mix(.10,.30,m);
    c=mix(c,r,isDrop*mix(.80,1.,m)); }
  else { float sh=smoothstep(T-.30,T-.03,texture(hgt,u+vec2(0.,5.*dpr)*e).r); c*=1.-.22*sh; }
  float vg=distance(u,vec2(.5)); c*=1.-.32*vg*vg;
  c=c*(1.+c*.12)/(1.+c*.10); o=vec4(pow(c,vec3(1./2.2))+(h21(gl_FragCoord.xy+t)-.5)/200.,1.);
}`);
const buf = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, buf); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), g.STATIC_DRAW);
const va = g.createVertexArray(); g.bindVertexArray(va); g.enableVertexAttribArray(0); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0);
const MAX = 2600, inst = new Float32Array(MAX * 6), ib = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, ib); g.bufferData(g.ARRAY_BUFFER, inst.byteLength, g.DYNAMIC_DRAW);
g.enableVertexAttribArray(1); g.vertexAttribPointer(1, 4, g.FLOAT, false, 24, 0); g.vertexAttribDivisor(1, 1); g.enableVertexAttribArray(2); g.vertexAttribPointer(2, 2, g.FLOAT, false, 24, 16); g.vertexAttribDivisor(2, 1);
const target = () => ({ t: g.createTexture(), f: g.createFramebuffer(), w: 0, h: 0 });
const size = (o, w, h, half) => { o.w = w; o.h = h; g.bindTexture(g.TEXTURE_2D, o.t); if (half && HF) g.texImage2D(g.TEXTURE_2D, 0, g.RGBA16F, w, h, 0, g.RGBA, g.HALF_FLOAT, null); else g.texImage2D(g.TEXTURE_2D, 0, g.RGBA8, w, h, 0, g.RGBA, g.UNSIGNED_BYTE, null); for (const [a, b] of [[g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]]) g.texParameteri(g.TEXTURE_2D, a, b); g.bindFramebuffer(g.FRAMEBUFFER, o.f); g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, g.TEXTURE_2D, o.t, 0); g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT); };
const im = new Image(); im.src = photoUrl; await im.decode();
const tx = g.createTexture(); g.bindTexture(g.TEXTURE_2D, tx); g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL, true); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, im); g.generateMipmap(g.TEXTURE_2D); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE);
const hgt = target(), clr = target(); let W = 1, H = 1, dpr = 1, cover = [1, 1], off = [0, 0], sun = [.9, .87];
// ---- drops, in CSS pixels, y up
let S = 20261230; const rnd = () => (S = Math.imul(S ^ S >>> 15, 2246822519) + 0x9e3779b9 | 0, ((S ^ S >>> 13) >>> 0) / 4294967296);
let drops = [], strokes = [], pend = 0; const CAP = small ? 170 : 420;
const spawn = (x, y, r) => drops.push({ x, y, r, v: 0, s: rnd(), go: 0, st: 0, tr: 0, w: rnd() * 6 });
const seed = () => { drops = []; const n = CAP * .75 | 0; for (let i = 0; i < n; i++) spawn(rnd() * W, rnd() * H, 3 + Math.pow(rnd(), 3.2) * (small ? 10 : 13)); };
function resize() {
  W = el.clientWidth; H = el.clientHeight; dpr = Math.min(devicePixelRatio, small ? 1.5 : 1.75); cv.width = W * dpr | 0; cv.height = H * dpr | 0;
  size(hgt, cv.width >> 1, cv.height >> 1, true); size(clr, cv.width >> 2, cv.height >> 2, false);
  const a = W / H, b = im.width / im.height; if (a > b) { cover = [1, b / a]; off = [0, (1 - b / a) * .60]; } else { cover = [a / b, 1]; off = [(1 - a / b) * .86, 0]; }
  sun = [(.905 - off[0]) / cover[0], (.858 - off[1]) / cover[1]]; if (!drops.length) seed();
}
function sim(dt) {
  pend += dt * (small ? 7 : 14); while (pend > 1) { pend--; if (drops.length < CAP) spawn(rnd() * W, rnd() * H * 1.02, 2.4 + Math.pow(rnd(), 3) * 7); }
  for (const d of drops) {
    if (!d.go) { d.r += dt * .10 * (.4 + d.s); if (d.r > 9.5 + d.s * 7) d.go = 1; }
    else { // stick-slip: hangs, lets go, slows, hangs
      d.w -= dt; const want = d.w < 0 ? (d.r * d.r) * (1.1 + d.s) : d.r * .5; if (d.w < -.5 - d.s) d.w = .15 + rnd() * 1.1 * d.s;
      d.v += (want - d.v) * Math.min(1, dt * 3.2); d.y -= d.v * dt; d.x += Math.sin(d.y * .045 + d.s * 50) * d.v * dt * .10; d.st += (Math.min(1, d.v / 160) - d.st) * dt * 6; d.tr += d.v * dt;
      strokes.push([d.x, d.y + d.r * .3, d.r * .95, .9]);
      if (d.tr > d.r * (1.4 + rnd() * 2.4)) { d.tr = 0; const k = .16 + rnd() * .22; spawn(d.x + (rnd() - .5) * d.r * .5, d.y + d.r * 1.5, d.r * k); drops[drops.length - 1].nog = 1; d.r *= 1 - k * k * .30; }
      if (d.r < 5) d.go = 0;
    }
  }
  const big = drops.filter(d => d.go); for (const a of big) for (const b of drops) { if (a === b || b.dead || a.dead || a.r < b.r) continue; const x = a.x - b.x, y = a.y - b.y, r = (a.r + b.r) * .72; if (x * x + y * y < r * r && !(b.nog && y < 0 && b.r < a.r * .5)) { a.r = Math.min(a.r + b.r * b.r * b.r / (3 * a.r * a.r) + .02, small ? 17 : 21); b.dead = 1; a.w = Math.min(a.w, .05); } }
  drops = drops.filter(d => !d.dead && d.y > -40); if (drops.length > CAP * 1.5) drops.splice(0, drops.length - CAP * 1.5);
}
function wipe(x0, y0, x1, y1, r) { const n = Math.max(1, Math.hypot(x1 - x0, y1 - y0) / (r * .22) | 0); for (let i = 0; i <= n; i++) { const u = i / n, x = x0 + (x1 - x0) * u, y = y0 + (y1 - y0) * u; strokes.push([x, y, r, .9]); }
  drops = drops.filter(d => { const dx = x1 - x0, dy = y1 - y0, l = dx * dx + dy * dy || 1, u = Math.max(0, Math.min(1, ((d.x - x0) * dx + (d.y - y0) * dy) / l)); return Math.hypot(d.x - x0 - dx * u, d.y - y0 - dy * u) > r * .8; });
  if (rnd() < .22) spawn(x1 + (rnd() - .5) * r * 1.6, y1 - r * .85, 4 + rnd() * 6); }        // water pushed ahead of the finger
const fill = (list, fn) => { const n = Math.min(MAX, list.length); for (let i = 0; i < n; i++) inst.set(fn(list[i]), i * 6); g.bindBuffer(g.ARRAY_BUFFER, ib); g.bufferSubData(g.ARRAY_BUFFER, 0, inst, 0, n * 6); return n; };
let refog = 0;
function ink(dt) { // fog layer
  g.bindFramebuffer(g.FRAMEBUFFER, clr.f); g.viewport(0, 0, clr.w, clr.h); g.enable(g.BLEND);
  refog += dt; if (refog > .11) { refog = 0; g.blendEquation(g.FUNC_REVERSE_SUBTRACT); g.blendFunc(g.ONE, g.ONE); g.useProgram(pFog.o); g.uniform1f(pFog.u('k'), 1 / 255); g.drawArraysInstanced(g.TRIANGLE_STRIP, 0, 4, 1); }   // clears over about 28 s
  if (strokes.length) { g.blendEquation(g.MAX); g.blendFunc(g.ONE, g.ONE); g.useProgram(pWipe.o); g.uniform2f(pWipe.u('res'), W, H); g.drawArraysInstanced(g.TRIANGLE_STRIP, 0, 4, fill(strokes, s => [s[0], s[1], s[2], s[3], 0, 0])); strokes = []; }
}
function draw(t) {
  g.bindFramebuffer(g.FRAMEBUFFER, hgt.f); g.viewport(0, 0, hgt.w, hgt.h); g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT); g.enable(g.BLEND); g.blendEquation(g.FUNC_ADD); g.blendFunc(g.ONE, g.ONE);
  g.useProgram(pDrop.o); g.uniform2f(pDrop.u('res'), W, H); g.drawArraysInstanced(g.TRIANGLE_STRIP, 0, 4, fill(drops, d => [d.x, d.y, d.r * 1.30, 1., d.st, d.s]));
  g.disable(g.BLEND); g.bindFramebuffer(g.FRAMEBUFFER, null); g.viewport(0, 0, cv.width, cv.height); g.useProgram(pOut.o);
  [[tx, 'img'], [hgt.t, 'hgt'], [clr.t, 'clr']].forEach(([x, n], i) => { g.activeTexture(g.TEXTURE0 + i); g.bindTexture(g.TEXTURE_2D, x); g.uniform1i(pOut.u(n), i); }); g.activeTexture(g.TEXTURE0);
  g.uniform2f(pOut.u('res'), cv.width, cv.height); g.uniform2f(pOut.u('cover'), ...cover); g.uniform2f(pOut.u('off'), ...off); g.uniform2f(pOut.u('sun'), ...sun); g.uniform1f(pOut.u('t'), t % 10); g.uniform1f(pOut.u('dpr'), dpr); g.uniform1f(pOut.u('fogA'), .96);
  g.drawArraysInstanced(g.TRIANGLE_STRIP, 0, 4, 1);
}
let last = null; const at = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, r.bottom - e.clientY]; }, rad = () => small ? 30 : 46;
cv.addEventListener('pointerdown', e => { tip.classList.add('gone'); last = at(e); wipe(...last, ...last, rad()); }); addEventListener('pointerup', () => last = null); cv.addEventListener('pointerleave', () => last = null);
cv.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse' && !last) return; const p = at(e); if (last) wipe(...last, ...p, rad()); last = p; if (calm) { ink(0); draw(0); } });
// the first wipe is done for you, so nobody has to guess
const demo = u => [W * (.14 + .74 * u), H * (.50 + .15 * Math.sin(u * 10.5 + .5))];
let demoU = 0; const demoStep = d => { if (demoU >= 1) return; const a = demo(demoU); demoU = Math.min(1, demoU + d); wipe(...a, ...demo(demoU), rad() * 1.45); };
resize(); let clock = 0;
if (still !== null || calm) { while (demoU < 1) { demoStep(.02); ink(0); } for (let t = 0; t < (still ?? 5); t += .02) { sim(.02); ink(.02); } draw(1);  }
else {
  let raf = 0, pt = 0, on = true; const tick = now => { const dt = Math.min(.04, (now - pt) / 1000); pt = now; clock += dt; if (clock > .8 && !last) demoStep(dt / 1.5); else if (last) demoU = 1; sim(dt); ink(dt); draw(clock); raf = requestAnimationFrame(tick); };
  const set = () => { const go = on && !document.hidden; if (go && !raf) { pt = performance.now(); raf = requestAnimationFrame(tick); } if (!go) { cancelAnimationFrame(raf); raf = 0; } };
  new IntersectionObserver(e => { on = e[0].isIntersecting; set(); }).observe(el); document.addEventListener('visibilitychange', set); set();
  let rw = W; new ResizeObserver(() => { if (el.clientWidth !== rw || Math.abs(el.clientHeight - H) > 90) { rw = el.clientWidth; resize(); } }).observe(el);
}

})();
