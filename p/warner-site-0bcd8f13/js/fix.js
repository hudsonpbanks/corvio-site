// The repair page: tap what is wrong and the camera goes there. Each trip is a short video there, one back, and running water on a loop.
document.querySelectorAll('[data-fix]').forEach(el=>{el.querySelector('canvas')?.remove();const im=el.querySelector('.fix-s img'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,save=navigator.connection?.saveData,LOOP=['geyser','dry','stuck'];
const btns=[...el.querySelectorAll('[data-go]')],rows=[...el.querySelectorAll('.fix-l li')],pins=el.querySelector('.pins'),back=el.querySelector('[data-wide]');let cur=null,at=null,tok=0;const S=player(el.querySelector('.fix-s'),im),u=f=>`film/c/fix/${f}.mp4`,jpg=k=>`film/c/fix/${k}.jpg`;
// dots on the yard itself, placed on the picture and not the box, so they land right at any size
const P={geyser:[.953,.675],stuck:[.593,.70],soggy:[.472,.70],dry:[.80,.54]},stage=el.querySelector('.fix-s');for(const k in P){const b=document.createElement('button');b.type='button';b.tabIndex=-1;b.dataset.pin=k;pins.append(b)}
new ResizeObserver(()=>{const W=stage.clientWidth,H=stage.clientHeight,s=Math.max(W/1440,H/810);[...pins.children].forEach(b=>{const[x,y]=P[b.dataset.pin],l=(W-1440*s)*.62+x*1440*s,t=(H-810*s)*.5+y*810*s;b.style.left=l+'px';b.style.top=t+'px';b.hidden=l<20||l>W-20})}).observe(stage);
const mark=k=>{btns.forEach(b=>b.setAttribute('aria-expanded',b.dataset.go===k));rows.forEach(r=>r.classList.toggle('open',r.dataset.k===k));pins.classList.toggle('off',!!k);back.hidden=!k};
// at: where the camera is now, or is on its way to. way: how it's moving, 1 in, -1 out, 0 standing still
let way=0;const go=async k=>{if(k===cur)k=null;cur=k;mark(k);const t=++tok;if(k&&innerWidth<981)setTimeout(()=>{const r=rows.find(r=>r.dataset.k===k).getBoundingClientRect(),d=r.top-stage.offsetHeight-72;if(t===tok)scrollBy({top:d,behavior:calm?'instant':'smooth'})},300);el.classList.add('used');
if(calm){at=k;return k?S.still(jpg(k)):S.clear()}
const slow=()=>setTimeout(()=>t===tok&&el.classList.add('load'),400);let w;const v=S.v,left=way&&v&&!v.loop&&v.duration?Math.max(0,v.duration-v.currentTime):0;
if(at&&at!==k){const from=way>0?left:way<0?v.currentTime:0;way=-1;w=slow();const r=await S.play(u(at+'-b'),{from,rate:k?1.8:1.3});clearTimeout(w);el.classList.remove('load');if(r==='gone'||t!==tok)return;at=null;way=0;if(!k||!r)S.clear()}
if(!k)return;const from=at===k&&way<0?left:0;if(at===k&&way>=0)return;at=k;way=1;w=slow();if(LOOP.includes(k))S.get(u(k)).then(()=>S.get(u(k+'-r'))).catch(()=>{});const r=await S.play(u(k),{from});clearTimeout(w);el.classList.remove('load');if(r==='gone'||t!==tok)return;way=0;if(!r){await S.still(jpg(k));return}S.get(u(k+'-b')).catch(()=>{});if(LOOP.includes(k))S.play(u(k+'-r'),{loop:true})};
el.addEventListener('click',e=>{const b=e.target.closest('[data-go],[data-pin]');if(b)go(b.dataset.go||b.dataset.pin);else if(e.target.closest('[data-wide]'))go(null)});
btns.forEach(b=>b.addEventListener('pointerenter',()=>S.get(u(b.dataset.go)).catch(()=>{}),{passive:true}));
let on=true;new IntersectionObserver(e=>{on=e[0].isIntersecting;S.seen(on);if(on&&!save&&!calm)setTimeout(async()=>{for(const b of btns.slice(0,2)){if(!on)break;await S.get(u(b.dataset.go)).catch(()=>{})}},1800)}).observe(el);
const h=location.hash.slice(1);if(btns.some(b=>b.dataset.go===h))addEventListener('load',()=>go(h))});
