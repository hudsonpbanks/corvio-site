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
toyKit.each('stack',root=>{
const K=toyKit,$=s=>root.querySelector(s),stage=$('.ts-s'),w=$('.ts-w'),rope=$('.rope'),arc=$('.arc'),dot=$('.ts-dot'),note=$('.ts-n'),live=$('.toy-live'),dropB=$('[data-drop]'),auto=$('[data-auto]'),bar=$('.ts-b.bar');
const FLOOR=690,TY=40,SQ=15,CROOK=100,G=3600,PER=[2.8,2.6,2.4,2.2,2],NAME=['Call button','Booking','Photos','What you do','Header'];
const B=['call','book','pics','does','hero'].map(c=>({el:$('.ts-b.'+c),h:0,x:0,y:0,r:0,by:0}));
const puffs=[...Array(10)].map(()=>{const e=document.createElement('i');e.className='ts-p';w.append(e);return e});
let amp=132,st='swing',t=0,n=0,st2=0,square=0,f=0,v=0,vx=0,spin=0,cam=0,camV=0,phase=0,sq=0,sqV=0,shake=0,bot=false,tx=160,kick=0,wob=0,wobV=0,barY=0,dx=0,dy=0,ptype='mouse',hoist=0;
const D={x:0,y:0};let from=null;
const outQ=x=>1-Math.pow(1-x,3),io=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
const total=()=>B.slice(0,n).reduce((a,b)=>a+b.h,0);
const say=(s,l)=>{note.textContent=s;live.textContent=l||s};
const set=(e,x,y,r=0,sy=1,sx=1)=>e.style.transform=`translate(${x}px,${y}px) rotate(${r}deg) scale(${sx},${sy})`;
const dust=(x,y,k=1)=>{if(K.rm.matches)return;puffs.forEach((p,i)=>{const s=i%2?1:-1,a=x+s*(150+Math.random()*10),d=s*(20+Math.random()*46)*k,u=-(8+Math.random()*34)*k;p.animate([{transform:`translate(${a}px,${y-3}px) scale(${.5+Math.random()*.7})`,opacity:.95},{transform:`translate(${a+d}px,${y+u}px) scale(.2)`,opacity:0}],{duration:380+Math.random()*220,easing:'cubic-bezier(.22,1,.36,1)'})})};
const land=b=>{sqV=-K.clamp(v/110,5,13);shake=K.clamp(v/160,3,8);dust(160+b.x,FLOOR-b.by+cam)};
const next=()=>{t=0;if(n===5)finish();else{st='swing';phase=0;hoist=0;B[n].el.style.visibility='visible';if(!bot)dropB.removeAttribute('aria-disabled')}};
const placed=()=>{n++;const l=5-n;st='wait';t=0;return l?`${l} to go.`:'';};
const finish=()=>{st='rise';t=0;if(document.activeElement===dropB)auto.focus({preventScroll:true});dropB.hidden=true;auto.textContent='Knock it down';B.forEach(b=>b.r=b.x=0)};
const goLive=()=>{st='live';bot=false;root.classList.add('live');bar.style.visibility='visible';const s=square===5?'5 of 5 square. Show-off.':`${square} of 5 square. We straightened the ${square===4?'other one':'rest'}.`;say(auto.dataset.used?'Live. That took five blocks.':`Live. ${square===0?'0 of 5 square. We straightened them all.':s}`);K.tone(523,.4);K.tone(659,.4,{at:.09});K.tone(784,.6,{at:.18});K.buzz(ptype)};
const reset=()=>{root.classList.remove('live');delete auto.dataset.used;st='topple';t=0;bar.style.visibility='hidden';barY=0;B.forEach((b,i)=>{b.vx=(Math.random()-.5)*300+(i%2?90:-90);b.vy=-260-i*70;b.w=(Math.random()-.5)*240;b.ty=0});K.thud(180,.3)};
const fresh=()=>{n=0;square=0;cam=camV=0;bot=false;B.forEach(b=>{b.x=b.r=0;b.el.style.visibility='hidden'});dropB.hidden=false;auto.textContent='Build it for me';say('Five blocks to go.');next();if(K.rm.matches)paint()};
const drop=(r=0)=>{if(K.rm.matches){calm();return}if(st!=='swing')return;if(phase<.12){if(r<40)setTimeout(drop,90,r+1);return}const b=B[n];st='fall';t=0;b.x=dx;b.r0=b.r;v=60;b.by=total();f=FLOOR-b.by+cam-(dy+b.h);dropB.setAttribute('aria-disabled','true');K.tone(500,.12,{to:260,g:.025});loop.kick()};
/* reduced motion: each press sets the next block in place */
const calm=()=>{if(st==='live')return;const b=B[n];b.by=total();b.x=b.r=0;b.el.style.visibility='visible';b.el.animate([{opacity:0},{opacity:1}],{duration:140});b.el.style.opacity=1;n++;square++;auto.dataset.used=1;cam=0;if(n===5){goLive();if(document.activeElement===dropB)auto.focus({preventScroll:true});dropB.hidden=true;auto.textContent='Start over';barY=1}else say(`${NAME[n-1]} is on. ${5-n} to go.`);paint(0)};
const paint=()=>{if(K.rm.matches){let y=FLOOR;B.forEach((b,i)=>{b.el.style.visibility='visible';b.el.style.opacity=i<n?1:.16;set(b.el,0,y-b.h);y-=b.h});if(st!=='live')return}const sh=shake>.2?Math.sin(t*90)*shake:0;let y=FLOOR+cam;B.forEach((b,i)=>{if(i<n||st==='live'){const d=n-1-i,c=1+sq*.012*Math.pow(.62,d);set(b.el,b.x,y-b.h+sh*.4,b.r,c,1+(1-c)*.4);y-=b.h*c}});
if(barY>0)set(bar,0,FLOOR+cam-34+34*(1-barY)-total(),0);};
const step=dt=>{t+=dt;const b=B[n],calmly=K.rm.matches;
if(calmly){paint();rope.style.opacity=arc.style.opacity=dot.style.opacity=0;return false}
/* the stack sinks as it grows so every drop is the same height, then rises for the reveal */
const want=st==='rise'||st==='live'||st==='topple'?0:Math.max(0,total()-190),ck=st==='rise'||st==='live'?60:90;camV+=((want-cam)*ck-camV*(st==='rise'||st==='live'?13:17))*dt;cam+=camV*dt;
sqV+=(-sq*520-sqV*17)*dt*1;sq+=sqV*dt*14;sq=K.clamp(sq,-9,6);shake*=Math.exp(-14*dt);kick*=Math.exp(-9*dt);
const topY=FLOOR-total()+cam;let show=true;
if(st==='swing'){phase+=dt;hoist=Math.min(1,phase/.42);const T=PER[n]*(bot?.62:1),s=Math.sin(phase*2*Math.PI/T*(n%2?-1:1)),c=Math.cos(phase*2*Math.PI/T)*(n%2?-1:1),grow=Math.min(1,phase/.6),a=amp*(bot?.5:1)*grow;
tx=160+a*.62*Math.sin(phase*2*Math.PI/T*(n%2?-1:1)+.35);dx=a*s;dy=topY-b.h-138-(1-outQ(hoist))*170;b.r=-5.5*s*grow+c*1.2;set(b.el,dx,dy,b.r);b.x=dx;if(bot&&phase>.3&&Math.abs(dx)<9)drop()}
else if(st==='fall'){v+=G*dt;f-=v*dt;b.r+=(0-b.r)*(1-Math.exp(-9*dt));const off=Math.abs(b.x);if(f<=0&&off<=CROOK){land(b);b.landR=b.r;
if(off<=SQ||bot){b.x0=b.x;b.r0=b.r;square++;st='settle';K.thud(150,.16,.1);K.tone(150,.16,{to:70,g:.08});K.tone(392*Math.pow(1.122,n*2),.22,{at:.03,type:'triangle',g:.05});K.buzz(ptype)}else{st='crook';wob=0;wobV=Math.sign(b.x)*(1.6+off*.045);K.thud(130,.2,.1);K.tone(120,.2,{to:60,g:.08});say("Close. We'll fix that.")}t=0}
else if(f<=0&&st==='fall'){st='miss';t=0;vx=Math.sign(b.x)*210;spin=Math.sign(b.x)*210;v*=-.22;K.thud(130,.16,.07);say('Missed. Here it is again.')}
set(b.el,b.x,topY-b.h-Math.max(0,f),b.r)}
else if(st==='settle'){const k=outQ(Math.min(1,t/.16));b.x=b.x0*(1-k);b.r=b.r0*(1-k);if(t>=.16){b.x=b.r=0;const l=placed();say(l?(bot?l:'Square. '+l):'Square.',`${NAME[n-1]} is square. ${l}`)}}
else if(st==='crook'){/* it teeters, then the dot leaves the C, bumps it straight and goes home */
const lean=Math.sign(b.x)*(2.4+Math.abs(b.x)*.03);wobV+=((lean-wob)*230-wobV*9)*dt;wob+=wobV*dt;b.r=wob;if(t>.42){st='push';t=0;b.x0=b.x;b.r0=b.r;from=null}}
else if(st==='push'){const side=Math.sign(b.x0),hit=.24;if(t>hit){const k=outQ(Math.min(1,(t-hit)/.34));if(!b.hit){b.hit=1;K.thud(300,.07,.1);K.tone(660,.1,{to:880,g:.05,type:'triangle'});shake=3}b.x=b.x0*(1-k);b.r=b.r0*(1-k)*(1-k)-side*Math.sin(k*Math.PI)*1.6}if(t>hit+.36){b.x=b.r=0;b.hit=0;const l=placed();say(l?'Straight again. '+l:'Straight again.');st='wait'}}
else if(st==='miss'){v+=G*.55*dt;b.y=(b.y||0)+v*dt;b.x+=vx*dt;b.r+=spin*dt;set(b.el,b.x,topY-b.h+b.y,b.r);if(b.y>560||t>1.3){b.y=0;b.r=0;next()}}
else if(st==='wait'){if(t>(bot?.06:.22))next()}
else if(st==='rise'){if(t>.5)goLive(),t=0}
else if(st==='live'){barY=outQ(Math.min(1,t/.45))}
else if(st==='topple'){let out=true;B.forEach(b=>{b.vy+=2600*dt;b.ty+=b.vy*dt;b.x+=b.vx*dt;b.r+=b.w*dt;set(b.el,b.x,FLOOR-b.by-b.h+b.ty,b.r);if(FLOOR-b.by-b.h+b.ty<FLOOR+260)out=false});if(out||t>1.6){fresh();return true}}
if(st!=='topple')paint();
/* the rig: the C is the trolley, the dot sits in it */
if(st!=='swing'&&st!=='fall')tx+=(160-tx)*(1-Math.exp(-7*dt));const up=st==='rise'||st==='live'||st==='topple'?1:0;wrig+=(up-wrig)*(1-Math.exp(-9*dt));const Y=TY-wrig*230;arc.style.opacity=1-Math.min(1,wrig*2);arc.setAttribute('transform',`translate(${tx} ${Y}) rotate(${90+(tx-160)*.12})`);
if(st==='swing'){const c=Math.cos(b.r*Math.PI/180),s=Math.sin(b.r*Math.PI/180),cx=160+dx,cy=dy+b.h,p=(x,y)=>`${cx+x*c-y*s} ${cy+x*s+y*c}`;rope.setAttribute('d',`M${p(-120,-b.h+2)}L${tx} ${Y+30}L${p(120,-b.h+2)}`);rl=0}else{rl=Math.min(1,rl+dt*7);const e=(1-outQ(rl))*70;rope.setAttribute('d',e>1?`M${tx-e*.7} ${Y+30+e}L${tx} ${Y+30}L${tx+e*.7} ${Y+30+e}`:'')}
let gx=tx,gy=Y;if(st==='push'||st==='wait'&&back<1){const b=B[st==='push'?n:n-1],s=Math.sign(b.x0||1);if(st==='push'){back=0;const hx=160+b.x+s*(160+9),hy=topY-b.h/2,k=t/.24;if(k<1){const e=io(k);gx=tx+(hx-tx)*e+s*Math.sin(e*Math.PI)*70;gy=Y+(hy-Y)*e}else{gx=hx;gy=hy}D.x=gx;D.y=gy}}
if(back<1&&st!=='push'){back=Math.min(1,back+dt/.32);const e=io(back);gx=D.x+(tx-D.x)*e;gy=D.y+(Y-D.y)*e}
if(st==='live'){/* and ends up as the status light in the address bar */const k=io(Math.min(1,t/.5)),bx=18.5,by=FLOOR+cam-total()-34+17+34*(1-barY);gx=tx+(bx-tx)*k;gy=TY+(by-TY)*k;const z=1-.5*k;dot.style.background='#2B55F5';dot.style.transform=`translate(${gx}px,${gy}px) scale(${z})`}else{dot.style.background='#2B55F5';dot.style.transform=`translate(${gx}px,${gy}px)`}
return!(st==='live'&&t>1.6)};
let wrig=0,rl=1,back=1;
const loop=K.loop(stage,step);
const size=()=>{const s=stage.clientWidth;if(!s)return;const k=s<300?.64:s<420?.74:s<520?.88:1;stage.style.setProperty('--k',k);amp=k<.7?104:k<1?110:132;B.forEach(b=>b.h=b.el.offsetHeight);let y=0;B.forEach((b,i)=>{if(i<n){b.by=y}y+=b.h});loop.kick()};
stage.addEventListener('pointerdown',e=>{ptype=e.pointerType;if(ptype==='mouse'&&!e.button&&st!=='live')drop()});
stage.addEventListener('click',e=>{if(ptype!=='mouse'&&st!=='live')drop()});
dropB.addEventListener('pointerdown',e=>ptype=e.pointerType);dropB.addEventListener('click',()=>drop());
auto.addEventListener('click',()=>{if(K.rm.matches){if(st==='live'){root.classList.remove('live');bar.style.visibility='hidden';barY=0;st='swing';fresh();st='swing'}else while(st!=='live')calm();return}
if(st==='live'){reset();loop.kick();return}if(bot)return;bot=true;auto.dataset.used=1;dropB.setAttribute('aria-disabled','true');say('Building.');loop.kick()});
size();new ResizeObserver(size).observe(stage);fresh();loop.kick();
});
