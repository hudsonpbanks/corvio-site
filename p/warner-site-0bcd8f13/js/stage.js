// The 3D tour. Every step is a short, ordinary video clip, so the phone plays it the way it plays any video. Nothing is drawn by hand while it moves.
// Phones and tablets: only the buttons move it, and scrolling just scrolls the page. Computers: scrolling, dragging and the buttons all pick a stop.
document.querySelectorAll('[data-film]').forEach(el=>{
const K=el.dataset.film||'',calm=matchMedia('(prefers-reduced-motion:reduce)').matches,save=navigator.connection?.saveData,box=el.querySelector('.film-in'),skip=el.querySelector('.film-skip'),pic=box.querySelector('picture'),snow=el.querySelector('[data-snow]');
box.querySelector('canvas:not([data-snow])')?.remove();
const [START,END]={'':["What's under the grass?",'See a real yard'],in:['How does one go in?','See real ones'],w:['What does ice do to a pipe?','See the dates'],dr:['How do we fix a wet yard?','See a real one']}[K];
let win=false,at=0,want=0,busy=false,ver=0;
const tall=()=>innerWidth/innerHeight<.8,key=()=>(win?'w':K)+(tall()?'p':'d'),beats=()=>[...el.querySelectorAll('[data-beat]')].filter(b=>b.dataset.w===undefined||(b.dataset.w==='1')===win);
let N=beats().length,set=key();const src=f=>`film/c/${set}/${f}.mp4`;
// ---- clips are fetched whole before they're needed, the next ones first
const blob={},get=f=>{const u=src(f);return blob[u]||(blob[u]=fetch(u).then(r=>r.ok?r.blob():Promise.reject()).then(b=>URL.createObjectURL(b)).catch(e=>{delete blob[u];throw e}))};
const ahead=()=>{if(calm)return;const q=[];if(at<N)q.push('f'+at);if(at+1<N)q.push('f'+(at+1));if(at>0)q.push('b'+(at-1));if(at>=N-1&&LOOP&&!win)q.push('loop');if(save)q.length=Math.min(1,q.length);q.reduce((p,f)=>p.then(()=>get(f).catch(()=>{})),Promise.resolve())};
const LOOP=K===''||K==='in',LB=window.loopBtn?.(box);
// ---- two players take turns; the one behind gets ready while the other holds its last picture
const V=[0,1].map(()=>{const v=document.createElement('video');v.muted=true;v.playsInline=true;v.setAttribute('playsinline','');v.setAttribute('muted','');v.disableRemotePlayback=true;v.tabIndex=-1;v.setAttribute('aria-hidden','true');v.className='film-v';pic.after(v);return v});
const still=new Image;still.className='film-v film-st';still.alt='';pic.after(still);let front=-1;
const top_=i=>{V.forEach((v,j)=>v.classList.toggle('on',j===i));if(i>=0)still.classList.remove('on');front=i};
const painted=v=>new Promise(r=>{let d=0;const k=()=>{if(!d){d=1;r()}};v.requestVideoFrameCallback?v.requestVideoFrameCallback(k):v.addEventListener('timeupdate',k,{once:true});setTimeout(k,700)});
const play=async(f,{from=0,loop=false}={})=>{const me=ver,u=await get(f);if(me!==ver)return false;const j=front===0?1:0,v=V[j];v.loop=loop;v.playbackRate=1;if(v.dataset.u!==u){v.src=u;v.dataset.u=u}
if(v.readyState<1)await new Promise((r,x)=>{v.onloadedmetadata=r;v.onerror=x;setTimeout(x,6000)});if(Math.abs(v.currentTime-from)>.01)await new Promise(r=>{v.onseeked=r;setTimeout(r,600);v.currentTime=from});const p=painted(v);await v.play();await p;if(me!==ver){v.pause();return false}const old=front;top_(j);if(old>=0)V[old].pause();return v};
let about=false,cut=false;const ended=v=>new Promise(r=>{const me=ver;let z=0;const k=()=>{if(z)return;z=1;clearInterval(t);r(me!==ver?'gone':cut?'cut':about?'turn':'end')},t=setInterval(()=>{if(me!==ver||cut||about||v.ended||v.duration&&v.currentTime>=v.duration-.02)k()},30);v.onended=k});
// no clip, or the phone won't play one by itself (Low Power Mode): fade to the picture of that stop
const fade=i=>new Promise(r=>{const me=ver,n=new Image;n.onload=()=>{if(me!==ver)return r();still.src=n.src;requestAnimationFrame(()=>{still.classList.add('on');setTimeout(()=>{if(me===ver){V.forEach(v=>{v.pause();v.classList.remove('on')});front=-1}r()},320)})};n.onerror=r;n.src=i||win?`film/c/${set}/s${i}.jpg`:pic.querySelector('img').currentSrc||`film/c/${set}/s0.jpg`});
// ---- captions
const cap=i=>{beats().forEach((b,j)=>{const o=j===i-1;b.classList.toggle('on',o);b.inert=!o});el.querySelectorAll('[data-beat]').forEach(b=>{if(!beats().includes(b)){b.classList.remove('on');b.inert=true}})};
// ---- go to a stop, one clip at a time. A new wish mid-clip is picked up when it lands; going the other way turns around on the spot.
let dir=0,now=null,off=0,wheel=false;const run=async()=>{if(busy)return;busy=true;LB?.hide();const me=ver;cap(0);while(want!==at){const d=want>at?1:-1,from=off;off=0;about=cut=false;
if(calm||Math.abs(want-at)>(wheel?1:3)&&!from){at=want;await fade(at);if(me!==ver)return;continue}
dir=d;const slow=setTimeout(()=>box.classList.add('load'),500);let v=null;try{v=await play(d>0?'f'+at:'b'+(at-1),{from})}catch{}clearTimeout(slow);box.classList.remove('load');if(me!==ver)return;
if(!v){at+=d;await fade(at);if(me!==ver)return;continue}
now=v;v.playbackRate=Math.abs(want-at)>1?1.8:wheel?1.35:1;const how=await ended(v);now=null;if(me!==ver)return;if(how==='cut'){at=want;await fade(at);if(me!==ver)return;continue}at+=d;if(how==='turn')off=Math.max(0,v.duration-v.currentTime);ahead()}
busy=false;about=false;dir=0;cap(at);draw();if(at===N&&LOOP&&!calm&&!win)play('loop',{loop:true}).then(v=>v&&LB?.show(v)).catch(()=>{})};
const go=(i,w=false)=>{wheel=w;want=Math.max(0,Math.min(N,i));draw();if(now){const k=(want-(at+dir))*dir;if(w&&(k>1||k<-1))cut=true;about=k<0;if(Math.abs(want-at)>1)now.playbackRate=1.8}run()};
// ---- a tap brings the picture flush under the header, if part of it is off the screen
const snap=()=>{const r=box.getBoundingClientRect(),s=document.querySelector('.top')?.offsetHeight||64,foot=document.querySelector('.bar'),low=innerHeight-(foot&&getComputedStyle(foot).display!=='none'?foot.offsetHeight:0);const tight=r.height>low-s+40,nb=box.querySelector('.tour').getBoundingClientRect().bottom;if(tight){const dy=nb+10-low;if(Math.abs(dy)>8)scrollBy({top:dy,behavior:calm?'instant':'smooth'})}else if(r.top<s-6||r.bottom>low+6)scrollBy({top:r.top-s,behavior:calm?'instant':'smooth'})};
// ---- computers: each stop owns a stretch of scrolling. Same test as in the CSS.
const desk=matchMedia('(min-width:981px) and (hover:hover) and (pointer:fine)');let top=0,len=1,mute=0,fl=0,sr=0;
const size=()=>{const r=el.getBoundingClientRect(),s=parseFloat(getComputedStyle(box).top)||0;top=r.top+scrollY-s;len=Math.max(1,r.height-box.offsetHeight)};
// the first scroll already starts the tour, then every stop gets the same stretch
const GO=90,mid=i=>i<=0?0:i>=N?1:(GO+(i-.5)*(len-GO)/N)/len,where=()=>{const y=scrollY-top;return y<GO?0:Math.min(N,1+Math.floor((y-GO)/((len-GO)/N)))};
const jump=y=>{mute=performance.now()+120;scrollTo({top:y,behavior:'instant'})};
// flush under the header first, gently, then the jump to the stop's own place can't be seen
const sync=i=>{size();const y=i?top+mid(i)*len:Math.min(scrollY,top);cancelAnimationFrame(fl);fl=0;const past=scrollY>top+len;if(calm||!past&&scrollY>=top-1||!i&&!past){jump(y);return}const a=scrollY,z=past?top+len:top,t0=performance.now(),f=t=>{const p=Math.min(1,(t-t0)/420);jump(a+(z-a)*(1-(1-p)**3));if(p<1)fl=requestAnimationFrame(f);else{fl=0;jump(y)}};fl=requestAnimationFrame(f)};
addEventListener('scroll',()=>{if(desk.matches&&!sr)sr=requestAnimationFrame(()=>{sr=0;if(fl||performance.now()<mute)return;const w=where();if(w!==want)go(w,true)})},{passive:true});
addEventListener('wheel',()=>{if(fl){cancelAnimationFrame(fl);fl=0}},{passive:true});
// ---- buttons
const ar=d=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`,RT=ar('M9 5l7 7-7 7'),LT=ar('M15 5l-7 7 7 7');const d=document.createElement('div');d.className='tour';
d.innerHTML=`<button type="button" class="tour-go"><span>${START}</span><b>Show me${RT}</b></button><div class="tour-nav" role="group" aria-label="Tour"><div class="tour-p" aria-hidden="true"></div><button type="button" class="tour-back">${LT}Back</button><span class="tour-n"></span><button type="button" class="tour-next"><span>Next</span>${RT}</button></div><p class="sr" aria-live="polite"></p>`;box.append(d);
const q=s=>d.querySelector(s),go0=q('.tour-go'),nav=q('.tour-nav'),bar=q('.tour-p'),bk=q('.tour-back'),nx=q('.tour-next'),num=q('.tour-n'),say=q('.sr');let cnt=0;
const draw=()=>{const on=want>0,out=on||at>0;el.classList.toggle('touring',out);el.classList.toggle('deep',out);if(on!==d.classList.contains('going')){const f=d.contains(document.activeElement);d.classList.toggle('going',on);if(f)(on?nx:go0).focus({preventScroll:true})}
if(cnt!==N){cnt=N;bar.innerHTML='<i></i>'.repeat(N)}[...bar.children].forEach((x,j)=>x.classList.toggle('was',j<want));num.textContent=`${Math.max(1,want)} of ${N}`;nav.classList.toggle('tour-end',want===N);nx.firstChild.textContent=want===N?END:'Next';const sk=on&&want<N;el.style.setProperty('--sk',sk?1:0);el.style.setProperty('--skv',sk?'visible':'hidden')};
const tell=i=>{const b=beats()[i-1];say.textContent=b?[...b.querySelectorAll('h2,p')].map(n=>n.textContent).join(' '):''};
let woke=false;const wake=()=>{if(woke)return;woke=true;if(front<0)V.forEach(v=>{v.play()?.catch(()=>{});v.pause()})};
let g0=-9e9;const step=n=>{wake();if(!want&&n>0)g0=performance.now();const i=Math.max(0,Math.min(N,want+n));go(i);desk.matches?sync(i):snap();tell(i)};
go0.addEventListener('click',()=>step(1));bk.addEventListener('click',()=>step(-1));nx.addEventListener('click',()=>{if(want===N){const t=skip&&document.querySelector(skip.getAttribute('href'));t?.scrollIntoView({behavior:calm?'auto':'smooth'})}else step(1)});
d.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();step(e.key==='ArrowRight'?1:-1)}});
// ---- with a mouse: a sideways drag is one stop, and a click on the yard starts it. Never by finger.
let id=null,sx=0,sy=0,own=false,tap=false,ate=0;
box.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button||e.ctrlKey||e.target.closest('.tour,.season,.lp')||(window.visualViewport?.scale||1)>1.02){id=null;return}id=e.pointerId;sx=e.clientX;sy=e.clientY;own=false;tap=!e.target.closest('a,button')});
box.addEventListener('pointermove',e=>{if(e.pointerId!==id||own)return;const x=Math.abs(e.clientX-sx);if(x<24||x<Math.abs(e.clientY-sy)*1.2)return;own=true;ate=performance.now();step(e.clientX<sx?1:-1)});
const end=e=>{if(e.pointerId!==id)return;id=null;if(own){ate=performance.now();return}if(tap&&e.type==='pointerup'&&want===0&&Math.hypot(e.clientX-sx,e.clientY-sy)<10)step(1)};box.addEventListener('pointerup',end);box.addEventListener('pointercancel',end);
addEventListener('click',e=>{const d=performance.now()-g0;if(d>30&&d<650&&e.detail){e.preventDefault();e.stopPropagation()}},true);box.addEventListener('click',e=>{if(performance.now()-ate<350&&!e.target.closest('.tour')){e.preventDefault();e.stopPropagation()}},true);box.addEventListener('touchmove',e=>{if(own&&e.cancelable)e.preventDefault()},{passive:false});box.addEventListener('dragstart',e=>e.preventDefault());
// ---- summer or winter: same stop, other pictures
const sb=[...el.querySelectorAll('[data-season]')],season=async w=>{if(w===win)return;win=w;ver++;LB?.hide();now=null;busy=false;off=0;about=false;N=beats().length;want=Math.min(want,N);at=want;set=key();sb.forEach(b=>b.setAttribute('aria-pressed',(b.dataset.season==='winter')===win));el.classList.toggle('is-winter',win);pic.querySelectorAll('source,img').forEach(n=>{const a=n.tagName==='IMG'?'src':'srcset';n[a]=n[a].replace(/first(-w)?(-p)?\.webp/,(m,x,y)=>'first'+(win?'-w':'')+(y||'')+'.webp')});draw();cap(0);await fade(at);cap(at);ahead();if(win)flakes()};
sb.forEach(b=>b.addEventListener('click',()=>season(b.dataset.season==='winter')));if(location.hash==='#winter')addEventListener('load',()=>season(true));
// ---- falling snow, only over the wide shots
let F=[],fr=0,seen=true,sn0=0,snAt=-1;const flakes=()=>{if(calm||!snow||fr)return;const c=snow.getContext('2d'),D=Math.min(devicePixelRatio||1,1.5);let w=0,h=0,last=0;const stepf=t=>{if(!win||!seen){fr=0;c.clearRect(0,0,w,h);return}fr=requestAnimationFrame(stepf);const dt=Math.min(.05,(t-last)/1000||.016);last=t;if(w!==Math.round(snow.clientWidth*D)){w=snow.width=Math.round(snow.clientWidth*D);h=snow.height=Math.round(snow.clientHeight*D);F=Array.from({length:Math.min(140,Math.round(w/8))},()=>({x:Math.random(),y:Math.random(),z:.35+Math.random()*.65,a:Math.random()*6}))}c.clearRect(0,0,w,h);if(!(at===0||at===1||at===N)||busy){snAt=-1;return}if(snAt!==at){snAt=at;sn0=t}const gone=Math.min(1,Math.max(0,(4.9-(t-sn0)/1000)/.8));if(!gone)return;c.fillStyle='#fff';for(const f of F){f.a+=dt*1.2;f.y=(f.y+dt*(.055+.1*f.z))%1;f.x=(f.x+dt*(.012+Math.sin(f.a)*.014)*f.z+1)%1;const g=at===0?.62:.34,k=f.y<g?1:Math.max(0,1-(f.y-g)/(at===0?.22:.1));if(k<=0)continue;c.globalAlpha=gone*k*(.45+.5*f.z);c.beginPath();c.arc(f.x*w,f.y*h,(1+2.1*f.z*f.z)*D,0,7);c.fill()}c.globalAlpha=1};fr=requestAnimationFrame(stepf)};
let near=false;new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(seen&&!near){near=true;setTimeout(ahead,document.readyState==='complete'?0:900)}if(!seen)V.forEach(v=>v.loop&&v.pause());else if(front>=0&&V[front].loop&&!window.loopOff)V[front].play().catch(()=>{});if(seen&&win)flakes()},{rootMargin:'100px'}).observe(el);
let rw=innerWidth;addEventListener('resize',()=>{size();if(innerWidth===rw)return;rw=innerWidth;if(key()!==set){set=key();ver++;LB?.hide();now=null;busy=false;off=0;about=false;at=want;fade(at).then(()=>{cap(at);ahead()})}});cap(0);draw();size();addEventListener('load',()=>{size();if(desk.matches&&where())go(where(),true)});if(window.ResizeObserver)new ResizeObserver(size).observe(document.body);
el.tour={get at(){return at},get busy(){return busy},go:step}});
