// Before/after: 1:1 drag that keeps the grab offset, tap to jump, a native range for keys and screen readers.
(()=>{
const f=document.querySelector('.ba-frame');if(!f)return;
const r=f.querySelector('input'),still=matchMedia('(prefers-reduced-motion:reduce)');
let x=50,raf=0,drag=null,touched=false;
const set=v=>{x=Math.max(0,Math.min(100,v));f.style.setProperty('--x',x);r.value=x;
const n=Math.round(x);r.setAttribute('aria-valuetext',n>=100?'Original only':n<=0?'Concept only':`${n}% original, ${100-n}% concept`)};
const stop=()=>{cancelAnimationFrame(raf);raf=0;touched=true};
const go=(to,ms=380)=>{cancelAnimationFrame(raf);if(still.matches)return set(to);
const from=x,t0=performance.now(),step=t=>{const p=Math.max(0,Math.min(1,(t-t0)/ms));set(from+(to-from)*(1-(1-p)**4));raf=p<1?requestAnimationFrame(step):0};raf=requestAnimationFrame(step)};
const at=e=>{const b=f.getBoundingClientRect();return(e.clientX-b.left)/b.width*100};
f.addEventListener('pointerdown',e=>{
if(drag||e.button)return;stop();
const p=at(e),near=Math.abs(p-x)/100*f.clientWidth<32;
if(e.pointerType==='mouse'&&!near)set(p);
drag={id:e.pointerId,off:p-x,x0:e.clientX,moved:false,tap:e.pointerType!=='mouse'&&!near};
f.setPointerCapture(e.pointerId);f.classList.add('held')});
f.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;
if(!drag.moved&&Math.abs(e.clientX-drag.x0)<4)return;drag.moved=true;set(at(e)-drag.off)});
const end=e=>{if(!drag||e.pointerId!==drag.id)return;const d=drag;drag=null;f.classList.remove('held');
if(e.type==='pointerup'&&d.tap&&!d.moved)go(at(e))};
f.addEventListener('pointerup',end);f.addEventListener('pointercancel',end);
r.addEventListener('input',()=>{const v=+r.value;stop();set(v)});
document.querySelectorAll('.ba [data-to]').forEach(b=>b.addEventListener('click',()=>{stop();go(+b.dataset.to,480)}));
// One gentle nudge the first time it's in view.
if(!still.matches)new IntersectionObserver(([e],o)=>{if(!e.isIntersecting)return;o.disconnect();
setTimeout(()=>{if(touched)return;const t0=performance.now(),q=p=>p<.5?2*p*p:1-2*(1-p)**2,
step=t=>{const p=Math.max(0,Math.min(1,(t-t0)/1400));set(50-10*q(p<.5?p*2:2-p*2));raf=p<1?requestAnimationFrame(step):0};raf=requestAnimationFrame(step)},350)},{threshold:.6}).observe(f);
})();

// The Brower homepage: load all of it on the first touch, and let go of it once it's off screen.
(()=>{
const s=document.querySelector('.shop');if(!s)return;
const all=()=>s.querySelectorAll('img').forEach(i=>i.loading='eager');
['pointerenter','focus','scroll'].forEach(n=>s.addEventListener(n,all,{once:true,passive:true}));
s.addEventListener('click',()=>s.focus({preventScroll:true}));
new IntersectionObserver(([e])=>{if(!e.isIntersecting&&document.activeElement===s)s.blur()}).observe(s);
})();
