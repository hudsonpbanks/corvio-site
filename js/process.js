(()=>{
const d=document,still=matchMedia('(prefers-reduced-motion:reduce)'),N='http://www.w3.org/2000/svg';
/* pen marks measured from the live text, redrawn when it rewraps */
d.querySelectorAll('[data-pen]').forEach((box,i)=>{
 const svg=d.createElementNS(N,'svg');svg.setAttribute('aria-hidden','true');svg.setAttribute('class','pen');box.append(svg);
 const f=x=>x.toFixed(1);
 const shape=(t,x,y,w,h)=>{
  if(t=='highlight')return`M${f(x-h*.05)} ${f(y+h*.56)}L${f(x+w+h*.04)} ${f(y+h*.52)}`;
  if(t=='underline')return`M${f(x)} ${f(y+h*.86)}Q${f(x+w*.45)} ${f(y+h*.8)} ${f(x+w)} ${f(y+h*.84)}`;
  if(t=='strike')return`M${f(x-6)} ${f(y+h*.58)}Q${f(x+w/2)} ${f(y+h*.49)} ${f(x+w+8)} ${f(y+h*.55)}`;
  const c=x+w/2,m=y+h*.52,a=w/2,b=h*.42;
  return`M${f(c+a*.35)} ${f(m-b*1.02)}C${f(c-a*.6)} ${f(m-b*1.2)} ${f(c-a*1.12)} ${f(m-b*.6)} ${f(c-a)} ${f(m+b*.08)}C${f(c-a*.9)} ${f(m+b*1.1)} ${f(c+a*.7)} ${f(m+b*1.25)} ${f(c+a)} ${f(m+b*.2)}C${f(c+a*1.12)} ${f(m-b*.75)} ${f(c+a*.2)} ${f(m-b*1.12)} ${f(c-a*.35)} ${f(m-b*.9)}`;
 };
 const paint=go=>{
  svg.replaceChildren();const o=box.getBoundingClientRect();let t=200;
  box.querySelectorAll('[data-mark]').forEach(el=>{
   const k=el.dataset.mark,z=parseFloat(getComputedStyle(el).fontSize);
   svg.style.setProperty('--w',Math.max(3,z*.05));if(k=='strike')svg.classList.add('over');
   [...el.getClientRects()].forEach(r=>{
    const h=z*1.2,y=r.top+(r.height-h)/2-o.top,p=d.createElementNS(N,'path');
    p.setAttribute('class',k);p.setAttribute('d',shape(k,r.left-o.left,y,r.width,h));
    if(k=='highlight')p.style.strokeWidth=z*.92;
    svg.append(p);if(!go||!p.animate)return;
    const L=p.getTotalLength(),ms=Math.min(560,Math.max(280,L*.7));p.style.strokeDasharray=`${L} ${L+60}`;
    p.animate([{strokeDashoffset:L+30},{strokeDashoffset:0}],{duration:ms,delay:t,easing:'cubic-bezier(.45,.05,.3,1)',fill:'backwards'});t+=ms+120;
   });
  });
 };
 (d.fonts?.ready||Promise.resolve()).then(()=>{
  box.classList.add('drawn');let w=box.offsetWidth;
  /* only the headline is drawn in; the later mark is already there */
  paint(!i&&!still.matches);
  new ResizeObserver(()=>{if(box.offsetWidth!=w){w=box.offsetWidth;paint(false)}}).observe(box);
 });
});
const who=d.querySelector('[data-who]'),say=who?.querySelector('[role=status]');
const fits={you:'“We build it and teach you” is your best fit. You type the change, the AI makes it, and you approve it.',we:'“We grow it for you” is your best fit. We run the site, the posts and the follow-up, and you run the business.',no:'“We just build it” is your best fit. You own the site, so you can edit it yourself or hire anyone you like.'};
who?.addEventListener('change',e=>{if(fits[e.target.value])say.textContent=fits[e.target.value]});
const r=who?.querySelector('input:checked');if(r)say.textContent=fits[r.value];
})();
