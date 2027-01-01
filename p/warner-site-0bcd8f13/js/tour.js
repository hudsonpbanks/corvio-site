// The tour buttons on each 3D film. One button starts it, then Back and Next. Swiping and scrolling do the same thing. All of them only move the page.
if(!window.CSS?.supports?.('height','1svh'))document.documentElement.style.setProperty('--sv',innerHeight+'px');
document.querySelectorAll('[data-film]').forEach(el=>{
const K=el.dataset.film||'',calm=matchMedia('(prefers-reduced-motion:reduce)').matches,box=el.querySelector('.film-in'),skip=el.querySelector('.film-skip');
const [START,END]={'':["What's under the grass?",'See a real yard'],in:['How does one go in?','What happens next'],w:['What does ice do to a pipe?','See the dates'],dr:['How do we fix a wet yard?','See a real one']}[K];
const ar=d=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`,RT=ar('M9 5l7 7-7 7'),LT=ar('M15 5l-7 7 7 7');
const d=document.createElement('div');d.className='tour';
d.innerHTML=`<button type="button" class="tour-go"><span>${START}</span><b>Show me${RT}</b></button><div class="tour-nav" role="group" aria-label="Tour"><div class="tour-p" aria-hidden="true"></div><button type="button" class="tour-back">${LT}Back</button><span class="tour-n"></span><button type="button" class="tour-next"><span>Next</span>${RT}</button></div><p class="sr" aria-live="polite"></p>`;
box.append(d);
const q=s=>d.querySelector(s),go0=q('.tour-go'),nav=q('.tour-nav'),bar=q('.tour-p'),bk=q('.tour-back'),nx=q('.tour-next'),num=q('.tour-n'),say=q('.sr');
let stick=64,top=0,len=1,raf=0,gl=0,aim=null,shown=-2,cnt=0,lift=-1,ate=0;
const size=()=>{stick=parseFloat(getComputedStyle(box).top)||0;const r=el.getBoundingClientRect();top=r.top+scrollY;len=Math.max(1,r.height-innerHeight)};
const u=()=>Math.min(1,Math.max(0,(scrollY-top)/len)),to=k=>scrollTo({top:top+Math.min(1,Math.max(0,k))*len,behavior:'instant'});
const beats=()=>[...el.querySelectorAll('[data-beat]')].filter(b=>b.dataset.w===undefined||(b.dataset.w==='1')===el.classList.contains('is-winter'));
// stop 0 is the start. The last stop is the very end, where the sprinklers run.
const stops=()=>{const F=k=>el._u?el._u(k):k,b=beats();return[0,...b.map((x,i)=>i===b.length-1?.997:F(+x.dataset.beat.split(' ')[0]+.045))]};
const near=(s,c)=>{let i=0;s.forEach((k,j)=>{if(c>=k-.012)i=j});return i};
// the caption on screen decides the number. Between captions, the place on the page does.
const here=s=>{const b=beats().findIndex(x=>x.classList.contains('on'));return b<0?near(s,u()):b+1};
const draw=()=>{raf=0;const c=u(),s=stops(),n=s.length-1,i=aim??here(s);
const lf=Math.max(0,Math.round(top-stick-Math.max(0,scrollY)));if(lf!==lift){lift=lf;box.style.setProperty('--lift',lf+'px')}
const on=c>.012||aim>0;if(on!==d.classList.contains('going')){const f=d.contains(document.activeElement)&&document.activeElement!==document.body;d.classList.toggle('going',on);el.classList.toggle('touring',on);if(f)(on?nx:go0).focus({preventScroll:true})}
if(cnt!==n){cnt=n;bar.innerHTML='<i></i>'.repeat(n);shown=-2}
if(i!==shown){shown=i;[...bar.children].forEach((x,j)=>x.classList.toggle('was',j<i));num.textContent=`${Math.max(1,i)} of ${n}`;nav.classList.toggle('tour-end',i===n);nx.firstChild.textContent=i===n?END:'Next'}};
const kick=()=>{if(!raf)raf=requestAnimationFrame(draw)};
const stop=()=>{cancelAnimationFrame(gl);gl=0;if(aim!==null){aim=null;kick()}};
const glide=k=>{cancelAnimationFrame(gl);const a=u(),t0=performance.now(),ms=Math.min(3200,Math.max(500,Math.abs(k-a)*len/.55));if(calm){to(k);aim=null;return kick()}
let want=scrollY;const f=t=>{
// a key, the iPhone status bar or anything else moved the page: let go
if(Math.abs(scrollY-want)>12){gl=0;aim=null;return kick()}
const p=Math.min(1,Math.max(0,(t-t0)/ms)),e=p<.5?2*p*p:1-(-2*p+2)**2/2;want=top+Math.min(1,Math.max(0,a+(k-a)*e))*len;to(a+(k-a)*e);if(p<1)gl=requestAnimationFrame(f);else{gl=0;aim=null;kick()}};gl=requestAnimationFrame(f)};
const move=n=>{size();const s=stops(),c=aim??here(s),i=Math.min(s.length-1,Math.max(0,c+n));aim=i;kick();glide(s[i]);const h=beats()[i-1]?.querySelector('h2,h3');say.textContent=h?h.textContent+'. '+(beats()[i-1].querySelector('p')?.textContent||''):''};
go0.addEventListener('click',()=>move(1));bk.addEventListener('click',()=>move(-1));
nx.addEventListener('click',()=>{if(shown===cnt){stop();const t=skip&&document.querySelector(skip.getAttribute('href'));t?.scrollIntoView({behavior:calm?'auto':'smooth'})}else move(1)});
// a sideways swipe follows the finger, then settles on the next stop. Left goes on, right goes back.
let id=null,tap=true,sx=0,sy=0,lx=0,from=0,own=false;
box.addEventListener('pointerdown',e=>{if(!e.isPrimary){id=null;own=false;return}if(e.button||e.ctrlKey||e.target.closest('.tour,.season')||(window.visualViewport?.scale||1)>1.02||(e.pointerType!=='mouse'&&e.clientX<20))return;tap=!e.target.closest('a,button');const s=stops();from=aim??here(s);id=e.pointerId;sx=lx=e.clientX;sy=e.clientY;own=false;size()});
box.addEventListener('pointermove',e=>{if(e.pointerId!==id)return;if(e.pointerType==='mouse'&&!e.buttons)return end(e);if(!own){const x=Math.abs(e.clientX-sx);if(x<8||x<Math.abs(e.clientY-sy))return;own=true;stop();lx=e.clientX;box.setPointerCapture(id);box.classList.add('drag')}
const dx=e.clientX-lx;lx=e.clientX;if(u()<=0&&dx>0)return;scrollBy({top:-dx*len/(box.clientWidth*4),behavior:'instant'})});
const end=e=>{if(e.pointerId!==id)return;id=null;box.classList.remove('drag');
// a plain tap on the yard starts it too
if(!own){if(tap&&e.type==='pointerup'&&!aim&&u()<=.012&&Math.hypot(e.clientX-sx,e.clientY-sy)<10)move(1);return}own=false;ate=performance.now();const dx=e.clientX-sx;aim=from;move(Math.abs(dx)<30?0:dx<0?1:-1)};
box.addEventListener('pointerup',end);box.addEventListener('pointercancel',end);// a swipe that began on a link isn't a tap on the link
box.addEventListener('click',e=>{if(performance.now()-ate<350&&!e.target.closest('.tour')){e.preventDefault();e.stopPropagation()}},true);
// iPhone: once a swipe is ours, keep the page from also scrolling under it
box.addEventListener('touchmove',e=>{if(own&&e.cancelable)e.preventDefault()},{passive:false});
box.addEventListener('dragstart',e=>e.preventDefault());
addEventListener('wheel',stop,{passive:true});addEventListener('touchmove',()=>{if(!own)stop()},{passive:true});
addEventListener('keydown',e=>{if(/^(ArrowUp|ArrowDown|PageUp|PageDown|Home|End| )$/.test(e.key)&&!e.target.closest?.('button'))stop();if(!e.target.closest?.('.tour'))return;if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();move(e.key==='ArrowRight'?1:-1)}});
addEventListener('scroll',kick,{passive:true});addEventListener('resize',()=>{size();kick()});addEventListener('load',()=>{size();kick()});if(window.ResizeObserver)new ResizeObserver(()=>{size();kick()}).observe(document.body);const mo=new MutationObserver(kick);[el,...el.querySelectorAll('[data-beat]')].forEach(x=>mo.observe(x,{attributes:true,attributeFilter:['class']}));size();draw()});
