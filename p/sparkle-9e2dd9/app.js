const $=i=>document.getElementById(i),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const star='<svg viewBox="0 0 16 16"><path d="M8 0c.7 5 2.900 7.300 8 8-5.100.700-7.300 3-8 8-.700-5-2.900-7.300-8-8 5.100-.700 7.300-3 8-8z"/></svg>';
/* ---------- wipe ---------- */
(()=>{
 const box=$('wipe'),pic=$('pic'),c=$('mess'),s=$('suds'),x=c.getContext('2d',{willReadFrequently:true}),y=s.getContext('2d'),im=new Image();
 let w,h,d,last,done=false,bub=[],run=false,touched=false,n=0,pr;
 let sd;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
 function grime(){sd=4711;x.setTransform(d,0,0,d,0,0);x.globalCompositeOperation='source-over';x.clearRect(0,0,w,h);
  x.fillStyle='rgba(138,122,74,.4)';x.fillRect(0,0,w,h);
  for(let i=0;i<70;i++){const px=rnd()*w,py=rnd()*h,r=30+rnd()*Math.max(90,w*.13),g=x.createRadialGradient(px,py,0,px,py,r),k=rnd()<.62;g.addColorStop(0,k?`rgba(92,74,38,${.05+rnd()*.17})`:`rgba(226,232,214,${.05+rnd()*.16})`);g.addColorStop(1,'rgba(120,100,60,0)');x.fillStyle=g;x.beginPath();x.ellipse(px,py,r,r*(.35+rnd()*.6),rnd()*3,0,7);x.fill()}
  for(let i=0;i<26;i++){const px=rnd()*w,py=rnd()*h*.5,l=40+rnd()*150;x.strokeStyle=`rgba(86,68,34,${.06+rnd()*.12})`;x.lineWidth=1.5+rnd()*4;x.lineCap='round';x.beginPath();x.moveTo(px,py);x.bezierCurveTo(px+3,py+l*.3,px-4,py+l*.7,px+2,py+l);x.stroke()}
  for(let i=0;i<9;i++){const px=rnd()*w,py=rnd()*h,r=16+rnd()*24;x.strokeStyle=`rgba(245,246,232,${.16+rnd()*.2})`;x.lineWidth=1.5+rnd()*2;x.beginPath();x.ellipse(px,py,r,r*.9,0,rnd()*3,4+rnd()*3);x.stroke()}
  for(let i=0;i<340;i++){x.fillStyle=`rgba(64,48,22,${.12+rnd()*.35})`;x.beginPath();x.arc(rnd()*w,rnd()*h,.5+rnd()*1.7,0,7);x.fill()}
  const R=Math.max(pr.width/im.width,pr.height/im.height),W=im.width*R,H=im.height*R;x.save();x.beginPath();x.rect(pr.x,pr.y,pr.width,pr.height);x.clip();x.drawImage(im,pr.x+(pr.width-W)/2,pr.y+(pr.height-H)/2,W,H);x.restore();x.setTransform(1,0,0,1,0,0)}
 function size(){if(done)return;d=Math.min(2,devicePixelRatio||1);const b=box.getBoundingClientRect(),p=pic.getBoundingClientRect();w=b.width;h=b.height;pr={x:p.left-b.left,y:p.top-b.top,width:p.width,height:p.height};
  for(const k of[c,s]){k.width=w*d;k.height=h*d}grime();last=null}
 const B=()=>w<700?92:150;
 function to(px,py,foam=true){const p=[px,py];last=last||p;x.globalCompositeOperation='destination-out';x.lineCap=x.lineJoin='round';x.strokeStyle='#000';
  const b=B(),dx=px-last[0],dy=py-last[1],L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L;
  for(const[o,q]of[[0,.72],[-.3,.36],[.32,.3],[-.44,.12],[.47,.09]]){x.lineWidth=b*q*d;x.beginPath();x.moveTo((last[0]+nx*o*b)*d,(last[1]+ny*o*b)*d);x.lineTo((px+nx*o*b)*d,(py+ny*o*b)*d);x.stroke()}
  last=p;if(foam&&!still){for(let i=0;i<4;i++)bub.push({x:px+(Math.random()-.5)*b*.9,y:py+(Math.random()-.5)*b*.9,r:3+Math.random()*b*.11,t:1});if(!run){run=true;requestAnimationFrame(tick)}}}
 function tick(){y.clearRect(0,0,s.width,s.height);bub=bub.filter(b=>(b.t-=.03)>0);
  for(const b of bub){y.globalAlpha=Math.min(1,b.t*1.6)*.9;y.fillStyle='#fff';y.beginPath();y.arc(b.x*d,(b.y-(1-b.t)*10)*d,b.r*d*(.6+.4*b.t),0,7);y.fill();y.fillStyle='rgba(120,205,222,.55)';y.beginPath();y.arc((b.x+b.r*.2)*d,(b.y-(1-b.t)*10+b.r*.2)*d,b.r*d*.55*(.6+.4*b.t),0,7);y.fill()}
  y.globalAlpha=1;if(bub.length)requestAnimationFrame(tick);else run=false}
 function check(){const X=pr.x*d|0,Y=pr.y*d|0,W=pr.width*d|0,H=Math.min(pr.height*d,c.height-Y)|0,g=x.getImageData(X,Y,W,H).data;let a=0,t=0;for(let i=3;i<g.length;i+=4*97){t++;if(g[i]<40)a++}if(a/t>.42)finish()}
 function finish(){if(done)return;done=true;box.classList.add('done');$('head').innerHTML="We'll get<br>the rest.";$('lead').textContent='Standard cleans start at $100. Everything else gets a free quote.';$('auto').textContent='Mess it up again';
  $('stars').innerHTML=[[16,20,60],[70,12,38],[56,58,76],[24,70,34]].map(([l,t,z],i)=>star.replace('<svg',`<svg style="left:${l}%;top:${t}%;width:${z}px;animation-delay:${.15+i*.12}s"`)).join('')}
 function reset(){done=false;box.classList.remove('done');$('stars').innerHTML='';$('head').innerHTML='Go ahead,<br>wipe it.';$('lead').textContent="That's a real bathroom we cleaned. Rub the screen.";$('auto').textContent='Or watch us do it';size()}
 const pos=e=>{const r=box.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
 let down=false;
 c.addEventListener('pointerdown',e=>{if(done)return;touched=true;down=true;last=null;to(...pos(e))});
 addEventListener('pointermove',e=>{if(!down||done)return;const v=e.getCoalescedEvents?e.getCoalescedEvents():[];for(const q of(v.length?v:[e]))to(...pos(q));if(++n%16==0)check()});
 for(const k of['pointerup','pointercancel'])addEventListener(k,()=>{if(down){down=false;last=null;if(!done)check()}});
 function path(pts,ms,cb){const t0=performance.now();last=null;(function f(t){if(done)return;const u=Math.min(1,Math.max(0,(t-t0)/ms)),e=u<.5?2*u*u:1-(2-2*u)**2/2,k=e*(pts.length-1),i=Math.min(pts.length-2,k|0),q=k-i;to((pts[i][0]+(pts[i+1][0]-pts[i][0])*q)*w,(pts[i][1]+(pts[i+1][1]-pts[i][1])*q)*h);u<1?requestAnimationFrame(f):(last=null,cb&&cb())})(t0)}
 $('auto').addEventListener('click',()=>{touched=true;if(done)return reset();if(still)return finish();const z=[];for(let i=0;i<9;i++){const v=.03+i*.118;z.push(i%2?[1.02,v]:[-.02,v],i%2?[-.02,v+.04]:[1.02,v+.04])}path(z,2400,finish)});
 im.onload=()=>{size();const S=w<700?[[-.05,.19],[.55,.17],[.98,.3],[.9,.44],[.52,.52]]:[[-.03,.56],[.4,.5],[.66,.34],[1.03,.12]];
  if(still){S.forEach(p=>to(p[0]*w,p[1]*h,false));last=null}else setTimeout(()=>{if(!touched)path(S,1200)},450);
  let pw=w;addEventListener('resize',()=>{if(box.clientWidth!=pw){pw=box.clientWidth;size()}});document.fonts?.ready.then(()=>{if(!touched&&Math.abs(box.clientHeight-h)>2)size()})};
 im.src='i2/vanity-before.webp';
})();
/* ---------- kinds ---------- */
const kinds=['Standard clean','Deep clean','Move-in or move-out','Airbnb turnover','Regular cleaning','Office or business'];
$('kinds').innerHTML=kinds.map((k,i)=>`<li><button type="button" data-k="${i}"><b>${k}</b><span>${i?'Free quote':'From $100'}</span></button></li>`).join('');
/* ---------- compare ---------- */
const cmp=[['vanity','Bathroom',[['Sink scrubbed',34,20],['Counter cleared',12,31],['Floor picked up',62,72]]],['bedroom','Bedroom',[['Bed made',26,48],['Rug cleared',44,78]]],['kitchen','Kitchen',[['Floor shined',48,68],['Corner tidied',30,44]]],['stove','Stove',[['Crumbs gone',76,68],['Grates back on',52,56]]]];
let ci=0,raf;
const C=$('cmp'),setP=v=>{C.style.setProperty('--p',v+'%');$('cr').value=v},zoom=t=>{for(const i of['ca','cb'])$(i).style.transform=t};
function glide(f,t,ms,wait=0){cancelAnimationFrame(raf);if(still)return setP(t);const t0=performance.now()+wait;(function g(q){const u=Math.min(1,Math.max(0,(q-t0)/ms)),e=1-(1-u)**3;setP(f+(t-f)*e);if(u<1)raf=requestAnimationFrame(g)})(performance.now())}
function room(i,first){ci=i;const[k,n,j]=cmp[i];zoom('');$('ca').src=`i2/${k}-after.webp`;$('cb').src=`i2/${k}-before.webp`;$('ca').alt=n+' after cleaning';$('cb').alt=n+' before cleaning';setP(52);
 $('jobs').innerHTML=j.map((q,m)=>`<button type="button" aria-pressed="false" data-j="${m}">${q[0]}</button>`).join('');[...$('pick').children].forEach((b,m)=>b.setAttribute('aria-pressed',m==i))}
$('pick').innerHTML=cmp.map(([k,n],i)=>`<button type="button" data-c="${i}"><img src="i2/${k}-t.webp" alt="" width="320" height="400" loading="lazy">${n}</button>`).join('');
$('pick').onclick=e=>{const b=e.target.closest('button');if(b)room(+b.dataset.c)};
$('jobs').onclick=e=>{const b=e.target.closest('button');if(!b)return;const on=b.getAttribute('aria-pressed')=='true';for(const q of $('jobs').children)q.setAttribute('aria-pressed',!on&&q==b);
 if(on){zoom('');glide(+$('cr').value,52,600);return}
 const[,X,Y]=cmp[ci][2][b.dataset.j];zoom(`translate(${50-X}%,${50-Y}%) scale(2.1)`);const q=v=>Math.max(-55,Math.min(55,v));zoom(`translate(${q((50-X)*2.1)}%,${q((50-Y)*2.1)}%) scale(2.1)`);setP(100);glide(100,0,1300,750)
 const r=C.getBoundingClientRect();if(r.top<-r.height*.35)C.scrollIntoView({behavior:still?'auto':'smooth',block:'start'})};
$('cr').oninput=e=>{cancelAnimationFrame(raf);C.style.setProperty('--p',e.target.value+'%')};
room(0);
/* ---------- chat ---------- */
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const list=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a[a.length-1];
const rooms=[['vanity','Bathroom'],['kitchen','Kitchen'],['bedroom','Bedroom'],['stove','Stove']],more=['Living room','Fridge','Cabinets','Baseboards','Whole house'];
const towns=['Peachtree City','Fayetteville','Newnan','Tyrone','Fairburn','Palmetto','Union City','College Park','Somewhere else'];
const A={};let live=false;
const steps=[
 {k:'kind',q:()=>'Hi! What kind of clean do you need?',f:()=>chips(kinds)},
 {k:'rooms',q:()=>(A.kind==kinds[0]?'Those start at $100. Bigger homes get a quote. ':'You\'ll get a free quote for that. ')+'What should we focus on? Pick as many as you want.',f:()=>`<div class="tiles">${rooms.map(([i,n])=>`<label><input type="checkbox" value="${n}"><img src="i2/${i}-t.webp" alt="" width="320" height="400">${n}</label>`).join('')}</div><div class="chips">${more.map(n=>`<label><input type="checkbox" value="${n}"><span>${n}</span></label>`).join('')}</div><p class="err" role="alert"></p><button class="btn">That's it</button>`,
  go:()=>{const v=[...$('ask').querySelectorAll('input:checked')].map(i=>i.value);return v.length?list(v):['Pick at least one, or tap Whole house.']}},
 {k:'town',q:()=>'Where are you?',f:()=>chips(towns)},
 {k:'day',q:()=>'What day works? We\'ll write back to confirm it.',f:()=>{let h='<div class="days">';for(let i=1;i<=14;i++){const d=new Date();d.setDate(d.getDate()+i);h+=`<button type="button" class="day" data-v="${d.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'})}">${d.toLocaleDateString('en-US',{weekday:'short'})}<b>${d.getDate()}</b></button>`}return h+'</div>'+chips(['Any day works'])}},
 {k:'who',q:()=>'Last one. Who should we text back?',f:()=>`<label class="f">First name<input id="nm" autocomplete="given-name" maxlength="40"></label><label class="f">Phone number<input id="ph" type="tel" inputmode="tel" autocomplete="tel" maxlength="20"></label><p class="err" role="alert"></p><button class="btn">See my request</button>`,
  go:()=>{const n=$('nm').value.trim(),p=$('ph').value.trim();if(!n){$('nm').focus();return['Add your first name.']}if(p.replace(/\D/g,'').length<10){$('ph').focus();return['Add your phone number with the area code.']}A.name=n;A.phone=p;return n+', '+p}}];
const chips=a=>`<div class="chips">${a.map(t=>`<button type="button" data-v="${t}">${t}</button>`).join('')}</div>`;
let at=0;
function draw(){
 let h='';steps.slice(0,at).forEach((s,i)=>h+=`<p class="m them">${s.q()}</p><button type="button" class="m me" data-e="${i}" aria-label="${esc(A[s.k])}. Tap to change.">${esc(A[s.k])}</button>`);
 const s=steps[at];
 if(s){h+=`<p class="m them new">${s.q()}</p>`;$('ask').innerHTML=s.f()}
 else{h+=`<p class="m them new">Thanks, ${esc(A.name)}. Does this look right?</p><dl class="m sum new">${[['Clean',A.kind],['Focus on',A.rooms],['Where',A.town],['Day',A.day],['Text back',A.phone]].map(([a,b])=>`<div><dt>${a}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>`;$('ask').innerHTML='<button class="btn">Send it</button>'}
 $('log').innerHTML=h;
}
function ease(){const el=$('log').lastElementChild,r=el.getBoundingClientRect(),b=$('ask').getBoundingClientRect().bottom;if(b>innerHeight-20||r.top<60)scrollBy({top:Math.min(r.top-90,Math.max(b-innerHeight+24,r.top-innerHeight*.45)),behavior:still?'auto':'smooth'});const f=$('ask').querySelector('button,input');f&&f.focus({preventScroll:true})}
let ret=null;
function set(v){A[steps[at].k]=v;if(ret!=null){at=ret;ret=null}else at++;while(steps[at]&&A[steps[at].k]!=null&&at<4&&skip.has(at))at++;draw();ease()}
const skip=new Set();
$('ask').addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(b)set(b.dataset.v);if(e.target.closest('.again')){for(const k in A)delete A[k];at=0;draw();ease()}});
$('ask').addEventListener('submit',e=>{e.preventDefault();const s=steps[at];
 if(s){if(!s.go)return;const v=s.go();if(Array.isArray(v)){$('ask').querySelector('.err').textContent=v[0];return}return set(v)}
 $('log').insertAdjacentHTML('beforeend','<p class="m them new"><b>Nothing was sent, this is a mockup.</b> On the real page, this lands on our phone and we text back with a price and a time.</p>');$('ask').innerHTML='<button type="button" class="again">Start over</button>';ease()});
$('log').addEventListener('click',e=>{const b=e.target.closest('[data-e]');if(!b)return;ret=at>=steps.length?at:null;const i=+b.dataset.e;if(ret==null)for(let j=i;j<steps.length;j++)delete A[steps[j].k];at=i;draw();ease()});
$('kinds').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;A.kind=kinds[b.dataset.k];if(at==0)at=1;else if(at>steps.length)at=1;draw();$('book').scrollIntoView();$('ask').querySelector('input,button').focus({preventScroll:true})});
draw();
const hid=new Set(),dk=new IntersectionObserver(e=>{e.forEach(q=>q.isIntersecting?hid.add(q.target):hid.delete(q.target));$('dock').classList.toggle('off',hid.size>0)},{rootMargin:'0px 0px -12% 0px'});dk.observe($('book'));dk.observe($('jobs'));dk.observe($('pick'));
