(()=>{
const d=document,still=matchMedia('(prefers-reduced-motion:reduce)'),ease='cubic-bezier(.22,1,.36,1)';
let fly;
const mid=(el,left)=>{const r=el.getBoundingClientRect();return[left?r.left+9:r.left+r.width/2,r.top+r.height/2]};
/* the dot carries the change from the control to the result */
const send=(from,to,cls,done)=>{
 fly?.cancel();
 if(still.matches||!d.body.animate)return done();
 const n=d.createElement('i'),[x,y]=mid(from),[u,v]=mid(to,1);
 n.className='fly '+cls;d.body.append(n);
 fly=n.animate([{transform:`translate(${x}px,${y}px)`},{transform:`translate(${(x+u)/2}px,${(y+v)/2-46}px)`,offset:.5},{transform:`translate(${u}px,${v}px) scale(1.5)`}],{duration:380,easing:'cubic-bezier(.6,0,.3,1)'});
 const end=()=>{fly.onfinish=fly.oncancel=null;fly=null;n.remove();done()};fly.onfinish=end;fly.oncancel=end;
};
const a=d.querySelector('[data-auto]');
a?.addEventListener('change',e=>{
 const p=a.querySelector(`[data-then="${e.target.value}"]`);
 if(still.matches||!p.animate)return;
 p.getAnimations().forEach(x=>x.cancel());
 p.animate([{opacity:0,transform:'translateY(18px)'},{opacity:1,transform:'none'}],{duration:380,delay:200,easing:ease,fill:'backwards'});
 send(e.target,p.firstElementChild,'',()=>{});
});
const box=d.querySelector('[data-edit]');
if(box){
 const b=box.querySelector('button'),say=box.querySelector('[role=status]'),t=box.querySelector('.t'),old=t.querySelector('s'),neu=t.querySelector('b');let on=false;
 /* the hours, the button and the announcement change in the same frame, when the dot lands */
 const paint=v=>{on=v;box.classList.toggle('ok',on);old.setAttribute('aria-hidden',on);neu.setAttribute('aria-hidden',!on);b.textContent=on?'Undo':'Approve the edit'};
 box.classList.add('live');box.querySelector('.do').hidden=false;paint(false);
 b.addEventListener('click',()=>{
  if(fly)return fly.finish(); /* a second press while the dot is flying lands it now */
  if(on){paint(false);say.textContent='Undone. Friday says 9 to 5 again.'}
  else send(b,t,'blue',()=>{paint(true);say.textContent='Approved. Friday now says 9 to 3.'});
 });
}
/* one reveal on this page: the arc turns until its gap faces Google's part */
const r=d.querySelector('[data-ring] svg');
if(r&&!still.matches&&r.animate&&'IntersectionObserver'in window){
 const io=new IntersectionObserver(([e])=>{if(!e.isIntersecting)return;io.disconnect();r.animate([{transform:'rotate(-150deg)'},{transform:'none'}],{duration:900,easing:ease})},{threshold:.35});
 io.observe(r);
}
})();
