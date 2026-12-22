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
toyKit.each('calls',root=>{
const K=toyKit,$=s=>root.querySelector(s),stage=$('.tc-g'),cv=$('canvas'),c=cv.getContext('2d'),got=$('[data-got]'),clock=$('[data-time]'),over=$('.tc-o'),go=$('[data-start]'),pauseB=$('[data-pause]'),skip=$('[data-skip]'),note=$('.tc-n'),live=$('.toy-live'),PI=Math.PI,BLUE='#2B55F5',INK='#0F1115';
const say=s=>{live.textContent=s;note.textContent='';s.split(/(text-back)/).forEach((p,i)=>{const e=document.createElement('span');e.textContent=p;if(i%2)e.style.whiteSpace='nowrap';note.append(e)})},phrase=(a,b)=>a===b?`You caught all ${b}. On a real job you'd miss some, and those can get a text.`:`You caught ${a} of ${b}. With text-back, the other ${b-a===1?'one gets a text':b-a+' get a text'}.`;
/* reduced motion: a short list, no falling */
if(K.rm.matches){const Q=['Kitchen sink is leaking','Need a quote for Friday','Are you open Saturday?','No hot water','Can you call me back?','Is this the right number?'];stage.hidden=true;$('.tc-how').textContent=' Answer some of these, then turn on text-back.';const l=document.createElement('ul');l.className='tc-l';let n=0;const rows=Q.map(q=>{const li=document.createElement('li'),b=document.createElement('b'),a=document.createElement('button');b.textContent=q;a.className='btn line';a.type='button';a.textContent='Answer';a.setAttribute('aria-label','Answer: '+q);a.onclick=()=>{n++;const s=document.createElement('span');s.textContent='Answered';s.tabIndex=-1;a.replaceWith(s);s.focus({preventScroll:true});live.textContent=n+' of 6 answered.'};li.append(b,a);l.append(li);return li});stage.after(l);pauseB.hidden=true;$('[data-sound]').hidden=true;skip.className='btn';skip.textContent='Turn on text-back';note.textContent='Six people are calling.';skip.onclick=()=>{if(l.dataset.d){return}l.dataset.d=1;rows.forEach(r=>{const a=r.querySelector('button');if(a){const s=document.createElement('span');s.className='r';s.textContent='Texted: Sorry we missed you. How can we help?';a.replaceWith(s)}});say(n?phrase(n,6):'You were busy. With text-back, all 6 get a text.');skip.disabled=true};return}
const H=380,FL=344,R=20,LEN=20,TOP=H-150;
let W=0,S=1,st='ready',prev,t=0,calls=[],floor=[],pops=[],words=[],sent=0,caught=0,next=0,lastX=0,pairs=[],vis=0,ptype='mouse',keyL=0,keyR=0,lean=0,walk=0,blink=2,wince=0,cheer=0,dip=0,dipV=0,looks=0,rep=0,look=[0,0],last=-1;
const me={x:0,to:0,v:0};
const size=()=>{const w=stage.clientWidth;if(!w)return;const h=stage.clientHeight,D=Math.min(devicePixelRatio||1,2);if(cv.width===Math.round(w*D)&&cv.height===Math.round(h*D))return;cv.width=Math.round(w*D);cv.height=Math.round(h*D);const o=W;S=h/H*D;W=w/h*H;if(o){const k=W/o;me.x*=k;me.to*=k;for(const a of[calls,floor])for(const q of a)q.x*=k}else me.x=me.to=W/2;paint()};
const rr=(x,y,w,h,r)=>{c.beginPath();c.roundRect?c.roundRect(x,y,w,h,r):c.rect(x,y,w,h)};
const handset=(x,y,s,a,col)=>{c.save();c.translate(x,y);c.rotate(a-.75);c.scale(s,s);c.fillStyle=c.strokeStyle=col;c.lineWidth=5;c.lineCap='butt';c.beginPath();c.arc(0,6.5,10.5,PI*1.12,PI*1.88);c.stroke();for(const s of[-1,1]){c.save();c.translate(s*10,4);c.rotate(s*.3);rr(-3.9,-3.4,7.8,8,2.4);c.fill();c.restore()}c.restore()};
const call=q=>{const z=q.s??1,wob=Math.sin(q.p*2*PI*2.2)*.16;/* ringing: arcs either side */if(q.y<TOP+40){const k=(q.p*1.6)%1;c.strokeStyle=BLUE;c.lineWidth=2.4;c.lineCap='round';for(const d of[0,PI]){c.globalAlpha=(1-k)*.8;c.beginPath();c.arc(q.x,q.y,R+3+k*9,d-.5,d+.5);c.stroke()}c.globalAlpha=1}c.fillStyle=BLUE;c.beginPath();c.arc(q.x,q.y,R*z,0,7);c.fill();handset(q.x,q.y,z,wob,'#fff')};
/* the person: blue overalls, a cap, and a toolbox held overhead */
const person=()=>{const x=me.x,run=Math.min(1,Math.abs(me.v)/160),a=walk,b=Math.abs(Math.sin(a))*3*run,y=FL-b,dk=dip;c.save();c.translate(x,y);c.lineCap='round';c.lineJoin='round';
c.strokeStyle=INK;c.lineWidth=9;for(const s of[-1,1]){const f=Math.sin(a+(s>0?PI:0))*15*run;c.beginPath();c.moveTo(s*8,-34);c.quadraticCurveTo(s*9+f*.3,-20,s*9+f,-5+b-Math.max(0,Math.cos(a+(s>0?PI:0)))*7*run);c.stroke()}
c.rotate(lean*.6);const by=dk*.35;c.fillStyle=BLUE;rr(-20,-80+by,40,50-by,12);c.fill();c.fillStyle='#fff';rr(-9,-66+by,18,13,3);c.fill();c.fillStyle=BLUE;rr(-6,-63+by,12,2.6,1);c.fill();
/* head */const hy=-94+by;c.fillStyle='#fff';c.strokeStyle=INK;c.lineWidth=3;c.beginPath();c.arc(0,hy,15,0,7);c.fill();c.stroke();c.fillStyle=INK;c.beginPath();c.arc(0,hy-2,15.6,PI,0);c.closePath();c.fill();rr(look[0]>0?2:-22,hy-5,20,4.6,2.3);c.fill();
const ex=look[0]*4,ey=look[1]*2.5;if(wince>0){c.lineWidth=2.4;for(const s of[-1,1]){c.beginPath();c.moveTo(s*8,hy+1);c.lineTo(s*3.6,hy+3.4);c.lineTo(s*8,hy+5.6);c.stroke()}}else{const h=blink<.1?.6:2.4;for(const s of[-1,1]){c.beginPath();c.ellipse(s*5+ex,hy+4+ey,2.3,h,0,0,7);c.fill()}}
c.lineWidth=2.2;c.beginPath();if(wince>0)c.arc(0,hy+13,3.4,PI,0);else if(cheer>0)c.arc(ex*.6,hy+8,4,0,PI);else{c.moveTo(-2.6+ex*.6,hy+10);c.lineTo(2.6+ex*.6,hy+10)}c.stroke();
/* arms and toolbox */const ty=-121+dk;c.strokeStyle=INK;c.lineWidth=7;for(const s of[-1,1]){c.beginPath();c.moveTo(s*17,-72+by);c.quadraticCurveTo(s*37,-84+dk*.7,s*31,ty+6);c.stroke()}
c.translate(0,ty);c.rotate(lean*.5);c.fillStyle=INK;c.beginPath();c.moveTo(-44,-18);c.lineTo(44,-18);c.lineTo(38,6);c.lineTo(-38,6);c.closePath();c.fill();c.fillStyle=BLUE;rr(-47,-20,94,6,3);c.fill();c.fillStyle='#fff';rr(-9,-8,18,7,2);c.fill();c.restore()};
const bubble=(x,y,s,q)=>{const w=q.tw+26,h=30;c.save();c.translate(K.clamp(x,w/2+6,W-w/2-6),y);c.scale(s,s);c.fillStyle=BLUE;rr(-w/2,-h,w,h,15);c.fill();const tx=K.clamp(x-K.clamp(x,w/2+6,W-w/2-6),-w/2+16,w/2-16);c.beginPath();c.moveTo(tx-7,-3);c.lineTo(tx+7,-3);c.lineTo(tx,8);c.fill();c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.fillText(q.txt,0,-h/2+1);c.restore()};
const paint=()=>{if(!W)return;c.setTransform(S,0,0,S,0,0);c.clearRect(0,0,W,H);c.fillStyle=c.strokeStyle='#DCE3FB';c.fillRect(0,FL,W,H-FL);const wh=W<420?W*.02:W*.06;rr(wh,FL-170,78,170,18);c.fill();c.lineWidth=13;c.lineJoin='round';c.lineCap='butt';c.beginPath();c.moveTo(wh+39,FL-165);c.lineTo(wh+39,96);c.arcTo(wh+39,74,wh+61,74,22);c.lineTo(W*.84-22,74);c.arcTo(W*.84,74,W*.84,96,22);c.lineTo(W*.84,FL);c.stroke();c.fillRect(W*.84-13,150,26,14);c.fillRect(W*.84-13,FL-60,26,14);c.lineWidth=7;c.beginPath();c.arc(W*.84,206,19,0,7);c.stroke();c.fillStyle='#EEF1FE';c.beginPath();c.arc(wh+39,FL-60,15,0,7);c.fill();c.fillStyle=INK;c.fillRect(0,FL-1.5,W,3);
for(const q of floor){c.globalAlpha=1;c.fillStyle=q.on?BLUE:'#A9B1C3';c.beginPath();c.arc(q.x,q.y,R*(q.z||1)*.86,0,7);c.fill();handset(q.x,q.y,.86*(q.z||1),q.a,'#fff')}
if(st==='ready'&&!sent)for(const[x,y,p]of[[.2,.3,.1],[.8,.24,.5],[W<400?.86:.66,.52,.8]])call({x:W*x,y:H*y,p});
person();calls.forEach(call);
for(const p of pops){const k=p.t/.2;c.strokeStyle=BLUE;c.globalAlpha=1-k;c.lineWidth=3;for(let i=0;i<7;i++){const a=PI+i*PI/6;c.beginPath();c.moveTo(p.x+Math.cos(a)*(14+k*14),p.y+Math.sin(a)*(10+k*12));c.lineTo(p.x+Math.cos(a)*(18+k*24),p.y+Math.sin(a)*(14+k*20));c.stroke()}}c.globalAlpha=1;
c.font='600 15px Poppins,sans-serif';c.textAlign='center';c.textBaseline='middle';for(const w of words){const k=w.t/.8;c.globalAlpha=Math.min(1,(1-k)*2.5);c.fillStyle=INK;c.fillText(w.s,w.x,w.y-26*(1-Math.pow(1-k,3)))}c.globalAlpha=1;
c.font='500 13px Poppins,sans-serif';for(const q of floor)if(q.b){bubble(q.x,q.by,q.b,q)}};
const HI=['Hello!','Yep, got it.','On my way.','Tuesday works.','Hi there!','Sure thing.'];
const spawn=x=>{calls.push({x,y:-24,p:Math.random(),v:120+90*Math.min(1,t/LEN)});sent++;lastX=x;K.tone(880,.05,{g:.02});K.tone(988,.05,{g:.02,at:.07})};
const start=()=>{st='play';t=0;calls=[];floor=[];pops=[];words=[];sent=caught=0;next=.25;lastX=W/2;pairs=[7.5,11.8,15.2,17.6];cheer=wince=0;over.hidden=true;pauseB.hidden=false;pauseB.textContent='Pause';pauseB.classList.add('line');skip.hidden=false;me.to=W/2;got.textContent='0 caught';clock.textContent=LEN+'s';last=LEN;note.textContent='Go.';live.textContent='Calls are coming in.';stage.tabIndex=0;stage.focus({preventScroll:true});loop.kick()};
const pause=()=>{if(st!=='play')return;st='paused';keyL=keyR=0;over.hidden=false;go.textContent='Tap to continue';pauseB.textContent='Continue';live.textContent='Paused.'};
const resume=()=>{if(st!=='paused')return;st='play';over.hidden=true;pauseB.textContent='Pause';live.textContent='Playing.';stage.focus({preventScroll:true});loop.kick()};
const replay=()=>{if(document.activeElement===pauseB)stage.focus({preventScroll:true});st='replay';t=0;rep=0;calls=[];pauseB.hidden=true;over.hidden=true;clock.textContent='';me.to=W+90;floor.sort((a,b)=>a.x-b.x);say(floor.length?'Now with text-back on.':'You caught them all.');
const show=Math.min(floor.length,W<420?5:9),step=Math.max(1,floor.length/show),T=['Sorry we missed you!','How can we help?','Want a time?','We saw your call.'];const ends=[];floor.forEach((q,i)=>{q.gx=W*(i+.5)/floor.length;q.gs=Math.min(1,W/floor.length/36);q.at=.5+i*(2.8/Math.max(floor.length,4));q.on=false;if(Math.floor(i/step)!==Math.floor((i-1)/step)){const j=Math.floor(i/step);c.font='500 13px Poppins,sans-serif';q.txt=T[j%4];q.tw=c.measureText(q.txt).width;const w=q.tw+26,x=K.clamp(q.gx,w/2+6,W-w/2-6);let l=0;while((ends[l]??-9)>x-w/2-6)l++;ends[l]=x+w/2;q.lane=l}})};
const result=()=>{st='ready';over.hidden=true;pauseB.hidden=false;pauseB.textContent='Play again';pauseB.classList.remove('line');skip.hidden=true;say(root.dataset.demo?'Say you catch 8 of 12. With text-back, the other 4 get a text.':phrase(caught,sent));delete root.dataset.demo;cheer=9};
const miss=(q)=>{floor.push({x:q.x,y:q.y,vy:q.v,vx:(Math.random()-.5)*50,a:0,z:1});wince=.45;K.tone(196,.18,{to:130,g:.035})};
const step=dt=>{if(st==='paused'){paint();return false}
t+=dt;blink-=dt;if(blink<0)blink=2+Math.random()*2.5;wince-=dt;cheer-=dt;
if(st==='play'){const l=Math.max(0,Math.ceil(LEN-t));if(l!==last){last=l;clock.textContent=l+'s'}
if(t>next&&t<LEN-1.7){let x;if(pairs.length&&t>pairs[0]){pairs.shift();const m=34,a=me.x<W/2;spawn(a?m:W-m);x=a?W-m:m;next=t+1.15}else{const r=Math.min(190,W*.62);x=K.clamp(lastX+(Math.random()*2-1)*r,34,W-34);if(Math.abs(x-lastX)<34)x=K.clamp(W-x,Math.max(34,lastX-r),Math.min(W-34,lastX+r));next=t+1.1-.45*Math.min(1,t/LEN)}spawn(x)}
if(keyL||keyR){me.to=K.clamp(me.x+((keyR?1:0)-(keyL?1:0))*60,44,W-44)}
for(const q of calls){q.p+=dt;const y0=q.y;q.y+=q.v*dt;const ty=FL-139;if(!q.no&&y0+R*.6<=ty+2&&q.y+R*.6>ty-6){if(Math.abs(q.x-me.x)<44+12){q.out=1;caught++;dipV=130;cheer=.6;wince=0;got.textContent=caught+' caught';pops.push({x:q.x,y:ty,t:0});words.push({x:K.clamp(q.x,48,W-48),y:ty-22,t:0,s:HI[caught%6]});K.tone([523,587,659,784,880][caught%5],.13,{type:'triangle',g:.05});K.buzz(ptype)}else if(q.y+R*.6>ty+10)q.no=1}
if(!q.out&&q.y>FL-R-4){q.out=1;miss(q)}}
calls=calls.filter(q=>!q.out);if(t>=LEN-1.7&&!calls.length&&t>LEN-1)replay()}
else if(st==='replay'){for(const q of floor){if(!q.on&&t>q.at){q.on=1;q.vy=-190;q.vx=0;q.b=0.01;q.bv=0;K.tone(700+rep*40,.08,{to:1000+rep*40,g:.045});rep++;cheer=.8}if(q.on){if(q.txt){q.by=FL-52-q.lane*38;q.bv+=((1-q.b)*320-q.bv*22)*dt;q.b=Math.max(.01,q.b+q.bv*dt)}}else q.b=0}
if(t>(floor.length?floor.at(-1).at+.9:.3))result()}
/* misses drop, bounce once and lie there */
for(const q of floor){if(q.gx!=null&&st!=='play'){q.x+=(q.gx-q.x)*(1-Math.exp(-9*dt));q.z+=(q.gs-q.z)*(1-Math.exp(-9*dt))}const rest=FL-R*.86*q.z-1.5;if(q.y<rest||q.vy<0){q.vy+=900*dt;q.y+=q.vy*dt;if(q.y>=rest){q.y=rest;q.vy=q.vy>70?-q.vy*.32:0}}q.x=K.clamp(q.x+q.vx*dt,18,W-18);q.a+=q.vx*dt/R;q.vx*=Math.exp(-2.2*dt);if(st!=='play'&&!q.txt)q.b=0}
const x0=me.x;me.x+=(me.to-me.x)*(1-Math.exp(-(keyL||keyR?7:st==='play'?20:5)*dt));if(st==='play'&&t>.6)me.x=K.clamp(me.x,44,W-44);const v=(me.x-x0)/dt;me.v+=(v-me.v)*(1-Math.exp(-16*dt));walk+=Math.abs(me.v)*dt*.085;lean+=(K.clamp(me.v*.00042,-.2,.2)-lean)*(1-Math.exp(-12*dt));dipV+=(-dip*520-dipV*20)*dt;dip+=dipV*dt;
const n=calls.reduce((a,q)=>!q.no&&(!a||q.y>a.y)?q:a,null),lx=n?K.clamp((n.x-me.x)/80,-1,1):0,ly=n?-1:0;look[0]+=(lx-look[0])*(1-Math.exp(-12*dt));look[1]+=(ly-look[1])*(1-Math.exp(-12*dt));
for(const a of[pops,words])for(const p of a)p.t+=dt;pops=pops.filter(p=>p.t<.2);words=words.filter(p=>p.t<.8);
paint();return st!=='ready'||Math.abs(me.v)>1||words.length||floor.some(q=>q.vy)||t<8};
const loop=K.loop(stage,step,pause);
const point=e=>{const b=stage.getBoundingClientRect();me.to=K.clamp((e.clientX-b.left)/b.width*W,44,W-44)};let pid=null;
stage.addEventListener('pointerdown',e=>{ptype=e.pointerType;if(st!=='play'||e.target.closest('button'))return;pid=e.pointerId;point(e);if(ptype!=='mouse')try{stage.setPointerCapture(pid)}catch{}});
stage.addEventListener('pointermove',e=>{if(st==='play'&&(e.pointerType==='mouse'||e.pointerId===pid))point(e)});
for(const n of['pointerup','pointercancel'])stage.addEventListener(n,()=>pid=null);
const L=['ArrowLeft','a','A'],Q=['ArrowRight','d','D'];
stage.addEventListener('keydown',e=>{if(e.target!==stage||e.metaKey||e.ctrlKey||e.altKey)return;if(L.includes(e.key)){keyL=1;if(st==='play')e.preventDefault()}else if(Q.includes(e.key)){keyR=1;if(st==='play')e.preventDefault()}else if(e.key==='p'||e.key==='P')st==='paused'?resume():pause();else if(e.key==='Escape')pause()});
stage.addEventListener('keyup',e=>{if(L.includes(e.key))keyL=0;if(Q.includes(e.key))keyR=0;if(!keyL&&!keyR&&st==='play')me.to=me.x+me.v*.05});
stage.addEventListener('blur',()=>keyL=keyR=0);
go.addEventListener('click',()=>st==='paused'?resume():start());pauseB.addEventListener('click',()=>st==='ready'?start():st==='paused'?resume():pause());
skip.addEventListener('click',()=>{if(st==='replay')return;stage.tabIndex=0;stage.focus({preventScroll:true});if(st==='play'||st==='paused')for(const q of calls)floor.push({x:q.x,y:q.y,vy:0,vx:0,a:0,z:1});if(st==='ready'||sent<4){root.dataset.demo=1;sent=12;caught=8;got.textContent='8 caught';floor=[.14,.36,.68,.88].map(x=>({x:W*x,y:FL-R*.86-1.5,vy:0,vx:0,a:0,z:1}))}replay();loop.kick()});
note.textContent="Miss a few and see what happens.";size();new ResizeObserver(size).observe(stage);document.fonts?.ready.then(()=>paint());
});
