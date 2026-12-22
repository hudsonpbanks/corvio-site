(()=>{
const d=document,h=d.querySelector('.hd'),hero=d.querySelector('[data-hero]');
if(h&&hero){let io;const watch=()=>{const n=h.offsetHeight;io?.disconnect();io=new IntersectionObserver(([e])=>h.classList.toggle('solid',!e.isIntersecting),{rootMargin:`-${n}px 0px 0px 0px`});io.observe(hero)};new ResizeObserver(watch).observe(h)}
const dd=[...d.querySelectorAll('.nav .dd')],shut=x=>dd.forEach(o=>{if(o!==x)o.open=false});
dd.forEach(o=>{o.addEventListener('toggle',()=>{if(o.open)shut(o)});o.addEventListener('focusout',e=>{if(e.relatedTarget&&!o.contains(e.relatedTarget))o.open=false});
o.addEventListener('keydown',e=>{if(e.key==='Escape'&&o.open){e.stopPropagation();o.open=false;o.firstElementChild.focus()}})});
d.addEventListener('click',e=>{const o=e.target.closest('.nav .dd');shut(e.target.closest('.menu a')?null:o)});
const m=d.querySelector('.mb');
if(m){const close=focus=>{m.open=false;if(focus)m.querySelector('summary').focus()};
addEventListener('keydown',e=>{if(e.key==='Escape'&&m.open)close(true)});
m.addEventListener('focusout',e=>{if(e.relatedTarget&&!m.contains(e.relatedTarget))close()});
d.addEventListener('click',e=>{if(m.open&&(!m.contains(e.target)||e.target.closest('.mb a')))close()})}
})();
