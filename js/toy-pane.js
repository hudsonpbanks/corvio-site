/* Shared toy kit. The same block opens every toy file; the first one loaded wins. */
window.toyKit||=(()=>{
const d=document,rm=matchMedia('(prefers-reduced-motion:reduce)');let ac,on=false,buf;
const tone=(f,len=.1,o={})=>{if(!on||d.hidden)return;const t=ac.currentTime+(o.at||0),s=ac.createOscillator(),g=ac.createGain();s.type=o.type||'sine';s.frequency.setValueAtTime(f,t);if(o.to)s.frequency.exponentialRampToValueAtTime(o.to,t+len);g.gain.setValueAtTime(1e-4,t);g.gain.linearRampToValueAtTime(o.g||.06,t+.006);g.gain.exponentialRampToValueAtTime(1e-4,t+len);s.connect(g).connect(ac.destination);s.start(t);s.stop(t+len+.03)};
const noise=()=>{if(!buf){buf=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const c=buf.getChannelData(0);for(let i=0;i<c.length;i++)c[i]=Math.random()*2-1}const s=ac.createBufferSource(),b=ac.createBiquadFilter(),g=ac.createGain();s.buffer=buf;s.loop=true;b.type='bandpass';s.connect(b).connect(g).connect(ac.destination);return{s,b,g}};
const thud=(f,len,v=.08)=>{if(!on||d.hidden)return;const n=noise(),t=ac.currentTime;n.b.frequency.value=f;n.g.gain.setValueAtTime(v,t);n.g.gain.exponentialRampToValueAtTime(1e-4,t+len);n.s.start();n.s.stop(t+len)};
let h;const hiss=(v,f=1800)=>{if(!on||!h&&!v)return;if(!h){h=noise();h.g.gain.value=0;h.b.Q.value=.8;h.s.start()}h.g.gain.setTargetAtTime(v,ac.currentTime,.04);h.b.frequency.setTargetAtTime(f,ac.currentTime,.04)};
d.addEventListener('click',e=>{if(!e.target.closest?.('[data-sound]'))return;on=!on;if(on){ac||=new(window.AudioContext||window.webkitAudioContext)();ac.resume();tone(660,.09)}else h?.g.gain.setTargetAtTime(0,ac.currentTime,.02);d.querySelectorAll('[data-sound]').forEach(b=>b.setAttribute('aria-pressed',on))});
d.addEventListener('visibilitychange',()=>{ac&&(d.hidden?ac.suspend():on&&ac.resume())});
return{rm,tone,thud,hiss,
buzz(e){if(e!=='mouse')try{navigator.vibrate?.(8)}catch{}},
clamp:(v,a,b)=>v<a?a:v>b?b:v,
/* rAF loop: runs only while step() returns true, 25% is on screen and the tab is visible */
loop(el,step,away){let id=0,last=0,vis=false,want=false;const go=()=>{if(want&&vis&&!d.hidden&&!id)id=requestAnimationFrame(f)},f=t=>{id=0;const dt=Math.min(Math.max((t-last)/1e3,.001),.033);last=t;want=!!step(dt);go()},halt=()=>{cancelAnimationFrame(id);id=0;away?.()},wake=()=>{last=performance.now();go()};
new IntersectionObserver(l=>{const e=l.at(-1),v=e.isIntersecting&&e.intersectionRatio>=.24;if(v===vis)return;vis=v;v?wake():halt()},{threshold:[0,.25,.5]}).observe(el);
d.addEventListener('visibilitychange',()=>d.hidden?halt():wake());
return{kick(){want=true;if(!id)wake()},get vis(){return vis&&!d.hidden},get on(){return!!id}}},
/* boot each toy shortly before it scrolls into view */
each(name,boot){d.querySelectorAll(`[data-toy=${name}]`).forEach(r=>{r.classList.add('on');new IntersectionObserver((e,o)=>{if(e.some(x=>x.isIntersecting)){o.disconnect();boot(r)}},{rootMargin:'500px 0px'}).observe(r)})}}
})();
toyKit.each('pane',root=>{
const K=toyKit,$=s=>root.querySelector(s),stage=$('.tp-s'),img=$('img'),G=$('.tp-g1'),F=$('.tp-g2'),sq=$('.tp-q'),g=G.getContext('2d'),f=F.getContext('2d'),pct=$('.tp-pct'),live=$('.toy-live'),auto=$('[data-auto]'),PI=Math.PI;
/* the two sheets of glass, in photo pixels (1400 x 1050) */
const GL=[[[143,114],[752,163],[768,917],[153,995]],[[797,178],[1254,213],[1277,846],[815,900]]];
let W,H,D,S,ox,oy,L,pts=[],left=0,total=1,pc=0,clean=false,held=false,off=[0,0],ptype='mouse',path=null,touched=false,fin=0,load=0,trail=[],drips=[],shine=-1,key=0,hintAt=-1,acc=0,pid=null,start=null,moved=false;
const p={x:0,y:0,a:0,press:0},q={x:0,y:0};
const trace=(c,P)=>{P.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath()},poly=(c,P)=>{c.beginPath();trace(c,P)},glass=c=>{c.beginPath();for(const P of GL)trace(c,P)};
const inside=(x,y)=>GL.some(P=>P.every(([ax,ay],i)=>{const[bx,by]=P[(i+1)%4];return(bx-ax)*(y-ay)-(by-ay)*(x-ax)>0}));
let slow=0,E=1;const world=(c,D)=>c.setTransform(S*D,0,0,S*D,ox*D,oy*D);
const fuzz=(w,h,fn)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),m=x.createImageData(w,h);for(let i=0;i<w*h;i++)m.data.set(fn(i),i*4);x.putImageData(m,0,0);return c};
const INK={W:[[0,0,.22,1,.48,.32,.75,1,1.02,-.04]],A:[[0,1,.45,0,.9,1.03],[.16,.64,.74,.6]],S:[[.85,.13,.5,-.02,.13,.2,.3,.45,.7,.6,.8,.84,.45,1.02,.02,.87]],H:[[0,0,.05,1],[.8,-.03,.77,1],[.02,.52,.8,.47]],M:[[0,1,.1,0,.48,.62,.86,0,1,1.02]],E:[[.8,.02,.05,0,.04,1,.86,.97],[.05,.5,.66,.47]]};
/* Grime: soft-focus view, film, mottling, rain runs, hard-water spots, a sleeve smear, two words and a bird */
const grime=()=>{let s=20261;const R=()=>((s=s*16807%2147483647)-1)/2147483646,r=(a,b)=>a+R()*(b-a),small=W<520?.6:1;
g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.clearRect(0,0,G.width,G.height);g.save();world(g,D);glass(g);g.clip();g.imageSmoothingQuality='high';
if(img.naturalWidth){const a=document.createElement('canvas');a.width=70;a.height=52;const x=a.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(img,0,0,70,52);g.globalAlpha=.96;g.drawImage(a,-8,-8,1416,1066);g.globalAlpha=1}
g.fillStyle='rgba(158,146,120,.56)';g.fillRect(0,0,1400,1050);
const blot=(w,h,al)=>g.drawImage(fuzz(w,h,()=>{const v=R();return v>.5?[214,202,176,(v-.5)*al]:[78,66,46,(.5-v)*al]}),0,0,1400,1050);
blot(9,7,210);blot(28,21,190);blot(110,82,110);
/* rain runs */
for(let i=0;i<34;i++){let x=r(140,1280),y=r(90,620),n=r(8,34)|0,w=r(3,10);g.lineCap='round';const P=[[x,y]];for(let j=0;j<n;j++){x+=r(-2.4,2.4);y+=r(9,17);P.push([x,y])}
const run=(o,c,lw)=>{g.beginPath();P.forEach(([a,b],k)=>k?g.lineTo(a+o,b):g.moveTo(a+o,b));g.strokeStyle=c;g.lineWidth=lw;g.stroke()};run(0,'rgba(70,58,38,.16)',w);run(-w/2,'rgba(240,232,212,.2)',1.6);run(w/2,'rgba(240,232,212,.28)',1.6);
g.fillStyle='rgba(66,54,36,.3)';g.beginPath();g.ellipse(x,y+3,w*.7,w,0,0,7);g.fill();g.strokeStyle='rgba(244,238,222,.4)';g.lineWidth=1.4;g.beginPath();g.arc(x,y+4,w*.75,.2,PI-.2);g.stroke()}
/* hard-water spots, in clusters */
for(let c=0;c<20;c++){const cx=r(150,1270),cy=r(130,950),sp=r(30,130);for(let i=0;i<19*small+3;i++){const x=cx+r(-sp,sp),y=cy+r(-sp,sp),z=r(1.6,7.5)*(R()<.08?1.8:1);g.globalCompositeOperation='destination-out';g.fillStyle='rgba(0,0,0,.2)';g.beginPath();g.ellipse(x,y,z*.86,z,r(0,3),0,7);g.fill();g.globalCompositeOperation='source-over';if(R()<.4){g.fillStyle=`rgba(240,232,214,${r(.08,.26)})`;g.beginPath();g.ellipse(x,y,z,z,0,0,7);g.fill()}g.strokeStyle=`rgba(246,240,226,${r(.14,.46)})`;g.lineWidth=r(.8,2.2);g.beginPath();g.ellipse(x,y,z,z*r(.86,1.08),r(0,3),r(0,2),r(4.4,7));g.stroke()}}
/* dust and grit */
for(let i=0;i<3600*small;i++){g.fillStyle=R()>.42?`rgba(250,244,230,${r(.12,.5)})`:`rgba(50,40,24,${r(.15,.5)})`;const z=r(.8,2.8);g.fillRect(r(140,1280),r(110,1000),z,z)}
/* someone tried with a sleeve */
g.globalCompositeOperation='destination-out';g.lineCap='round';for(let i=0;i<26;i++){g.strokeStyle=`rgba(0,0,0,${r(.04,.2)})`;g.lineWidth=r(2,9);g.beginPath();g.arc(1010+r(-8,8),760,r(120,260),-2.5+r(-.1,.12),-1.02+r(-.16,.1));g.stroke()}
/* finger writing, with the dust it pushed aside */
const say=(t,x,y,h,gap)=>{for(const ch of t){for(const o of INK[ch]){const P=[];for(let i=0;i<o.length;i+=2)P.push([x+o[i]*h*.62+r(-2,2),y+o[i+1]*h+r(-2,2)]);const line=()=>{g.beginPath();g.moveTo(...P[0]);if(ch==='S'){for(let i=1;i<P.length-1;i++)g.quadraticCurveTo(...P[i],(P[i][0]+P[i+1][0])/2,(P[i][1]+P[i+1][1])/2);g.lineTo(...P.at(-1))}else for(const z of P.slice(1))g.lineTo(...z);g.stroke()};g.lineJoin='round';
g.globalCompositeOperation='source-over';g.strokeStyle='rgba(238,228,204,.34)';g.lineWidth=26;line();g.globalCompositeOperation='destination-out';g.strokeStyle='rgba(0,0,0,.86)';g.lineWidth=16;line()}x+=h*.62+gap}};
g.save();g.translate(236,440);g.rotate(-.07);say('WASH',0,0,124,26);say('ME',118,172,124,28);g.restore();
/* the bird */
g.globalCompositeOperation='source-over';const bx=596,by=262,bl=(x,y,a,b,t=0)=>{g.beginPath();g.ellipse(x,y,a,b,t,0,7);g.fill()};g.fillStyle='rgba(248,247,240,.95)';bl(bx,by,27,21,.3);bl(bx+17,by+11,15,17);bl(bx-19,by+7,13,10);bl(bx-36,by-15,4.5,4);bl(bx+36,by-13,5,4);bl(bx+27,by+38,3.4,4.4);bl(bx-30,by+26,4,3);
g.strokeStyle='rgba(248,247,240,.92)';for(const[x,l,w]of[[4,118,11],[-11,58,7],[19,76,6]]){g.lineWidth=w;g.beginPath();g.moveTo(bx+x,by+8);g.quadraticCurveTo(bx+x+3,by+l*.5,bx+x-1,by+l);g.stroke();bl(bx+x-1,by+l+2,w*.72,w*.95)}
g.fillStyle='rgba(82,84,66,.8)';bl(bx+2,by-1,10,7,.4);bl(bx+13,by+6,4,3);g.fillStyle='rgba(120,120,96,.45)';bl(bx-6,by+5,14,9,.2);
/* dirt packed into the edges */
g.lineJoin='round';for(const P of GL)for(const[w,a]of[[74,.07],[44,.1],[22,.16],[9,.3]]){poly(g,P);g.strokeStyle=`rgba(58,46,28,${a})`;g.lineWidth=w;g.stroke()}
for(const P of GL){const[a,b]=[P[3],P[2]];for(let i=0;i<90;i++){const t=R();g.fillStyle=`rgba(52,40,24,${r(.08,.28)})`;bl(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t-r(0,8),r(6,34),r(3,16))}}
g.restore()};
const grid=()=>{pts=[];for(let y=0;y<34;y++)for(let x=0;x<46;x++){const X=(x+.5)*1400/46,Y=(y+.5)*1050/34;if(inside(X,Y)){const a=X*S+ox;if(a>4&&a<W-4)pts.push([a,Y*S+oy,0])}}total=left=pts.length};
const show=()=>{pc=clean?100:Math.min(99,Math.round(100*(1-left/total)));pct.textContent=pc+'% clear'};
const place=()=>{sq.style.transform=`translate(${p.x}px,${p.y}px) rotate(${p.a}rad) scale(${1-p.press*.05})`};
const park=()=>{path=null;q.x=p.x=W*.86;q.y=p.y=H*.86;p.a=-.5;place()};
const reset=fade=>{clean=false;fin=0;shine=-1;load=0;trail=[];drips=[];root.classList.remove('clean');G.style.opacity=1;grime();grid();show();p.x=q.x=W*(W<520?.7:.4);p.y=q.y=H*.8;p.a=0;place();f.setTransform(1,0,0,1,0,0);f.clearRect(0,0,F.width,F.height);auto.textContent='Clean it for me';if(fade&&!K.rm.matches)G.animate([{opacity:0},{opacity:1}],{duration:420,easing:'cubic-bezier(.22,1,.36,1)'})};
const size=()=>{const w=stage.clientWidth;if(!w||w===W)return;W=w;H=stage.clientHeight;D=Math.min(devicePixelRatio||1,2);E=slow>1?1:D;G.width=W*D;G.height=H*D;F.width=W*E;F.height=H*E;S=Math.max(W/1400,H/1050);ox=-(1400*S-W)*.107;oy=-(1050*S-H)/2;L=W<520?84:Math.round(W*.15);sq.style.width=L+'px';sq.style.marginLeft=-L/2+'px';clean?park():reset()};
/* sweep the blade from its last spot to (x,y), clearing the glass under it */
const ends=(x,y,a,h)=>[[x-Math.cos(a)*h,y-Math.sin(a)*h],[x+Math.cos(a)*h,y+Math.sin(a)*h]];
const wipe=(x0,y0,a0,x1,y1,a1)=>{g.setTransform(D,0,0,D,0,0);g.globalCompositeOperation='destination-out';g.lineJoin='round';
for(const[h,al]of[[L/2,.42],[L/2-3,1]]){const[A,B]=ends(x0,y0,a0,h),[C,Z]=ends(x1,y1,a1,h);poly(g,[A,B,Z,C]);g.fillStyle=g.strokeStyle=`rgba(0,0,0,${al})`;g.lineWidth=7;g.fill();g.stroke()}
const n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)/6));let got=0;for(let i=1;i<=n;i++){const t=i/n,x=x0+(x1-x0)*t,y=y0+(y1-y0)*t,a=a0+(a1-a0)*t,c=Math.cos(a),s=Math.sin(a);for(const o of pts)if(!o[2]){const dx=o[0]-x,dy=o[1]-y;if(Math.abs(dx*c+dy*s)<L/2+2&&Math.abs(dy*c-dx*s)<7){o[2]=1;got++}}}
left-=got;load=Math.min(1,load+got/total*7);trail.push({P:[...ends(x0,y0,a0,L/2-3),...ends(x1,y1,a1,L/2-3).reverse()],t:0});if(trail.length>70)trail.shift();if(got)show();return got};
const drip=(x,y,r)=>{if(drips.length<6&&!K.rm.matches&&inside((x-ox)/S,(y-oy)/S))drips.push({x,y,y0:y,v:0,r,t:0,w:Math.random()*6})};
const done=()=>{if(clean)return;clean=true;path=null;held=false;fin=.001;K.hiss(0);show();live.textContent='Window clean. Much better. Hudson cleans windows too, for real.';K.tone(784,.22);K.tone(1175,.5,{at:.13});K.buzz(ptype);auto.textContent='Get it dirty again';root.classList.add('clean')};
const step=dt=>{if(slow<1.1&&dt>.001){slow+=(dt>.021?.03:-.03);if(slow<0)slow=0;if(slow>1){slow=2;E=1;F.width=W;F.height=H}}
if(hintAt>=0){hintAt+=dt;if(hintAt>.4){hintAt=-1;const a=p.x,b=p.y;stroke([[a-L*1.6,b-L*.1]],L*2.4)}}
const x0=p.x,y0=p.y,a0=p.a;
if(path){let go=path.v*dt;while(go>0&&path.i<path.P.length){const[x,y]=path.P[path.i],m=Math.hypot(x-q.x,y-q.y);if(m<=go){q.x=x;q.y=y;path.i++;go-=m}else{q.x+=(x-q.x)*go/m;q.y+=(y-q.y)*go/m;go=0}}if(path.i>=path.P.length){const e=path.end;path=null;p.x=q.x;p.y=q.y;e?.()}}
const direct=held&&key<=0,ease=direct?1:1-Math.exp(-(path?60:24)*dt);p.x+=(q.x-p.x)*ease;p.y+=(q.y-p.y)*ease;
const dx=p.x-x0,dy=p.y-y0,m=Math.hypot(dx,dy),v=m/dt,wet=!clean&&(held||path||key>0);p.press+=((wet?1:0)-p.press)*(1-Math.exp(-24*dt));if(key>0)key-=dt;
/* the blade turns square to its travel, by whichever half turn is nearer */
if(m>.4&&!K.rm.matches&&!clean){let t=Math.atan2(dy,dx)+PI/2;t=p.a+((t-p.a+PI/2)%PI+PI)%PI-PI/2;p.a+=(t-p.a)*(1-Math.exp(-m/L*(wet?5:2)))}
if(clean&&!K.rm.matches)p.a+=(-.5-p.a)*(1-Math.exp(-8*dt));
if(wet&&m>.2){const got=wipe(x0,y0,a0,p.x,p.y,p.a);K.hiss(Math.min(v/900,1)*(got?.075:.03),900+Math.min(v,1800));acc+=m;if(load>.25&&acc>L*1.6){acc=0;const e=(Math.random()<.5?-1:1)*L*.48;drip(p.x+Math.cos(p.a)*e,p.y+Math.sin(p.a)*e,2+load*2.4);load*=.72}}else K.hiss(0);
if(!clean&&left/total<.09)done();
if(!wet)load*=Math.exp(-1.5*dt);
place();
if(fin){fin+=dt;const t=K.rm.matches?1:Math.min(1,fin/.45);G.style.opacity=1-t;if(t===1){fin=0;if(K.rm.matches)park();else{shine=0;q.x=W*.86;q.y=H*.86}}}
draw(dt);
return held||path||key>0||hintAt>=0||fin||shine>=0||trail.length||drips.length||m>.05||p.press>.01};
const draw=dt=>{f.setTransform(1,0,0,1,0,0);f.clearRect(0,0,F.width,F.height);f.save();world(f,E);glass(f);f.clip();f.setTransform(E,0,0,E,0,0);
/* wet sheen drying behind the blade */
if(K.rm.matches||slow>1)trail=[];trail=trail.filter(o=>(o.t+=dt)<.55);for(const o of trail){poly(f,o.P);f.fillStyle=`rgba(255,255,255,${.2*(1-o.t/.55)})`;f.fill()}
for(const o of drips){o.t+=dt;o.v+=(900-o.v*(6+Math.sin(o.t*9+o.w)*3.4))*dt;o.y+=o.v*dt;const a=Math.max(0,Math.min(1,(1.7-o.t)*2));f.strokeStyle=`rgba(96,84,60,${.3*a})`;f.lineWidth=o.r*1.1;f.lineCap='round';f.beginPath();f.moveTo(o.x,Math.max(o.y0,o.y-90));f.lineTo(o.x,o.y);f.stroke();f.fillStyle=`rgba(88,76,54,${.75*a})`;f.beginPath();f.ellipse(o.x,o.y,o.r,o.r*1.5,0,0,7);f.fill();f.fillStyle=`rgba(255,255,255,${.7*a})`;f.fillRect(o.x-o.r*.4,o.y-o.r*.7,1.6,1.6)}
drips=drips.filter(o=>o.t<1.7&&o.y<H);
/* dirty water riding on the blade */
if(load>.04&&!clean){f.translate(p.x,p.y);f.rotate(p.a);f.fillStyle='rgba(84,72,50,.72)';f.beginPath();for(let i=0;i<=12;i++){const z=(1.2+load*4.4)*(.65+.35*Math.sin(i*2.3+acc*.05)),X=(i/12-.5)*L*.96;f.moveTo(X+z*1.7,0);f.ellipse(X,-1,z*1.7,z,0,0,7)}f.fill()}
f.restore();
if(shine>=0){shine+=dt;const t=shine/.75;f.save();world(f,E);glass(f);f.clip();const x=-500+2300*(1-Math.pow(1-Math.min(t,1),2.2)),al=Math.max(0,1-Math.max(0,t-.6)*2.5);for(const[o,w,a]of[[0,150,.5],[210,46,.4]]){poly(f,[[x+o,0],[x+o+w,0],[x+o+w-420,1050],[x+o-420,1050]]);f.fillStyle=`rgba(255,255,255,${a*al})`;f.fill()}f.restore();
f.setTransform(E,0,0,E,0,0);f.fillStyle='#fff';for(const[X,Y,z,w]of[[650,215,60,.35],[1180,300,44,.6],[215,880,38,.75]]){const u=(shine-w)/.55;if(u>0&&u<1){const c=Math.sin(u*PI)*z*S*1.5,a=X*S+ox,b=Y*S+oy;f.beginPath();for(let i=0;i<8;i++){const h=i*PI/4+u*.5,k=i%2?c*.13:c;f.lineTo(a+Math.cos(h)*k,b+Math.sin(h)*k)}f.fill()}}
if(shine>1.4){shine=-1;f.setTransform(1,0,0,1,0,0);f.clearRect(0,0,F.width,F.height)}}};
const loop=K.loop(stage,step,()=>{K.hiss(0);held=false});
const stroke=(P,v,end)=>{path={P,v,i:0,end};loop.kick()};
const first=()=>{touched=true;hintAt=-1};
const at=e=>{const b=stage.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top]};
const grab=()=>{held=true;key=0;path=null;const[x,y]=start;off=Math.hypot(x-p.x,y-p.y)<L*.75?[p.x-x,p.y-y]:[0,0];q.x=p.x=x+off[0];q.y=p.y=y+off[1];loop.kick()};
/* touch waits for sideways travel, so a swipe that scrolls the page never wipes */
stage.addEventListener('pointerdown',e=>{if(clean||e.button||pid!==null)return;first();pid=e.pointerId;ptype=e.pointerType;start=at(e);moved=false;try{stage.setPointerCapture(pid)}catch{}if(ptype==='mouse')grab()});
stage.addEventListener('pointermove',e=>{const[x,y]=at(e);if(e.pointerId===pid){if(!moved&&Math.hypot(x-start[0],y-start[1])>5){moved=true;if(!held)grab()}
if(held){for(const o of(e.getCoalescedEvents?.()||[]).slice(0,-1).filter((_,i)=>i%3===1)){const[a,b]=at(o),X=a+off[0],Y=b+off[1];if(Math.hypot(X-p.x,Y-p.y)>12){wipe(p.x,p.y,p.a,X,Y,p.a);p.x=X;p.y=Y}}q.x=x+off[0];q.y=y+off[1];loop.kick()}}
else if(e.pointerType==='mouse'&&!clean&&!path&&pid===null&&touched){q.x=x;q.y=y;loop.kick()}});
const up=e=>{if(e.pointerId!==pid)return;pid=null;held=false;if(!moved&&e.type==='pointerup'&&!clean){/* a tap runs one full stroke at that height */const y=start[1],l=start[0]>W/2,h=start[0];if(K.rm.matches){wipe(-L,y,PI/2,W+L,y,PI/2);p.x=q.x=h;p.y=q.y=y}else{p.a=PI/2;q.x=p.x=l?W+L*.2:-L*.2;q.y=p.y=y;stroke([[l?-L*.2:W+L*.2,y]],W*2.4,()=>{q.x=l?L*.6:W-L*.6})}}loop.kick()};
stage.addEventListener('pointerup',up);stage.addEventListener('pointercancel',up);
const forMe=()=>{first();if(clean){reset(1);return}if(K.rm.matches){done();loop.kick();return}const P=[],r=Math.ceil(H/(L*.86));for(let i=0;i<r;i++){const y=(i+.5)*H/r;P.push(i%2?[W+L*.1,y]:[-L*.1,y],i%2?[-L*.1,y]:[W+L*.1,y])}[q.x,q.y]=[p.x,p.y]=P[0];p.a=PI/2;stroke(P.slice(1),W*r/1.9,done)};
auto.addEventListener('click',forMe);
stage.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();if(!e.repeat)forMe();return}if(e.key==='Escape'){path=null;return}const m={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!m||clean||e.ctrlKey||e.metaKey||e.altKey)return;e.preventDefault();first();path=null;const n=e.shiftKey?72:24;q.x=K.clamp(q.x+m[0]*n,0,W);q.y=K.clamp(q.y+m[1]*n,0,H);key=.3;loop.kick()});
stage.addEventListener('keyup',()=>{if(!clean&&pc)live.textContent=pc+'% clear'});
img.loading='eager';size();new ResizeObserver(size).observe(stage);if(!img.complete)img.addEventListener('load',()=>touched||reset(),{once:true});
new IntersectionObserver((e,o)=>{if(e.at(-1).intersectionRatio>=.6){o.disconnect();if(!touched&&!K.rm.matches){hintAt=0;loop.kick()}}},{threshold:.6}).observe(stage);
});
