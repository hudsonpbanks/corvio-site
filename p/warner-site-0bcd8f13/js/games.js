// Three small games. The physics cores were tuned with bots before any of this was drawn.
const LAWN=(()=>{
// "Just the Grass" core. Units: feet, seconds, degrees. Fixed 1/120 s step. No DOM.
const C={R0:7,RMAX:36,UP:30,DOWN:34,K:9,WET:1.0,DRYSHARE:.35,DT:1/120};
// edge(th) = distance in ft from the head to the edge of the lawn at heading th
const box=(w,h)=>t=>{const c=Math.cos(t*Math.PI/180),s=Math.sin(t*Math.PI/180);return Math.min(c>1e-6?w/c:1e9,s>1e-6?h/s:1e9)};
const YARDS=[
 {name:'Square corner',a0:0,a1:90,sweep:34,passes:3,edge:box(26,24)},
 {name:'Curved walk',a0:0,a1:120,sweep:40,passes:3,edge:t=>21+8*Math.sin((t*2.6+20)*Math.PI/180)},
 {name:'The neighbor',a0:0,a1:180,sweep:48,passes:3,edge:t=>{let e=24+7*Math.cos(t*2*Math.PI/180);if(t>62&&t<92)e=Math.min(e,14);if(t>128&&t<150)e=Math.min(e,17);return e}},
];
function make(y){return{y,t:0,th:y.a0,dir:1,pass:0,r:C.R0,v:0,wet:new Float32Array(181*40),over:0,used:0,done:false}}
function step(s,held){const d=C.DT,y=s.y,tgt=held?C.UP:-C.DOWN;s.v+=(tgt-s.v)*Math.min(1,C.K*d);s.r+=s.v*d;
 if(s.r<C.R0){s.r=C.R0;s.v=Math.max(0,s.v)}if(s.r>C.RMAX){s.r=C.RMAX;s.v=Math.min(0,s.v)}
 const a=y.sweep*(1+.12*s.pass)*d;s.th+=s.dir*a;if(s.th>=y.a1||s.th<=y.a0){s.th=Math.max(y.a0,Math.min(y.a1,s.th));s.dir*=-1;s.pass++;if(s.pass>=y.passes)s.done=true}
 const i=Math.round(s.th),e=y.edge(s.th);for(let k=0;k<40&&k<s.r;k++)if(k<e)s.wet[i*40+k]=1;
 s.used+=s.r*s.r*a;if(s.r>e+1)s.over+=(s.r*s.r-(e+1)*(e+1))*a;s.t+=d}
function score(s){let g=0,n=0;for(let i=s.y.a0;i<=s.y.a1;i++){const e=s.y.edge(i);for(let k=0;k<40&&k<e;k++){n+=k+.5;g+=(k+.5)*s.wet[i*40+k]}}return{green:g/n,waste:s.over/s.used,t:s.t}}

return{C,YARDS,make,step,score}})();
const LEAK=(()=>{
// "Find the Leak" core. 1 cell = 1.5 in. Patch 96 x 128 cells = 12 x 16 ft. Depth in inches.
const C={W:96,H:128,PIPE:10,BITE_R:8,BITE_D:4.6,LAMBDA:26,HIT:6,CD:.16};
function rng(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function make(o,R){ // o:{slope,decoy,lines}
 const s={o,dep:new Float32Array(C.W*C.H),bites:0,strike:0,found:false};s.lx=16+R()*(C.W-32);s.ly=18+R()*(C.H-60);
 const a=(R()-.5)*1.2;s.dx=Math.sin(a);s.dy=Math.cos(a); // downhill
 s.line=o.lines?{a:R()*Math.PI,off:16+R()*10}:null;
 s.fx=s.lx+s.dx*o.slope;s.fy=s.ly+s.dy*o.slope; // where the lawn looks wettest
 if(o.decoy){const q=R()*6.28;s.kx=Math.max(12,Math.min(84,s.lx+44*Math.cos(q)));s.ky=Math.max(12,Math.min(116,s.ly+44*Math.sin(q)))}return s}
// moisture 0..1 at a depth: at the surface it is centred on the soggy spot; at pipe depth, on the leak
function moist(s,x,y,d){const k=Math.min(1,d/C.PIPE),cx=s.fx+(s.lx-s.fx)*k,cy=s.fy+(s.ly-s.fy)*k;let m=Math.exp(-Math.hypot(x-cx,y-cy)/C.LAMBDA);if(s.o.decoy)m=Math.max(m,(1-k)*.8*Math.exp(-Math.hypot(x-s.kx,y-s.ky)/14));return m}
const lineDist=(s,x,y)=>s.line?Math.abs((x-s.lx)*Math.cos(s.line.a)+(y-s.ly)*Math.sin(s.line.a)-s.line.off):1e9;
function bite(s,x,y){s.bites++;if(lineDist(s,x,y)<C.BITE_R*.7){s.strike++;return'line'}
 for(let j=-10;j<=10;j++)for(let i=-10;i<=10;i++){const X=Math.round(x)+i,Y=Math.round(y)+j;if(X<0||Y<0||X>=C.W||Y>=C.H)continue;const q=Math.hypot(i,j)/C.BITE_R;if(q<1){const n=Y*C.W+X;s.dep[n]=Math.min(C.PIPE+1.5,s.dep[n]+C.BITE_D*(1-q*q*q))}}
 const n=Math.round(s.ly)*C.W+Math.round(s.lx);if(s.dep[n]>=C.PIPE&&Math.hypot(x-s.lx,y-s.ly)<C.HIT+3){s.found=true;return'found'}return'dirt'}

return{C,rng,make,moist,lineDist,bite}})();
const BLOW=(()=>{
// "Blow It Out" core. Pressure in psi. Fixed 1/120 s step.
const C={RED:50,LO:32,FILL:46,DROP:58,DT:1/120,BURST:.55,HEAT:.42,COOL:.5,BACK:.24,REST:.9,DRY:.03};
const ZONES=[ // farthest first
 {n:'Back fence',vol:1.0,stiff:1.0},{n:'Side yard',vol:.8,stiff:1.2},{n:'Garden',vol:.6,stiff:1.45},{n:'Front lawn',vol:1.25,stiff:.95},{n:'By the box',vol:.7,stiff:1.6}];
function make(z){return{z,p:0,w:1,cycle:1,rest:0,over:0,heat:0,t:0,done:false,fail:null,perfect:0,ez:0}}
function step(s,held){const d=C.DT,z=s.z;s.t+=d;const open=1-s.w; // empty pipe holds less back pressure
 const eq=held?64*z.stiff*(1-.42*open):0,rate=held?1.5*z.stiff:3.4;s.p+=(eq-s.p)*rate*d;
 const q=s.p>12?(s.p-12)/38:0;if(s.w>0)s.w=Math.max(0,s.w-q*d*.42/z.vol);
 if(s.p>C.RED)s.over+=d;else s.over=Math.max(0,s.over-d*.7);if(s.over>C.BURST*(1+s.ez))s.fail='burst';
 if(s.w<=C.DRY&&s.p>14)s.heat+=C.HEAT*d*s.p/40/(1+s.ez);else s.heat=Math.max(0,s.heat-C.COOL*d*.3);if(s.heat>1)s.fail='hot';
 if(s.p<8&&s.w<.25)s.rest+=d;else s.rest=0;
 if(s.rest>C.REST/(1+s.ez*.4)){ // ez: each miss makes the next try on that zone easier, so nobody gets stuck
  if(s.cycle===1){s.cycle=2;s.w=Math.max(s.w,C.BACK);s.rest=0}else if(s.w<=.08)s.done=true;else s.rest=0}}

return{C,ZONES,make,step}})();
// where the head and the cut pipe sit in each picture (printed by the 3D scene): the first four spots line up, the last one has the valve box in it
const GP={out:{d:{head:[.3,.6509],pipes:[[-.0174,.248],[.2619,1]],y:.7432,top:.7401},p:{head:[.33,.5519],pipes:[[-.0145,.2734],[.2885,1]],y:.6053,top:.6036}},box:{d:{head:[.8373,.6509],pipes:[[.5156,.781],[.7949,1]],y:.7432,top:.7401},p:{head:[.7388,.5519],pipes:[[.3902,.6784],[.6932,1]],y:.6053,top:.6036}}};

const $=s=>document.querySelector(s),box=$('[data-game]'),cv=box.querySelector('canvas'),cx=cv.getContext('2d'),ov=$('[data-ov]'),hud=box.querySelector('.hud'),h1=$('[data-h1]'),h2=$('[data-h2]'),live=$('[data-live]'),les=$('[data-lesson]'),go=$('[data-go]'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let W=0,H=0,D=1,cur='grass',G=null,run=false,raf=0,held=false,last=0,acc=0,said=0;
const im=s=>new Promise(r=>{const m=new Image;m.onload=()=>r(m);m.onerror=()=>r(null);m.src=s});const IM={};const need=async(...k)=>{for(const n of k)IM[n]??=await im('img/game/'+n+'.webp')};
// every zone is its own spot in the yard: wide and tall pictures of each
const zpic=(n,p=box.clientHeight>box.clientWidth)=>`zone-${['back','side','garden','front','box'][Math.min(4,n)]}-${p?'p':'d'}`;
const best=(k,v,low)=>{try{const b=localStorage.getItem('w-'+k),n=b===null?v:low?Math.min(+b,v):Math.max(+b,v);localStorage.setItem('w-'+k,n);return n}catch{return v}};
const say=t=>{const n=performance.now();if(n-said>1800){said=n;live.textContent=t}};
const size=()=>{D=Math.min(devicePixelRatio||1,2);W=box.clientWidth;H=box.clientHeight;cv.width=W*D;cv.height=H*D;G?.size?.()};
const TXT={grass:'Hi Korey, my sprinklers are watering more than the grass. Can you take a look?',leak:"Hi Korey, I think I've got a leak in the yard. Can you come look?",blow:'Hi Korey, can you blow out my sprinklers?'};
const INFO={grass:{t:'Water the grass. Just the grass.',d:'Hold to throw farther. Let go to pull it in.',l:"A normal sprinkler head can't change its reach as it swings. That's why where you put them matters."},leak:{t:"Something's leaking down there.",d:'Tap to dig. Follow the wet dirt.',l:'Digging for real? In Utah you call 811 at least 3 business days first. They mark the gas and power lines for free.'},blow:{t:'Get the water out before it freezes.',d:'Hold for air. Let go before the needle hits red.',l:'A few short pushes beat one long one, and dry pipe gets hot. That part is true in real life too.'}};
const card=(t,d,b,end)=>{ov.hidden=false;ov.querySelector('[data-t]').textContent=t;ov.querySelector('[data-d]').textContent=d;go.textContent=b;ov.querySelector('.btn.dark')?.remove();if(end){const a=document.createElement('a');a.className='btn dark';a.href='sms:+13854842546?&body='+encodeURIComponent(TXT[cur]);a.textContent='Text Korey about the real one';ov.append(a)}box.querySelector('.x')?.remove();hud.hidden=true;live.textContent=t+' '+d};
const stop=()=>{run=false;document.body.classList.remove('playing');cancelAnimationFrame(raf);raf=0;held=false};
const pick=async k=>{stop();cur=k;box.dataset.k=k;document.querySelectorAll('[data-g]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.g===k));card(INFO[k].t,INFO[k].d,'Play');les.textContent=INFO[k].l;size();await need('lawn','lawn-dry');if(k==='blow'){await need(zpic(0));if(cur!==k)return;need(...[1,2,3,4].map(zpic))}G=GAMES[k]();G.size?.();G.draw(0)};
const start=()=>{G=GAMES[cur]();G.size?.();ov.hidden=true;hud.hidden=false;h1.textContent=h2.textContent='';const x=document.createElement('button');x.className='x';x.type='button';x.textContent='×';x.setAttribute('aria-label','Stop the game');x.onclick=()=>pick(cur);box.append(x);run=true;document.body.classList.add('playing');last=performance.now();acc=0;box.focus({preventScroll:true});box.scrollIntoView({block:'center',behavior:calm?'auto':'smooth'});raf=requestAnimationFrame(loop)};
const loop=n=>{if(!run)return;let d=Math.min(.05,(n-last)/1000);last=n;acc+=d;while(acc>=1/120){acc-=1/120;G.step(1/120)}G.draw(d);raf=requestAnimationFrame(loop)};
const over=(t,d)=>{stop();G.draw(0);card(t,d,'Play again',true);go.focus({preventScroll:true})};
go.onclick=start;document.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>pick(b.dataset.g));
const at=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
// holding a finger down makes iPhones select words and pop up menus. Not in here.
cv.addEventListener('touchstart',e=>{if(run&&e.cancelable)e.preventDefault()},{passive:false});box.addEventListener('contextmenu',e=>e.preventDefault());box.addEventListener('selectstart',e=>e.preventDefault());
cv.addEventListener('pointerdown',e=>{if(!run)return;e.preventDefault();getSelection()?.removeAllRanges();cv.setPointerCapture(e.pointerId);held=true;G.down?.(...at(e))});cv.addEventListener('pointermove',e=>{if(run)G.move?.(...at(e),held)});for(const n of['pointerup','pointercancel'])cv.addEventListener(n,()=>held=false);
box.addEventListener('keydown',e=>{if(!run)return;if(e.key==='Escape')return pick(cur);if(e.target!==box)return;if(e.key===' '||e.key==='Enter'){e.preventDefault();if(!e.repeat){held=true;G.key?.(e.key)}}else if(e.key.startsWith('Arrow')&&G.key){e.preventDefault();G.key(e.key)}});box.addEventListener('keyup',e=>{if(e.key===' '||e.key==='Enter')held=false});
document.addEventListener('visibilitychange',()=>{last=performance.now();held=false});new ResizeObserver(()=>{if(box.clientWidth!==W||box.clientHeight!==H){size();if(!run)G?.draw(0)}}).observe(box);
const layer=()=>{const c=document.createElement('canvas');c.width=cv.width;c.height=cv.height;return c},wait=(s,f)=>{const g=G;setTimeout(()=>{if(run&&G===g)f()},s*1000)};
const GAMES={
grass(){let n=0,S=LAWN.make(LAWN.YARDS[0]),tot=0,k=1,ox=0,oy=0,dry,green,mask,conc,wet,base,pts=[],busy=false,res=[],prev=null,thirst=false;
const pt=(a,r)=>[ox+Math.cos(a*Math.PI/180)*r*k,oy-Math.sin(a*Math.PI/180)*r*k],Y=()=>LAWN.YARDS[n];
const shape=(c,add=0)=>{const y=Y();c.beginPath();c.moveTo(ox,oy);for(let a=y.a0;a<=y.a1;a+=1)c.lineTo(...pt(a,y.edge(a)+add));c.closePath()};
const size=()=>{const y=Y(),wide=y.a1>95;k=wide?Math.min(W/70,H/40):Math.min(W/44,H/40);ox=y.a1===180?W/2:y.a1===120?W*.42:W*.14;oy=H*.93;if(y.a1===120)k=Math.min(W*.56/36,H*.86/36);if(y.a1===180)k=Math.min(W*.48/37,H*.88/37);
const tile=(c,m)=>{const x=c.getContext('2d');x.scale(D,D);const s=Math.max(W/m.width,H/m.height);x.drawImage(m,0,0,m.width*s,m.height*s)};
green=layer();tile(green,IM.lawn);dry=layer();tile(dry,IM['lawn-dry']);mask=layer();
conc=layer();const c=conc.getContext('2d');c.scale(D,D);c.fillStyle='#cbc5b9';c.fillRect(0,0,W,H);for(let i=0;i<W*H/14;i++){c.fillStyle=`rgba(${Math.random()<.5?'70,64,56':'255,252,244'},${Math.random()*.16})`;c.fillRect(Math.random()*W,Math.random()*H,1.3,1.3)}c.strokeStyle='rgba(80,74,66,.35)';c.lineWidth=2;for(let x=ox%(k*8);x<W;x+=k*8){c.beginPath();c.moveTo(x,0);c.lineTo(x,H);c.stroke()}for(let q=oy%(k*8);q<H;q+=k*8){c.beginPath();c.moveTo(0,q);c.lineTo(W,q);c.stroke()}
wet=layer();base=layer();const b=base.getContext('2d');b.drawImage(conc,0,0);b.scale(D,D);b.save();shape(b,.55);b.fillStyle='#b9b3a8';b.shadowColor='rgba(30,26,20,.5)';b.shadowBlur=8;b.shadowOffsetY=3;b.fill();b.restore();b.save();shape(b);b.clip();b.setTransform(1,0,0,1,0,0);b.drawImage(dry,0,0);b.restore();};
const wedge=(L,a0,a1,r0,r1,f)=>{if(r1<=r0)return;const c=L.getContext('2d');c.save();c.setTransform(D,0,0,D,0,0);c.fillStyle=f;c.beginPath();const p=a=>-a*Math.PI/180;c.arc(ox,oy,r1*k,p(Math.max(a0,a1)+.8),p(Math.min(a0,a1)-.8));c.arc(ox,oy,r0*k,p(Math.min(a0,a1)-.8),p(Math.max(a0,a1)+.8),true);c.fill();c.restore()};
return{size,step(d){if(busy)return;const a=S.th;LAWN.step(S,held);const e=Y().edge(S.th);wedge(mask,a,S.th,0,Math.min(S.r,e),'#fff');if(S.r>e)wedge(wet,a,S.th,e,S.r,'rgba(48,44,40,.10)');
if(!calm)for(let i=0;i<3;i++)pts.push({a:S.th+(Math.random()-.5)*2.4,m:S.r*(.72+Math.random()*.3),t:0});
if(S.done){busy=true;const s=LAWN.score(S);if(s.waste<.08&&s.green<.6)thirst=true;res.push(Math.round((s.green-s.waste)*100));if(n<2)wait(1.1,()=>{n++;S=LAWN.make(Y());size();busy=false;live.textContent='Yard '+(n+1)+' of 3'});else wait(1.1,()=>{const v=Math.max(0,Math.round(res.reduce((a,b)=>a+b)/3)),b=best('grass',v);over(thirst?`${v}. That lawn's still thirsty. Hold longer.`:v>=92?`${v}. The driveway never knew you were there.`:v>=82?`${v}. Good yard. The sidewalk got a sip.`:v>=65?`${v}. The neighbor would like a word.`:`${v}. That driveway's coming in nicely.`,`Green lawn, minus wasted water. Your best: ${b}.`)})}},
draw(dt){cx.setTransform(1,0,0,1,0,0);cx.drawImage(base,0,0);if(dt){const c=wet.getContext('2d');c.globalCompositeOperation='destination-out';c.fillStyle='rgba(0,0,0,'+dt*.05+')';c.fillRect(0,0,wet.width,wet.height);c.globalCompositeOperation='source-over'}cx.drawImage(wet,0,0);
const t=G===null?null:layer.t||(layer.t=document.createElement('canvas'));if(t){t.width=cv.width;t.height=cv.height;const c=t.getContext('2d');const sw=cv.width/7|0,sh=cv.height/7|0,m=layer.s||(layer.s=document.createElement('canvas'));m.width=sw;m.height=sh;m.getContext('2d').drawImage(mask,0,0,sw,sh);c.imageSmoothingQuality='high';c.drawImage(m,0,0,cv.width,cv.height);c.globalCompositeOperation='source-in';c.drawImage(green,0,0);cx.save();cx.setTransform(D,0,0,D,0,0);shape(cx);cx.clip();cx.setTransform(1,0,0,1,0,0);cx.drawImage(t,0,0);cx.restore()}
cx.setTransform(D,0,0,D,0,0);const lift=r=>Math.sin(Math.min(1,r)*Math.PI)*k*2.1;
if(run&&!busy){const g=cx.createLinearGradient(ox,oy,...pt(S.th,S.r));g.addColorStop(0,'rgba(255,255,255,.85)');g.addColorStop(1,'rgba(255,255,255,.12)');cx.strokeStyle='rgba(20,30,20,.18)';cx.lineWidth=k*.9;cx.beginPath();cx.moveTo(ox,oy);cx.lineTo(...pt(S.th,S.r));cx.stroke();cx.strokeStyle=g;cx.lineWidth=2.4;for(const o of[-.9,0,.9]){cx.beginPath();for(let i=0;i<=16;i++){const u=i/16,[x,y]=pt(S.th+o*u,S.r*u);cx[i?'lineTo':'moveTo'](x,y-lift(u))}cx.stroke()}
cx.fillStyle='rgba(255,255,255,.9)';pts=pts.filter(p=>(p.t+=dt*2.6)<1);for(const p of pts){const[x,y]=pt(p.a,p.m*p.t),s=1+p.t*1.3;cx.globalAlpha=1-p.t*.5;cx.fillRect(x,y-lift(p.t),s,s*1.5)}cx.globalAlpha=1;
if(n===0&&S.t<4){const[x,y]=pt(S.th,Math.min(S.r+4,30));cx.font='600 20px Jost,sans-serif';cx.textAlign='center';const e=Y().edge(S.th),w=S.r<e-2?'Hold':'Let go';cx.fillStyle='#fff';const m=cx.measureText(w).width;cx.fillRect(x-m/2-10,y-40,m+20,32);cx.fillStyle='#1a1b1e';cx.fillText(w,x,y-17)}}
cx.fillStyle='#17181a';cx.beginPath();cx.arc(ox,oy,k*.75,0,7);cx.fill();cx.fillStyle='#3a3d41';cx.beginPath();cx.arc(ox,oy,k*.42,0,7);cx.fill();
if(run){const s=LAWN.score(S);h1.textContent=`Yard ${n+1} of 3`;h2.textContent=S.used?`${Math.round(s.green*100)}% green`:'';say(`Yard ${n+1} of 3. ${Math.round(s.green*100)} percent green.${s.waste>.08?' A little on the sidewalk.':''}`)}}}},
leak(){const K=LEAK,O=[{slope:6},{slope:18,lines:1},{slope:24,lines:1,decoy:1}],R=K.rng(Date.now()&65535);let n=0,S=K.make(O[0],R),bites=0,clock=60,cool=0,busy=false,P=null,buf,gx=48,gy=64,geyser=0,spk=[],note='',nt=0,tall=true,pw=0,ph=0,grass=null,soil=null,q=1;
const tex=(m,w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});f(x,w,h,m);return x.getImageData(0,0,w,h).data};
const size=()=>{tall=H>W;const a=tall?96:128,b=tall?128:96;q=Math.min(6,Math.max(4,Math.round(Math.max(W/a,H/b)*Math.min(D,1.5))));pw=a*q;ph=b*q;buf=document.createElement('canvas');buf.width=pw;buf.height=ph;grass=tex(IM.lawn,pw,ph,(x,w,h,m)=>{const s=Math.max(w/m.width,h/m.height)*1.25;x.drawImage(m,0,0,m.width*s,m.height*s)});soil=new Float32Array(pw*ph);const g=[];for(const s of[90,34,12,5,2.2]){const gw=Math.ceil(pw/s)+2,gh=Math.ceil(ph/s)+2,A=new Float32Array(gw*gh).map(()=>Math.random());g.push([s,gw,A])}for(let y=0;y<ph;y++)for(let x=0;x<pw;x++){let v=0;for(let i=0;i<g.length;i++){const[s,gw,A]=g[i],X=x/s,Y=y/s,ix=X|0,iy=Y|0,fx=X-ix,fy=Y-iy,j=iy*gw+ix;v+=(A[j]*(1-fx)*(1-fy)+A[j+1]*fx*(1-fy)+A[j+gw]*(1-fx)*fy+A[j+gw+1]*fx*fy-.5)*[.5,.4,.45,.5,.55][i]}soil[y*pw+x]=v}paint()};
const cell=(x,y)=>tall?[x,y]:[95-y,x]; // screen cell to core cell
const back=(X,Y)=>tall?[X,Y]:[Y,95-X];
const dep=(X,Y)=>{X=Math.max(0,Math.min(95,X));Y=Math.max(0,Math.min(127,Y));const x=X|0,y=Y|0,x1=Math.min(95,x+1),y1=Math.min(127,y+1),fx=X-x,fy=Y-y,d=S.dep;return(d[y*96+x]*(1-fx)+d[y*96+x1]*fx)*(1-fy)+(d[y1*96+x]*(1-fx)+d[y1*96+x1]*fx)*fy};
const paint=()=>{const c=buf.getContext('2d'),I=c.createImageData(pw,ph),o=I.data,hm=new Float32Array(pw*ph);for(let y=0;y<ph;y++)for(let x=0;x<pw;x++){const[X,Y]=tall?[x/q,y/q]:[95-y/q,x/q];hm[y*pw+x]=dep(X,Y)}
for(let y=0;y<ph;y++)for(let x=0;x<pw;x++){const i=y*pw+x,d=hm[i],[X,Y]=tall?[x/q,y/q]:[95-y/q,x/q],s=soil[i];let r,g,b;const edge=d+s*1.1;
const m=K.moist(S,X,Y,d);
if(edge<.55){r=grass[i*4];g=grass[i*4+1];b=grass[i*4+2];const w=Math.max(0,m-.5)*1.3;r*=1-w*.55;g*=1-w*.28;b*=1-w*.2;const l=S.line?K.lineDist(S,X,Y):99;if(l<.75&&((X*Math.sin(S.line.a)-Y*Math.cos(S.line.a)+400)%9)<5.4&&s>-.55){r=r*.15+242*.85;g=g*.15+190*.85;b=b*.15+30*.85}if(d>.05){r*=.8;g*=.8;b*=.8}}
else{const w=Math.min(1,Math.max(0,(m-.16)*1.28)),lo=[186,132,94],hi=[70,41,29],v=1+s*.62;r=(lo[0]+(hi[0]-lo[0])*w)*v;g=(lo[1]+(hi[1]-lo[1])*w)*v;b=(lo[2]+(hi[2]-lo[2])*w)*v;
const pd=Math.abs((X-S.lx)*S.dy-(Y-S.ly)*S.dx);let pipe=false;if(d>K.C.PIPE-1.2&&pd<2.5){const t=pd/2.5,sh=(.55+.45*Math.sqrt(1-t*t))*(1+s*.05);r=238*sh;g=238*sh;b=232*sh;pipe=true;const al=(X-S.lx)*S.dx+(Y-S.ly)*S.dy;if(Math.abs(al)<3.4&&Math.abs(al)>2.5){r=48*sh;g=84*sh;b=180*sh}if(Math.abs(al)<.5&&pd<1.6){r=g=b=24}}
const e=x<pw-2&&y<ph-2?((hm[i+2]-d)+(hm[i+2*pw]-d)):0,rr=x<pw-2&&y<ph-2?(soil[i+1]-s)+(soil[i+pw]-s):0;let L=pipe?1:Math.max(.35,Math.min(1.6,1-e*.34-rr*.9));let sh=0;for(let k=1;k<6;k++){const j=i-k*q*1.1*(pw+1)|0;if(j>=0&&hm[j]<d-k*1.15)sh=Math.max(sh,Math.min(1,(d-k*1.15-hm[j])*.45))}L*=1-sh*.5;r*=L;g*=L;b*=L;if(w>.72&&!pipe&&s>.12){r+=34*w;g+=44*w;b+=52*w}}
o[i*4]=r;o[i*4+1]=g;o[i*4+2]=b;o[i*4+3]=255}c.putImageData(I,0,0)};
const dig=(X,Y)=>{if(busy)return;const r=K.bite(S,X,Y);if(r==='line'){note='Flagged line. Go around.';nt=1.6;clock-=5;live.textContent=note;return}bites++;const m=K.moist(S,X,Y,dep(X,Y));note=r==='found'?'Got it':m>.75?'Soaked':m>.55?'Very wet':m>.36?'Damp':'Dry';nt=1;said=0;say(note);navigator.vibrate?.(8);if(!calm)for(let i=0;i<16;i++){const[x,y]=back(X,Y);spk.push({x:x*W/(pw/q),y:y*H/(ph/q),vx:(Math.random()-.5)*190,vy:-60-Math.random()*170,t:0,s:2+Math.random()*4,c:m>.5?'#5b3626':'#a9795a'})}paint();
if(r==='found'){busy=true;geyser=1.5;wait(1.9,()=>{if(++n>2)return end();S=K.make(O[n],R);busy=false;paint();live.textContent='Dig '+(n+1)+' of 3'})}};
const end=()=>{const b=best('leak',bites,true);over(bites<=21?`${bites} scoops. You barely left a mark.`:bites<=32?`${bites} scoops. Found it. Nice hole, too.`:`${bites} scoops. Good news, you also have a pool.`,`Fewer is better. Your best: ${b}.`)};let lx=-99,ly=-99;
const scr=(x,y)=>cell(x/W*(pw/q),y/H*(ph/q));
return{size,down(x,y){const[X,Y]=scr(x,y);lx=X;ly=Y;gx=X;gy=Y;dig(X,Y);cool=.14},move(x,y,h){const[X,Y]=scr(x,y);gx=X;gy=Y;if(h&&cool<=0&&Math.hypot(X-lx,Y-ly)>5){lx=X;ly=Y;dig(X,Y);cool=.14}},key(k){const st=4,m={ArrowLeft:[-st,0],ArrowRight:[st,0],ArrowUp:[0,-st],ArrowDown:[0,st]}[k];if(m){const[a,b]=back(gx,gy);[gx,gy]=cell(Math.max(3,Math.min(pw/q-4,a+m[0])),Math.max(3,Math.min(ph/q-4,b+m[1])));const w=K.moist(S,gx,gy,dep(gx,gy));said=0;say(w>.6?'very wet':w>.36?'damp':'dry')}else dig(gx,gy)},
step(d){cool-=d;nt-=d;if(!busy){clock-=d;if(clock<=0){busy=true;over('It got away. Leaks are sneaky like that.',`You found ${n} of 3. Follow the darker dirt.`)}}else geyser-=d},
draw(dt){cx.setTransform(D,0,0,D,0,0);cx.imageSmoothingQuality='high';cx.drawImage(buf,0,0,W,H);const u=W/(pw/q);
if(geyser>0&&run){const[a,b]=back(S.lx,S.ly),x=a*u,y=b*H/(ph/q);if(!calm)for(let i=0;i<9;i++)spk.push({x,y,vx:(Math.random()-.5)*150,vy:-(260+Math.random()*330),t:0,s:1.6+Math.random()*3,c:geyser>1?'#8d6a55':'rgba(255,255,255,.92)'})}
spk=spk.filter(p=>(p.t+=dt)<1.1);for(const p of spk){p.vy+=720*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;cx.globalAlpha=Math.max(0,1-p.t);cx.fillStyle=p.c;cx.beginPath();cx.arc(p.x,p.y,p.s,0,7);cx.fill()}cx.globalAlpha=1;if(!run)spk=[];
if(run){const[a,b]=back(gx,gy);cx.strokeStyle='#fff';cx.lineWidth=2.5;cx.beginPath();cx.arc(a*u,b*H/(ph/q),8*u,0,7);cx.stroke();if(nt>0){cx.font='600 22px Jost,sans-serif';cx.textAlign='center';const m=cx.measureText(note).width,x=Math.max(m/2+14,Math.min(W-m/2-14,a*u)),y=Math.max(84,b*H/(ph/q)-9*u-14);cx.fillStyle='#fff';cx.fillRect(x-m/2-12,y-27,m+24,38);cx.fillStyle='#1a1b1e';cx.fillText(note,x,y)}
h1.textContent=`Dig ${n+1} of 3`;h2.textContent=`${bites} scoop${bites===1?'':'s'} · ${Math.max(0,Math.ceil(clock))}s`}}}},
blow(){const K=BLOW;let n=0,S=K.make(K.ZONES[0]),T=0,pen=0,busy=false,mist=[],nd=0,nv=0,note='Hold for air',shake=0;
// clear one and the view moves along to the next spot
const move=()=>{old=calm?null:bg;tr=calm?1:0;mist=[];if(old){of={...f};soft=document.createElement('canvas');soft.width=W;soft.height=H;const c=soft.getContext('2d');c.drawImage(old,f.x,f.y,old.width*f.s,old.height*f.s);c.globalCompositeOperation='destination-in';const g=c.createLinearGradient(W*.72,0,W,0);g.addColorStop(0,'#000');g.addColorStop(1,'#0000');c.fillStyle=g;c.fillRect(0,0,W,H)}size()};
let bg,f,old=null,of=null,soft=null,tr=1;
const size=()=>{const k=zpic(n,H>W);if(!IM[k])need(k).then(()=>{if(cur==='blow'&&k===zpic(n,H>W))size()});bg=IM[k]||bg;if(!bg)return;const s=Math.max(W/bg.width,H/bg.height);f={s,x:(W-bg.width*s)/2,y:(H-bg.height*s)/2}};const Q=()=>GP[n>3?'box':'out'][H>W?'p':'d'],ax=v=>f.x+v*bg.width*f.s,ay=v=>f.y+v*bg.height*f.s;
return{size,step(d){if(busy||tr<1)return;T+=d;K.step(S,held);nd+=nv*d;nv+=((S.p-nd)*180-nv*16)*d;note=S.w>.03&&S.cycle===1?(S.p>K.C.RED?'Too high! Let go':'Hold for air'):S.cycle===1?'Dry. Let it rest':S.w>.08?'One more short one':'Let go';
if(S.fail){busy=true;pen+=5;shake=calm?0:.3;const w=S.fail==='burst'?"Pop. That's a spring project now.":"It's dry. You're just heating pipe.";note=w;live.textContent=w;navigator.vibrate?.([40,30,60]);wait(1.7,()=>{const z=S.ez+1;S=K.make(K.ZONES[n]);S.ez=z;nd=nv=0;busy=false})}
else if(S.done){busy=true;note='Clear';live.textContent=K.ZONES[n].n+' clear.';wait(.9,()=>{if(++n>4){const s=Math.round(T+pen),b=best('blow',s,true);return over(s<37?`${s} seconds. Bring on January.`:s<=43?`${s} seconds. Every zone's dry.`:`${s} seconds. Slow, but nothing froze.`,`Your best: ${b} seconds.`)}S=K.make(K.ZONES[n]);nd=nv=0;note='Hold for air';held=false;move();live.textContent='Next: '+K.ZONES[n].n;busy=false})}},
draw(dt){cx.setTransform(D,0,0,D,0,0);cx.save();if(shake>0){shake-=dt;cx.translate((Math.random()-.5)*10,(Math.random()-.5)*10)}if(!bg){cx.restore();return}let sh=0,e=1;if(tr<1){tr=Math.min(1,tr+dt/.9);e=tr<.5?4*tr**3:1-(-2*tr+2)**3/2;sh=(1-e)*W*.72}cx.drawImage(bg,f.x+sh,f.y,bg.width*f.s,bg.height*f.s);
// the old spot slides off with a soft edge, so there's no hard line where the two meet
if(e<1&&soft){const x0=-e*W*.72;cx.globalAlpha=Math.min(1,(1-e)/.35);cx.drawImage(soft,x0,0,W,H);if(tr<.25&&old){cx.globalAlpha=1-tr/.25;cx.drawImage(old,x0+of.x,of.y,old.width*of.s,old.height*of.s)}cx.globalAlpha=1}cx.translate(sh,0);
const g0=Q(),y=ay(g0.y),h=Math.abs(ay(g0.top)-y),lo=Math.max(0,ax(g0.pipes[0][0])),edge=lo+(W-lo)*(1-S.w);cx.fillStyle='#4fa9c9';for(const[p0,p1]of g0.pipes){const a=Math.max(edge,ax(p0)),b=Math.min(W,ax(p1));if(b>a)cx.fillRect(a,y-h,b-a,h*2)}
const x=ax(g0.head[0]),q=ay(g0.head[1]),sc=Math.max(.6,W/1100);if(run&&!busy&&S.p>8&&!calm){const wet=S.w>.12,m=Math.min(7,S.p/7)|0;for(let i=0;i<m;i++){const sp=(Math.random()-.5)*(wet?1.5:1.1),v=(3+S.p*.14)*(.6+Math.random()*.6)*60*sc*.55;mist.push({x,y:q,vx:sp*v*.8,vy:-v*(wet?.9:1.15),t:0,l:wet?.7+Math.random()*.5:1.4+Math.random()*1.3,wet:wet&&Math.random()<.75})}}
mist=mist.filter(p=>(p.t+=dt)<p.l);for(const p of mist){if(p.wet)p.vy+=520*dt*sc;else{p.vx*=1-1.8*dt;p.vy*=1-2*dt;p.vx+=22*dt}p.x+=p.vx*dt;p.y+=p.vy*dt;const u=p.t/p.l;if(p.wet){cx.fillStyle=`rgba(255,255,255,${.95-u*.6})`;cx.fillRect(p.x,p.y,1.8*sc,3.4*sc)}else{const r=(5+u*44)*sc,g=cx.createRadialGradient(p.x,p.y,0,p.x,p.y,r);g.addColorStop(0,`rgba(255,255,255,${.30*(1-u)})`);g.addColorStop(1,'rgba(255,255,255,0)');cx.fillStyle=g;cx.fillRect(p.x-r,p.y-r,r*2,r*2)}}cx.restore();
// gauge
const R=Math.min(W,H)*.15,X=W-R-18,Yy=H-R-18,A=v=>Math.PI*(.75+1.5*Math.min(1,v/80));cx.fillStyle='rgba(20,24,28,.25)';cx.beginPath();cx.arc(X+3,Yy+5,R*1.06,0,7);cx.fill();const br=cx.createLinearGradient(X-R,Yy-R,X+R,Yy+R);br.addColorStop(0,'#e6ecee');br.addColorStop(.5,'#93a2a8');br.addColorStop(1,'#56666c');cx.fillStyle=br;cx.beginPath();cx.arc(X,Yy,R*1.05,0,7);cx.fill();cx.fillStyle='#fbfaf6';cx.beginPath();cx.arc(X,Yy,R*.92,0,7);cx.fill();cx.lineWidth=R*.13;for(const[c,p,r]of[['#c9d6dc',0,24],['#2f7a3b',24,50],['#b3271a',50,80]]){cx.strokeStyle=c;cx.beginPath();cx.arc(X,Yy,R*.76,A(p),A(r));cx.stroke()}cx.fillStyle='#1a1b1e';cx.font=`600 ${R*.17}px Jost,sans-serif`;cx.textAlign='center';for(const v of[0,20,40,60,80]){cx.fillText(v,X+Math.cos(A(v))*R*.52,Yy+Math.sin(A(v))*R*.52+R*.06)}cx.font=`500 ${R*.14}px Jost,sans-serif`;cx.fillText('PSI',X,Yy+R*.62);cx.strokeStyle='#1456a0';cx.lineWidth=R*.05;cx.lineCap='round';const n0=A(calm?S.p:Math.max(0,nd));cx.beginPath();cx.moveTo(X-Math.cos(n0)*R*.18,Yy-Math.sin(n0)*R*.18);cx.lineTo(X+Math.cos(n0)*R*.72,Yy+Math.sin(n0)*R*.72);cx.stroke();cx.fillStyle='#1a1b1e';cx.beginPath();cx.arc(X,Yy,R*.09,0,7);cx.fill();
if(run){cx.font=`600 ${Math.max(22,Math.min(34,W*.034))}px Jost,sans-serif`;cx.textAlign='left';const m=cx.measureText(note).width,yy=H-34;cx.fillStyle='#fff';cx.fillRect(14,yy-32,m+28,48);cx.fillStyle=S.p>K.C.RED||S.fail?'#a3160b':'#1a1b1e';cx.fillText(note,28,yy+2);h1.textContent=`${K.ZONES[n]?.n||''} (${Math.min(5,n+1)} of 5)`;h2.textContent=Math.round(T+pen)+'s';say(note)}}}}
};
pick({'#leak':'leak','#blow':'blow'}[location.hash]||'grass');addEventListener('hashchange',()=>{const k={'#leak':'leak','#blow':'blow','#grass':'grass'}[location.hash];if(k)pick(k)});
window.__g=()=>G;
