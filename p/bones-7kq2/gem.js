// A stone that turns in the light. Each type is grown from layered noise, so no photo is needed.
const Gem = (() => {
  const box = document.getElementById('gem'), cv = document.getElementById('gl');
  const gl = cv.getContext('webgl', {alpha: true, antialias: true, premultipliedAlpha: false});
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  if (!gl) return {set: i => { box.classList.add('flat'); box.style.setProperty('--flat', ['#6fb7c9', '#1c3fae', '#8d1230', '#2f8a5a', '#d9820f', '#a5a8b0', '#dfe6f5'][i]); }};
  const vs = 'attribute vec2 p;varying vec2 v;void main(){v=p;gl_Position=vec4(p,0.,1.);}';
  const fs = `precision highp float;varying vec2 v;uniform float t,k,k0,m;uniform vec2 l;uniform float px;
  float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
  vec2 h2(vec2 p){return vec2(h1(p),h1(p+17.7));}
  float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
  float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*ns(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.5;}return s;}
  vec3 hue(float x){return .5+.5*cos(6.2832*(x+vec3(0.,.33,.67)));}
  vec3 opal(vec2 p,vec2 g){
    float w=fb(p*2.)*.55;vec2 q=vec2(p.x*1.1+w,p.y*8.5+w*3.2+ns(p*vec2(2.,20.))*.9);
    float id=floor(q.y),f=fract(q.y);float r=h1(vec2(id,3.));
    float fire=.5+.5*sin(6.28*(r*1.7+g.x*.75+g.y*.4+p.x*.35));
    vec3 c=hue(r*.8+g.x*.42-g.y*.25+p.x*.18);c=mix(vec3(dot(c,vec3(.3,.59,.11))),c,.66);c*=vec3(1.05,.68,.86);c+=vec3(.05,.035,.03);
    vec3 b=mix(vec3(.03,.035,.07),vec3(.09,.12,.2),fb(p*5.));
    float band=smoothstep(0.,.13,f)*smoothstep(1.,.75,f);
    return b+c*c*band*(.12+1.05*fire*fire)*(.55+.7*fb(p*vec2(7.,3.)+id));}
  vec3 lapis(vec2 p,vec2 g){
    float n=fb(p*3.2),n2=fb(p*7.+4.);vec3 c=mix(vec3(.012,.035,.2),vec3(.05,.17,.66),n*1.15);
    c=mix(c,vec3(.32,.46,.86),smoothstep(.62,.86,fb(p*vec2(2.2,4.)+9.+n))*.5);
    vec2 q=p*24.;vec2 i=floor(q);float s=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 o=vec2(x,y);vec2 r=h2(i+o);float on=step(.80,h1(i+o+7.)+.32*smoothstep(.45,.75,fb((i+o)*.14)));
    float d=length(fract(q)-o-r);s+=on*smoothstep(.36*h1(i+o+2.)+.05,.03,d)*(.35+.9*pow(.5+.5*sin(9.*h1(i+o+5.)+g.x*7.+g.y*5.),2.));}
    return c*(.7+.5*n2)+vec3(1.,.76,.3)*min(s,1.3);}
  vec3 garnet(vec2 p,vec2 g,float z){
    float n=fb(p*2.6+g*.4);float glow=exp(-2.4*dot(p+g*.42,p+g*.42));
    vec3 c=mix(vec3(.13,.0,.025),vec3(.52,.015,.07),glow+.25*n);c+=vec3(.95,.13,.1)*pow(glow,3.)*.62;
    return c*(.86+.3*fb(p*vec2(9.,2.)+g));}
  vec3 jade(vec2 p,vec2 g){
    float n=fb(p*1.7+fb(p*2.3+2.)*1.1);vec3 c=mix(vec3(.045,.26,.15),vec3(.33,.66,.42),smoothstep(.22,.78,n));
    c=mix(c,vec3(.74,.88,.72),smoothstep(.6,.88,fb(p*3.1+11.+n*1.6))*.62);
    return c*(.82+.4*exp(-1.6*dot(p+g*.5,p+g*.5)));}
  vec3 amber(vec2 p,vec2 g){
    float n=fb(p*vec2(1.5,2.4)+fb(p*3.)*.8);float gl=exp(-1.5*dot(p-g*.55,p-g*.55));
    vec3 c=mix(vec3(.36,.1,.0),vec3(.98,.55,.06),gl*.95+.12*n);c=mix(c,vec3(.45,.12,.0),smoothstep(.42,.68,n)*.6);c+=vec3(.4,.26,.05)*smoothstep(.5,.75,fb(p*vec2(2.,5.)+n*2.+g*.4))*.6;
    vec2 q=p*7.+g*.5;vec2 i=floor(q),f=fract(q);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 o=vec2(x,y);vec2 r=h2(i+o);float R=.04+.11*h1(i+o+9.);float on=step(.72,h1(i+o+4.));float d=length(f-o-r);
    c+=on*vec3(1.,.82,.4)*(smoothstep(R,R*.82,d)*.12+smoothstep(R*.3,0.,length(f-o-r+vec2(.3,-.3)*R))*.7);}
    return c;}
  vec3 pearl(vec2 p,vec2 g,vec3 n){
    float f=1.-n.z;float a=dot(n.xy,g)*.9;vec3 c=mix(vec3(.80,.80,.83),vec3(.2,.21,.25),smoothstep(-.2,1.,f+.38-a*.8));
    vec3 ir=hue(f*.95+a*.35+.32);c=mix(c,c*(.55+.9*ir),.75*smoothstep(.0,.5,f));return c*(.94+.1*fb(p*3.));}
  vec3 moi(vec2 p,vec2 g){
    float r=length(p),a=atan(p.y,p.x);float s=6.2832/16.;float tb=step(r,.46);
    float seg=floor(a/s+.5*step(.72,r));float fa=abs(fract(a/s+.5*step(.72,r))-.5);
    float ring=r<.46?0.:(r+fa*.18<.72?1.:2.);
    float id=seg+ring*31.;vec2 d=vec2(cos((seg+.5)*s),sin((seg+.5)*s));
    float w=ring<.5?floor((r*6.+sin(a*8.)*1.1)):ring;
    float f=.5+.5*sin(dot(d,g)*7.+h1(vec2(id,w))*12.+w*1.7+(ring<.5?a*8.:0.));f=pow(f,2.4);
    vec3 c=mix(vec3(.20,.22,.31),vec3(.97,.98,1.),f);
    c+=(hue(h1(vec2(id,w+4.))+dot(d,g)*1.3)-.4)*.55*smoothstep(.45,.95,f)*step(.45,h1(vec2(id,w+8.)));
    float e=smoothstep(.012,.0,abs(r-.46))*.35+smoothstep(.03,0.,fa)*.16*step(.46,r);return c+e;}
  vec3 pick(float k,vec2 p,vec2 g,vec3 n){
    if(k<.5)return opal(p,g);if(k<1.5)return lapis(p,g);if(k<2.5)return garnet(p,g,n.z);if(k<3.5)return jade(p,g);if(k<4.5)return amber(p,g);if(k<5.5)return pearl(p,g,n);return moi(p,g);}
  void main(){
    float rd=k>4.5?1.:0.,r0=k0>4.5?1.:0.;float e=mix(r0,rd,m);
    vec2 ax=mix(vec2(.63,.80),vec2(.72,.72),e);vec2 u=v/ax;float r=length(u);
    vec2 g=l;float z=sqrt(max(0.,1.-r*r));vec3 n=normalize(vec3(u*mix(.85,1.,e),z*1.25+.12));
    vec2 q=u*ax*1.25+n.xy*-.16*z-g*.09*z;
    vec3 c=mix(pick(k0,q,g,n),pick(k,q,g,n),m);
    vec3 L=normalize(vec3(g.x*1.1-.35,g.y*1.1+.55,.95));vec3 H=normalize(L+vec3(0.,0.,1.));
    float df=max(dot(n,L),0.);float sp=pow(max(dot(n,H),0.),240.),s2=pow(max(dot(n,H),0.),18.);
    float cut=mix(k0>5.5?1.:0.,k>5.5?1.:0.,m);
    c=c*mix(.42+.78*df,1.,cut)+vec3(1.,.98,.94)*(sp*.85+s2*.16)*(1.-cut*.85);
    c+=vec3(.7,.8,1.)*pow(1.-n.z,4.)*.16*(1.-cut);c*=1.-smoothstep(.86,1.,r)*.45;
    float an=atan(u.y,u.x);vec2 dr=normalize(v/ (ax*ax));
    float d=(r-1.)*min(ax.x,ax.y);
    // gold rim, then a row of granulated beads
    float b=clamp(d/.052,0.,1.);vec3 bn=normalize(vec3(dr*(b*2.-1.),.75));float bl=max(dot(bn,L),0.);
    vec3 au=mix(vec3(.30,.14,.02),vec3(1.,.74,.30),bl)+vec3(1.,.93,.72)*pow(max(dot(bn,H),0.),26.)*.95;
    float N=64.;float ai=(floor(an/6.2832*N)+.5)/N*6.2832;vec2 bc=vec2(cos(ai),sin(ai))*ax*(1.+.083/min(ax.x,ax.y));
    vec2 bd=(v-bc)/.0335;float br=length(bd);vec3 gn=vec3(bd,sqrt(max(0.,1.-br*br)));
    vec3 ag=mix(vec3(.26,.12,.02),vec3(1.,.72,.27),max(dot(gn,L),0.))+vec3(1.,.94,.76)*pow(max(dot(gn,H),0.),30.);
    float aa=2.2/px;float inS=smoothstep(aa,-aa,d),inR=smoothstep(aa,-aa,d-.052),inB=smoothstep(1.+aa*30.,1.-aa*30.,br);
    vec3 o=mix(ag,au,inR);o=mix(o,c,inS);float al=max(inR,inB);
    float sh=exp(-9.*max(0.,length((v-vec2(.03,-.07))/ (ax+.1))-1.)*1.6)*.42*(1.-smoothstep(.86,1.,max(abs(v.x),abs(v.y))));
    gl_FragColor=vec4(o*al/max(al+sh*(1.-al),.001),al+sh*(1.-al));}`;
  const sh = (ty, s) => { const x = gl.createShader(ty); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(x)); return x; };
  const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(pr); gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'p'); gl.vertexAttribPointer(gl.getAttribLocation(pr, 'p'), 2, gl.FLOAT, false, 0, 0);
  const U = n => gl.getUniformLocation(pr, n), uK = U('k'), uK0 = U('k0'), uM = U('m'), uL = U('l'), uP = U('px');
  let k = 0, k0 = 0, m = 1, tx = -.25, ty = .3, x = -.25, y = .3, seen = false, raf = 0, last = 0, touched = false;
  const size = () => { const s = Math.min(1100, Math.round(box.clientWidth * Math.min(devicePixelRatio || 1, 2))); if (cv.width !== s) { cv.width = cv.height = s; gl.viewport(0, 0, s, s); } };
  const draw = now => {
    raf = 0; const dt = Math.min(50, now - last || 16); last = now;
    if (!touched && !still) { tx = Math.sin(now / 1700) * .5; ty = .25 + Math.cos(now / 2300) * .3; }
    const e = 1 - Math.exp(-dt / 110); x += (tx - x) * e; y += (ty - y) * e; m = still ? 1 : Math.min(1, m + dt / 420);
    gl.uniform1f(uK, k); gl.uniform1f(uK0, k0); gl.uniform1f(uM, m * m * (3 - 2 * m)); gl.uniform2f(uL, x, y); gl.uniform1f(uP, cv.width); gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (seen && (!still && !touched || m < 1 || Math.abs(tx - x) + Math.abs(ty - y) > .002)) kick();
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(draw); };
  const move = e => { const r = box.getBoundingClientRect(); tx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width * 2 - 1) * 1.1)); ty = Math.max(-1, Math.min(1, (1 - (e.clientY - r.top) / r.height * 2) * 1.1)); touched = true; kick(); };
  box.addEventListener('pointermove', move); box.addEventListener('pointerdown', move);
  box.addEventListener('pointerleave', () => { touched = false; kick(); });
  new IntersectionObserver(a => { seen = a[0].isIntersecting; if (seen) kick(); }).observe(box);
  const ro = new ResizeObserver(() => { size(); kick(); }); ro.observe(box);
  return {set: i => { if (i === k) return; k0 = k; k = i; m = 0; kick(); }};
})();
