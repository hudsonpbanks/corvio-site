// The dig: pictures of the yard drawn as you scroll. The page scrolls the normal way the whole time.
document.querySelectorAll('[data-film]').forEach(el=>{const K=el.dataset.film||'',cv=el.querySelector('canvas'),cx=cv.getContext('2d',{alpha:false}),hero=el.querySelector('[data-hero]'),beats=[...el.querySelectorAll('[data-beat]')].map(b=>[b,...b.dataset.beat.split(' ').map(Number)]);
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,save=navigator.connection?.saveData;
let win=false,man=null,vid=null,pos=null,drv=null,held=false,set=null,B=[],R=[],bm=new Map,busy=new Set,cur='',p=0,want=0,raf=0,W=0,H=0,near=false,moved=scrollY>40,waiting=[],on=true,loopT=0,lt=0,lx=0,slow=0,lh=-1,ls=null,bad=0,run=false;const skip=el.querySelector('.film-skip');
const big=innerWidth*Math.min(devicePixelRatio||1,2)>=1700&&innerWidth>1000&&(navigator.hardwareConcurrency||4)>=8&&!save&&!/2g|3g/.test(navigator.connection?.effectiveType||'');
// 0: everything. 1: no blending between pictures. 2: the light set. It starts low on weak machines and drops the moment scrolling can't keep up.
let tier=(()=>{try{const k=+sessionStorage.tier;if(k)return k}catch{}const m=navigator.deviceMemory||8,c=navigator.hardwareConcurrency||8;return save||m<=2||c<=2||/2g|3g/.test(navigator.connection?.effectiveType||'')?2:m<=4&&c<=4?1:0})();
const drop=()=>{bad=0;if(tier>1)return;tier=++tier;try{sessionStorage.tier=tier}catch{}if(tier===2)size()};
const store={},old={},reelsets={};// the canvas is never bigger than the pictures in it
const fit=()=>{const d=Math.min(devicePixelRatio||1,tier>1?1.6:2),r=cv.parentNode.getBoundingClientRect();W=cv.width=Math.min(set&&set.w||1440,Math.round(r.width*d));H=cv.height=Math.round(W*r.height/r.width);cx.imageSmoothingQuality=tier?'low':'high';cur='';};const size=()=>{fit();
if(man){const k=innerWidth/innerHeight<.8?'p':'d',key=(win?'w':K)+k;
// video frames when the browser can, single pictures when it can't
if(vid&&!calm&&!save){const q=big&&vid[key+'2']?key+'2':key;if(vid[q]&&pos[key]){if(set?.id!==q){set?.reel?.drop();set?.ring?.drop();const[c,w,h]=vid[q];set=reelsets[q]||(reelsets[q]={id:q,dir:'v'+q,n:man[key].n,w,warp:man[key].warp,T:pos[key].map(v=>[v]),reel:reel(q,vid[q]),ring:vid[q+'-r']&&reel(q+'-r',vid[q+'-r'])});set.reel.onload=kick;if(set.ring)set.ring.onload=kick;cur='';fit();near&&set.reel.fetchNear(Math.round(idx(p*(set.n-1))),moved)}return kick()}}
let s=man[key]||man[K+'d'];if(tier>1&&man[key+'s'])s=man[key+'s'];else if(big&&!tier&&man[key+'2'])s=man[key+'2'];s=old[s.dir.replace(/2$/,'')]||(old[s.dir.replace(/2$/,'')]={...s,dir:(win?'w':K)+k,w:k==='p'?780:1200,b:null,T:null});if(!s)return kick();if(!set||s.dir!==set.dir){set=s;s.T||=[...Array(s.n)].map((_,i)=>[i,s.dir+'/'+name(i),0]).concat((s.b||[]).map((v,i)=>[v,s.bd+'/'+String(i).padStart(4,'0'),1])).sort((a,b)=>a[0]-b[0]);bm.forEach(b=>b.close?.());bm.clear();const m=store[s.dir]||(store[s.dir]={B:[],R:[]});B=m.B;R=m.R;fit();load()}}kick()};
// files come in coarse first (every 8th), then the gaps. Only pictures near you are kept unpacked.
// Where the camera moves there are extra pictures in between, so every step is small. idx turns the scroll place into a place in that longer list.
const idx=v=>{const T=set.T;let a=0,b=T.length-1;while(b-a>1){const m=a+b>>1;T[m][0]<=v?a=m:b=m}return a+Math.min(1,Math.max(0,(v-T[a][0])/((T[b][0]-T[a][0])||1)))};
const url=k=>`film/old/${k}.webp`,name=i=>String(i).padStart(3,'0');
const load=()=>{if(!near||!set||set.reel)return;const S=set,T=S.T,n=S.n,home=[];T.forEach((t,i)=>t[2]||(home[t[0]]=i));const o=[0,n-1];for(const s of calm||save?[Math.ceil(n/9)]:[8,4,2,1])for(let i=0;i<n;i+=s)if(!o.includes(i))o.push(i);
const q=o.map(i=>home[i]).filter(i=>!B[i]).map(i=>[T[i][1],B,i,0]);if(!calm&&!save)for(let i=0;i<(S.loop||0);i++)if(!R[i])q.push([S.dir+'/r'+String(i).padStart(2,'0'),R,i,0]);if(!calm&&!save)T.forEach((t,i)=>t[2]&&!B[i]&&q.push([t[1],B,i,1]));
// Extra pictures come in halves: the middle of a gap first, then the quarters. On a slow signal you get fewer of them, evenly spaced, instead of a clump and then nothing.
if(!S.lv){S.lv=new Uint8Array(T.length);const cut=(a,b,l)=>{if(b-a<2)return;const m=a+b>>1;S.lv[m]=l;cut(a,m,l+1);cut(m,b,l+1)};for(let i=1;i<n;i++)cut(home[i-1],home[i],1)}
let done=0,kb=0,t0=0;const next=()=>{if(S!==set||!q.length)return;if(!moved&&done>n/3){waiting.push(next);return}let b=0;if(done>n*.15||moved&&done>10){const at=idx(want*(n-1)),dir=want>=p?1:-1,go=Math.abs(want-p)>.002;let bd=1e9;for(let k=0;k<q.length;k++){if(q[k][1]!==B)continue;const e=(q[k][2]-at)*dir,d=(e<0?-e*(go?4:1.5):e)+S.lv[q[k][2]]*(go?16:7);if(d<bd){bd=d;b=k}}
// in-betweens far from you wait until you get near them
if(q[b][3]&&bd>130){waiting.push(next);return}}done++;t0||=performance.now();const[k,A,i]=q.splice(b,1)[0];fetch(url(k)).then(r=>r.ok?r.blob():Promise.reject()).then(x=>{if(S!==set)return;A[i]=x;kb+=x.size/1024;
// slow signal: the light pictures, picked early, before most of the big ones are paid for
if(done>=12&&done<40&&!tier&&kb/((performance.now()-t0)/1000)<900&&man){tier=2;size()}kick()}).catch(()=>{}).finally(next)};for(let k=0;k<10;k++)next()};
const need=(key,blob)=>{if(bm.has(key)||busy.has(key)||!blob)return;busy.add(key);const S=set;createImageBitmap(blob).then(b=>{busy.delete(key);if(S!==set)return b.close();bm.set(key,b);kick()}).catch(()=>busy.delete(key))};
const have=i=>{for(let d=0;d<set.T.length;d++){if(B[i-d])return i-d;if(B[i+d])return i+d}return-1};
let seenF=-1e9;const show=(key,m)=>{if(key===cur)return;cur=key;const s=Math.max(W/m.width,H/m.height),w=m.width*s,h=m.height*s;cx.drawImage(m,(W-w)*.5,(H-h)*.5,w,h);cv.hidden=false};
// the tour buttons play the film straight through, one new picture per screen refresh, while the page itself stays put
const inv=x=>{const T=set.T,i=Math.max(0,Math.min(T.length-2,Math.floor(x)));return(T[i][0]+(T[i+1][0]-T[i][0])*Math.min(1,x-i))/(set.n-1)};
const drive=t=>{const D=drv,R=set.reel;let dt=D.t?(t-D.t)/1000:1/60;D.t=t;if(dt>.1)dt=1/60;if(Math.abs(dt-1/60)<.005)dt=1/60;const left=D.b-D.x,s=Math.sign(left)||1,r=Math.abs(left);
// not here yet: hold still instead of jumping
const nx=Math.round(D.x+s*Math.min(r,1));if(r>.5&&!R.at(nx,s)&&(D.wait=(D.wait||0)+dt)<6){R.fetchNear(nx,true);return}D.wait=0;
D.v=Math.min(D.v+D.m/.3*dt,D.m,Math.sqrt(2*D.m/.3*r)+4);D.x+=s*Math.min(r,D.v*dt);if(Math.abs(D.b-D.x)<.02)D.x=D.b;p=want=D.k!==undefined&&D.x===D.b?D.k:inv(D.x);if(D.x===D.b){const cb=D.cb;drv=null;held=true;cb&&setTimeout(cb)}};
el.film={get ok(){return!!set?.reel},get busy(){return!!drv},at:()=>p,go(k,cb){moved=true;const x=drv?drv.x:idx(p*(set.n-1)),b=idx(k*(set.n-1)),q=Math.abs(b-x);drv={x,b,k,cb,v:drv?drv.v:0,t:0,m:set.T.length>400?60:30};held=true;kick()},
halt(){drv=null;held=true;want=p;return p},free(){drv=null;held=false;kick()},set(k){drv=null;held=true;moved=true;want=Math.min(1,Math.max(0,k));kick()}};
const paint=key=>{const m=bm.get(key);if(!m||key===cur)return;cur=key;const s=Math.max(W/m.width,H/m.height),w=m.width*s,h=m.height*s;cx.drawImage(m,(W-w)*(set.x??.5),(H-h)*(set.y??.5),w,h);cv.hidden=false};
// between two pictures while you scroll, one sharp picture when you stop
const mix=(lo,A,Z,q)=>{const k='m'+lo+'.'+Math.round(q*50);if(k===cur)return;cur=k;const s=Math.max(W/A.width,H/A.height),w=A.width*s,h=A.height*s,x=(W-w)*(set.x??.5),y=(H-h)*(set.y??.5);cx.drawImage(A,x,y,w,h);cx.globalAlpha=q;cx.drawImage(Z,x,y,w,h);cx.globalAlpha=1;cv.hidden=false};
const read=()=>{if(drv||held)return;const r=el.getBoundingClientRect();const u=Math.min(1,Math.max(0,-r.top/(r.height-innerHeight))),w=set?.warp;if(!w){want=u;return}
// fast camera moves get more scrolling, still parts get less, so the picture moves at an even pace
let a=0,b=w.length-1;while(b-a>1){const m=a+b>>1;w[m]<=u?a=m:b=m}want=(a+(u-w[a])/((w[b]-w[a])||1))/(w.length-1)};
// where on the page a place in the film is, for the slider
el._u=k=>{const w=set?.warp;if(!w)return k;const x=Math.min(.9999,k)*(w.length-1),i=Math.floor(x);return w[i]+(w[i+1]-w[i])*(x-i)};
const tick=t=>{raf=0;read();if(run&&moved&&t-lt<400){if(t-lt>30)bad+=t-lt>60?2:1;else bad=Math.max(0,bad-.12);if(bad>7)drop()}const dt=Math.min(50,t-lt||16.7);lt=t;p=calm?want:p+(want-p)*(1-Math.exp(-dt/72));if(Math.abs(want-p)<.0005)p=want;if(drv)drive(t);const h=1-Math.min(1,Math.max(0,(p-.05)/.06));if(h!==lh){lh=h;hero.style.opacity=h;hero.style.visibility=h?'visible':'hidden';if(!calm)hero.style.transform=`translateY(${(h-1)*40}px)`;el.classList.toggle('deep',h<.4)}const sk=h<.4&&p<.9;if(sk!==ls){ls=sk;skip&&(skip.style.opacity=sk?1:0,skip.style.visibility=sk?'visible':'hidden')}for(const[b,a,z]of beats){const o=p>=a&&p<z&&(b.dataset.w===undefined||(b.dataset.w==='1')===win);if(o!==b.classList.contains('on')){b.classList.toggle('on',o);b.inert=!o}}let again=p!==want||!!drv;
if(set?.reel){const R=set.reel,x=idx(p*(set.n-1)),i=Math.round(x),dir=x>=lx-.01?1:-1;const G=set.ring;if(x!==lx)lx=x;
if(G&&p>.93){G.fetchNear(0,true);if(p>.96)G.at(0,1,true)}
if(G&&p>.985&&on&&!drv){if(!loopT)loopT=t;const f=Math.floor((t-loopT)/1320*G.n)%G.n,m=G.at(f,1,true);if(m)show('r'+f,m);again=true}
else{loopT=0;let m=R.at(i,dir),k=i;if(!m){const q=R.near(i);if(q){k=q[0];m=q[1]}if(R.has(i))again=true}if(m&&(k===i||Math.abs(k-i)<Math.abs(seenF-i)||cur===''))show('v'+k,m),seenF=k}
R.fetchNear(i,moved)}else
if(set&&set.T){const T=set.T,n=T.length,x=idx(p*(set.n-1)),i=Math.round(x),dir=want>=p?1:-1,go=Math.max(1,Math.min(8,Math.round(Math.abs(x-lx))));const full=set.loop&&p>.985&&!calm&&R.length===set.loop&&R.every(Boolean);
if(full&&on){if(!loopT)loopT=t;const hz=set.loop/1.32,st=tier&&set.loop>16?2:1,f=Math.floor((t-loopT)/1000*hz/st)*st%set.loop;for(let k=0;k<8;k++){const j=(f+k*st)%set.loop;need('r'+j,R[j])}for(const k of bm.keys())if(k[0]==='r'&&(+k.slice(1)-f+set.loop)%set.loop>8*st+1&&(f-+k.slice(1)+set.loop)%set.loop>2){bm.get(k).close?.();bm.delete(k)}paint('r'+f);again=true;lx=x}else{loopT=0;const a=have(i);if(a>=0){need('f'+a,B[a]);const lo=Math.floor(x),fr=x-lo,sp=Math.abs(x-lx),mv=Math.min(1,sp/.12);lx=x;const r=Math.round(fr),q=r+(fr-r)*mv,A=bm.get('f'+lo),Z=bm.get('f'+(lo+1)),near1=T[lo+1]&&(set.b?T[lo+1][0]-T[lo][0]<.999||set.far?.[Math.floor(T[lo][0])]!=='1':set.far?.[lo]!=='1');
if(!calm&&!tier&&slow<6&&near1&&A&&Z&&q>.03&&q<.97){slow=dt>30?slow+1:Math.max(0,slow-.2);mix(lo,A,Z,q);if(mv>0)again=true}
else{let g=null,gd=1e9;for(const k of bm.keys())if(k[0]==='f'){const d=Math.abs(+k.slice(1)-x);if(d<gd){gd=d;g=k}}if(gd>2&&run&&B[i])bad+=.35;/* the pictures can't be unpacked fast enough: go lighter */if(g&&(gd<14||bm.has('f'+a)))paint(g)}
for(let k=1;k<(tier?6:9);k++){const j=i+k*dir*go;if(B[j])need('f'+j,B[j])}if(B[i-dir])need('f'+(i-dir),B[i-dir])}
if(bm.size>36){const ks=[...bm.keys()].filter(k=>k[0]==='r'?p<.9:Math.abs(+k.slice(1)-i)>3).sort((a,b)=>(b[0]==='r'?1e4:Math.abs(+b.slice(1)-i))-(a[0]==='r'?1e4:Math.abs(+a.slice(1)-i)));while(bm.size>26&&ks.length){const k=ks.shift();bm.get(k).close?.();bm.delete(k)}}}}
run=again&&on;if(run)kick()};
const kick=()=>{if(!raf)raf=requestAnimationFrame(tick)};
addEventListener('scroll',()=>{moved=true;if(on&&waiting.length)waiting.splice(0).forEach(f=>f());kick()},{passive:true});let rw=0;addEventListener('resize',()=>{if(innerWidth!==rw){rw=innerWidth;size()}});
new IntersectionObserver(e=>{on=e[0].isIntersecting;if(on&&!near){near=true;Promise.all([fetch('film/film.json').then(r=>r.json()),window.reels?reels():null,fetch('film/v/pos.json').then(r=>r.json()).catch(()=>null)]).then(([j,v,q])=>{man=j;if(v&&q){vid=v;pos=q}size()}).catch(()=>{})}else if(on)kick()},{rootMargin:'200px'}).observe(el);rw=innerWidth;size();
// summer or winter. Same camera, second set of pictures, only fetched if you ask for it.
const sb=[...el.querySelectorAll('[data-season]')],still=el.querySelector('picture'),snow=el.querySelector('[data-snow]');
const season=w=>{if(w===win)return;win=w;moved=true;waiting.splice(0);sb.forEach(b=>b.setAttribute('aria-pressed',(b.dataset.season==='winter')===win));el.classList.toggle('is-winter',win);still.querySelectorAll('source,img').forEach(n=>{const a=n.tagName==='IMG'?'src':'srcset';n[a]=n[a].replace(/first(-w)?(-p)?\.webp/,(m,x,y)=>'first'+(win?'-w':'')+(y||'')+'.webp')});if(p<.05)cv.hidden=true;size();if(win)flakes()};
sb.forEach(b=>b.addEventListener('click',()=>season(b.dataset.season==='winter')));if(location.hash==='#winter')addEventListener('load',()=>season(true));
// falling snow, only over the wide shots
let F=[],fr=0;const flakes=()=>{if(calm||!snow||fr)return;const c=snow.getContext('2d'),d=Math.min(devicePixelRatio||1,1.5);let w=0,h=0,last=0,wind=0,ly=scrollY;const step=t=>{if(!win||!on){fr=0;c.clearRect(0,0,w,h);return}fr=requestAnimationFrame(step);const dt=Math.min(.05,(t-last)/1000||.016);last=t;const r=snow.getBoundingClientRect();if(w!==Math.round(r.width*d)||h!==Math.round(r.height*d)){w=snow.width=Math.round(r.width*d);h=snow.height=Math.round(r.height*d);F=Array.from({length:Math.min(260,Math.round(r.width/5))},()=>({x:Math.random(),y:Math.random(),z:.35+Math.random()*.65,a:Math.random()*6}))}
const v=scrollY-ly;ly=scrollY;wind+=(-v*.0009-wind)*.08;const show=Math.max(0,p<.24?1-Math.max(0,(p-.17)/.07):(p-.9)/.06);c.clearRect(0,0,w,h);if(show<=0)return;c.fillStyle='#fff';for(const f of F){f.a+=dt*1.2;f.y+=dt*(.055+.10*f.z)-v*.00035*f.z;f.x+=dt*(.012+Math.sin(f.a)*.014)*f.z;f.y=(f.y%1+1)%1;f.x=(f.x%1+1)%1;const k=f.y<.62?1:Math.max(0,1-(f.y-.62)/.22);if(k<=0)continue;c.globalAlpha=Math.min(1,show)*k*(.45+.5*f.z);c.beginPath();c.arc(f.x*w,f.y*h,(1+2.1*f.z*f.z)*d,0,7);c.fill()}c.globalAlpha=1};fr=requestAnimationFrame(step)};
new IntersectionObserver(e=>{if(e[0].isIntersecting&&win)setTimeout(flakes,30)}).observe(el)});