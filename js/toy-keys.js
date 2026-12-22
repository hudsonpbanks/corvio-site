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
toyKit.each('keys',root=>{
const K=toyKit,$=s=>root.querySelector(s),stage=$('.tk-s'),rings=root.querySelectorAll('.tk-ring'),top=$('.tk-ring.top svg'),hook=$('.tk-hook'),say=$('.tk-say'),score=$('.tk-n'),live=$('.toy-live'),auto=$('[data-auto]'),PI=Math.PI,rad=PI/180;
let W,H,R,ks,peg,hk,swing={a:0,v:0,acc:0},hs={a:0,v:0},held=null,order=0,nopes=0,sayT=0,done=false,queue=[],qt=0;
const NOPE=["Nope. That one's yours.","Still yours.","We don't hold those.","Nice try. Yours."];
const keys=[...root.querySelectorAll('.tk-key')].map((el,i)=>({el,i,n:el.dataset.n,m:'loose',x:0,y:0,r:0,s:1,vx:0,vy:0,vr:0,vs:0,f:0,fv:0,t:0}));
const small=()=>W<700;
const home=k=>small()?{x:W*(.1+.196*k.i),y:22+(k.i%2)*14,r:[-5,4,-3,5,-4][k.i],s:ks}:{x:W*[.385,.505,.625,.445,.565][k.i],y:H*[.04,.1,.04,.54,.56][k.i],r:[-13,7,-5,11,-9][k.i],s:ks};
/* a threaded key: its hole rides the ring, the key hangs outward and lags the swing */
const slot=k=>{const a=(k.o-2)*(small()?21:23)*rad,t=a+swing.a,cx=peg.x+Math.sin(swing.a)*R,cy=peg.y+Math.cos(swing.a)*R;return{x:cx+Math.sin(t)*R,y:cy+Math.cos(t)*R,r:-(t+k.f)/rad,s:ks*(small()?.84:.94),a}};
const put=k=>{k.el.style.transform=`translate3d(${k.x}px,${k.y}px,0) rotate(${k.r}deg) scale(${k.s})`};
const draw=()=>{rings.forEach(r=>r.style.transform=`translateX(-50%) rotate(${-swing.a}rad)`);hook.style.transform=`translateX(-50%) rotate(${hs.a}rad)`};
const size=()=>{const w=stage.clientWidth;if(!w||w===W)return;W=w;H=stage.clientHeight;const m=small();ks=m?Math.min(.74,W/430):W<1050?1:1.3;R=m?84:ks*112;peg=m?{x:W*.36,y:204}:{x:W*.17,y:26};hk=m?{x:W*.85,y:262}:{x:W*.87,y:ks*76};
rings.forEach(r=>{r.style.width=r.style.height=2*R*240/234+'px';r.style.left=peg.x+'px';r.style.top=peg.y-R*3/117+'px'});hook.style.left=hk.x+'px';hook.style.top=hk.y+'px';say.style.left=Math.min(hk.x,W-(m?104:120))+'px';say.style.top=hk.y-(m?62:78)+'px';
for(const k of keys){if(k===held)continue;Object.assign(k,k.m==='hung'?slot(k):home(k));if(k.m!=='hung')k.m='loose';put(k)}draw()};
const count=()=>keys.filter(k=>k.m==='hung').length;
const tell=(t,l=t)=>{score.textContent=t;live.textContent=l};
const speak=t=>{say.textContent=t;say.classList.add('go');sayT=1.7;live.textContent=t};
const nope=()=>speak(NOPE[nopes++%NOPE.length]);
const spring=(k,p,v,to,kk,c,dt)=>{k[v]+=((to-k[p])*kk-k[v]*c)*dt;k[p]+=k[v]*dt};
const send=(k,vy)=>{if(k.m==='hung'||k.m==='fly')return;k.o=order++;k.m='fly';k.t=0;k.vy+=vy??(small()?-160:-520);k.vr+=(k.i%2?-1:1)*260;k.el.classList.add('up');K.tone(320,.08,{to:520,g:.03,type:'triangle'});loop.kick()};
const refuse=k=>{k.m='flung';k.t=0;k.r-=360;k.vx=-(small()?500:1150);k.vy=-(small()?700:900);k.vr=200;hs.v+=11;nope();K.tone(220,.12,{to:150,type:'square',g:.025});K.tone(165,.2,{to:98,type:'square',g:.025,at:.13});loop.kick()};
const offer=k=>{if(!k||k.m!=='loose')return;k.m='toHook';k.t=0;k.el.classList.add('up');loop.kick()};
const land=k=>{const side=k.x<peg.x?-1:1;k.m='hung';k.f=0;k.fv=side*3;swing.v-=side*1.6;const n=count(),a=PI/2-slot(k).a,p=q=>`${120+117*Math.cos(q)} ${120+117*Math.sin(q)}`;
/* the ring passes in front of one side of the hole and behind the other */
top.insertAdjacentHTML('beforeend',`<path d="M${p(a+.1)}A117 117 0 0 0 ${p(a)}"/>`);
k.el.classList.add('hung');k.el.setAttribute('aria-label',`${k.n} key, on your ring. Shake it.`);k.el.removeAttribute('aria-describedby');
const f=[523,587,659,784,1047][n-1];K.tone(f*2,.16,{type:'triangle',g:.05});K.tone(f*5.4,.07,{g:.02});K.buzz(k.pt||'mouse');
if(n===5){done=true;root.classList.add('done');tell('5 of 5 are yours. We hold 0.');auto.textContent='Start over';swing.v-=2.2;K.tone(1047,.5,{at:.3});K.tone(1568,.6,{at:.42})}else tell(`${n} of 5 yours. We hold 0.`,`${k.n} is on your ring. ${n} of 5.`)};
const jingle=()=>{if(K.rm.matches)return;swing.v+=swing.v>=0?3:-3;keys.forEach(k=>{if(k.m==='hung')k.fv+=(Math.random()-.5)*9});for(let i=0;i<5;i++)K.tone(1900+Math.random()*1700,.07,{at:i*.05+Math.random()*.03,g:.022,type:'triangle'});loop.kick()};
const label=k=>{k.el.setAttribute('aria-label',`${k.n} key`);k.el.setAttribute('aria-describedby','toy-keys-d')};
const goHome=k=>{k.m='loose';Object.assign(k,home(k),{vx:0,vy:0,vr:0,vs:0});put(k);k.el.classList.remove('up')};
const reset=()=>{done=false;order=0;queue=[];root.classList.remove('done');top.textContent='';keys.forEach((k,i)=>{k.el.classList.remove('hung');label(k);if(K.rm.matches)goHome(k);else{k.m='flung';k.t=0;k.vy=-300-i*60;k.vx=300}});tell('0 of 5 yours. We hold 0.','The keys are loose again.');auto.textContent='Put them all on my ring';loop.kick()};
/* reduced motion: straight to the place, no swing */
const calm=(k,ring)=>{if(k.m==='hung')return;if(ring){k.o=order++;k.f=0;Object.assign(k,slot(k));land(k);k.fv=swing.v=0;put(k)}else{nope();goHome(k)}k.el.animate([{opacity:0},{opacity:1}],{duration:140});loop.kick()};
const step=dt=>{let busy=false;const still=K.rm.matches;
if(sayT>0){sayT-=dt;busy=true;if(sayT<=0)say.classList.remove('go')}
if(queue.length){busy=true;qt-=dt;if(qt<=0){send(queue.shift());qt=.16}}
/* the ring leans in, the hook leans away */
let want=0,shy=0,near=false;const h=held||keys.find(k=>k.m==='toHook');if(h){const dr=Math.hypot(h.x-peg.x,h.y-peg.y-R),dh=Math.hypot(h.x-hk.x,h.y-hk.y-90);want=(h.x>peg.x?1:-1)*.16*Math.max(0,1-dr/320);shy=-.5*Math.max(0,1-dh/240);near=dr<R+70}stage.classList.toggle('near',near);
if(!still){swing.acc=-60*(swing.a-want)-3.1*swing.v;swing.v+=swing.acc*dt;swing.a=K.clamp(swing.a+swing.v*dt,-.75,.75);hs.v+=(-190*(hs.a-shy)-7*hs.v)*dt;hs.a+=hs.v*dt;if(Math.abs(swing.a)+Math.abs(swing.v)*.1+Math.abs(hs.a)+Math.abs(hs.v)*.1>.004)busy=true;else swing.a=swing.v=hs.a=hs.v=0}
for(const k of keys){k.t+=dt;if(k.m==='loose')continue;
if(k.m==='hung'){if(!still){k.fv+=(-(95+k.o*16)*k.f-3.4*k.fv-swing.acc*.75)*dt;k.f=K.clamp(k.f+k.fv*dt,-.34,.34);if(Math.abs(k.f)+Math.abs(k.fv)*.1>.004)busy=true}Object.assign(k,slot(k));put(k);continue}
busy=true;
if(k.m==='held'){const vx=(k.tx-k.x)/dt,lean=still?0:K.clamp(-vx*.02,-14,14);k.vx+=(vx-k.vx)*.35;k.vy+=((k.ty-k.y)/dt-k.vy)*.35;k.x=k.tx;k.y=k.ty;k.r+=(lean-k.r)*(1-Math.exp(-14*dt));k.s+=(ks*1.07-k.s)*(1-Math.exp(-20*dt));put(k);continue}
let t,kk=260,c=24;if(k.m==='fly'){k.f=0;t=slot(k);if(k.t<.12){kk=120;c=8}}else if(k.m==='toHook'){t={x:hk.x-(small()?20:31*ks),y:hk.y+(small()?62:88*ks),r:-8,s:ks};kk=170;c=22}else{t=home(k);kk=k.t<.3?70:150;c=k.t<.3?6:17}
spring(k,'x','vx',t.x,kk,c,dt);spring(k,'y','vy',t.y,kk,c,dt);spring(k,'r','vr',t.r,kk*.7,c*.8,dt);spring(k,'s','vs',t.s,260,28,dt);
const far=Math.hypot(t.x-k.x,t.y-k.y),sp=Math.hypot(k.vx,k.vy);
if(k.m==='fly'&&(far<5&&k.t>.12||k.t>.9)){land(k);Object.assign(k,slot(k))}else if(k.m==='toHook'&&(far<8||k.t>.9))refuse(k);else if(k.m==='flung'&&far<.6&&sp<8&&Math.abs(k.vr)<8)goHome(k);
put(k)}
draw();return busy};
const loop=K.loop(stage,step,()=>held&&drop(true));
const back=k=>{if(K.rm.matches)goHome(k);else{k.m='flung';k.t=1}};
const drop=cancel=>{const k=held,go=K.rm.matches;if(!k)return;held=null;k.el.classList.remove('grab');k.click=performance.now();
const reach=small()?96:84,dr=Math.hypot(k.x-peg.x,k.y-peg.y-R),b=ks*70,hy=hk.y+(small()?50:75*ks),dh=Math.min(Math.hypot(k.x-hk.x,k.y-hy),Math.hypot(k.x-hk.x,k.y+b-hy));
if(cancel)back(k);else if(dr<R+reach)go?calm(k,1):send(k,0);else if(dh<(small()?70:110*ks))go?calm(k):refuse(k);else back(k);loop.kick()};
for(const k of keys){label(k);const el=k.el;let sx,sy,px,py,t0;
el.addEventListener('pointerdown',e=>{if(e.button||held||k.m!=='loose'&&k.m!=='flung')return;k.pt=e.pointerType;k.pid=e.pointerId;const b=stage.getBoundingClientRect();sx=e.clientX;sy=e.clientY;px=k.x-(sx-b.left);py=k.y-(sy-b.top);k.moved=false;k.dn=true;k.ok=k.pt==='mouse'});
el.addEventListener('pointermove',e=>{if(!k.dn||e.pointerId!==k.pid)return;if(!k.moved){if(!k.ok||Math.hypot(e.clientX-sx,e.clientY-sy)<6)return;k.moved=true;held=k;k.m='held';k.vx=k.vy=k.vr=0;el.classList.add('up','grab');try{el.setPointerCapture(k.pid)}catch{}}
if(held!==k)return;const b=stage.getBoundingClientRect();k.tx=e.clientX-b.left+px;k.ty=e.clientY-b.top+py;loop.kick()});
const end=e=>{if(e.pointerId!==k.pid)return;k.dn=false;if(held===k)drop(e.type==='pointercancel')};el.addEventListener('pointerup',end);el.addEventListener('pointercancel',end);
/* touch: a swipe up from a key still scrolls the page, any other drag picks the key up */
el.addEventListener('touchstart',e=>{t0=[e.touches[0].clientX,e.touches[0].clientY]},{passive:true});
el.addEventListener('touchmove',e=>{if(k.m==='hung'||!e.cancelable)return;const x=e.touches[0].clientX-t0[0],y=e.touches[0].clientY-t0[1];if(k.ok||!(y<0&&-y>Math.abs(x)*1.2)){k.ok=true;e.preventDefault()}},{passive:false});
el.addEventListener('click',()=>{if(performance.now()-(k.click??-1e4)<350)return;if(k.m==='hung')jingle();else if(K.rm.matches)calm(k,1);else if(k.m!=='toHook')send(k)});
el.addEventListener('keydown',e=>{if(e.key.toLowerCase()==='c'&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&k.m==='loose')K.rm.matches?calm(k):offer(k);if(e.key==='Escape'&&held===k)drop(true)})}
hook.addEventListener('click',()=>{const k=keys.filter(k=>k.m==='loose').at(-1);if(k)K.rm.matches?calm(k):offer(k);else if(done){hs.v+=8;speak('Zero. We like it that way.');loop.kick()}});
auto.addEventListener('click',()=>{if(done){reset();return}const l=keys.filter(k=>k.m==='loose');if(K.rm.matches)l.forEach(k=>calm(k,1));else{queue=l;qt=0;loop.kick()}});
size();score.textContent='0 of 5 yours. We hold 0.';new ResizeObserver(size).observe(stage);
});
