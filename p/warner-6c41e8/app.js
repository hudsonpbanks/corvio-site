(()=>{
const $=s=>document.querySelector(s),clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
// before / after
const ba=$('#ba'),r=ba.querySelector('input');
const bb=ba.querySelector('.ba-b'),hh=ba.querySelector('.ba-h'),bl=ba.querySelector('.ba-l');const cb=ba.querySelector('.cb'),ca=ba.querySelector('.ca');let W=0;const bar=()=>{const v=+r.value;bb.style.clipPath=`inset(0 ${100-v}% 0 0)`;cb.style.opacity=v<14?0:1;ca.style.opacity=v>86?0:1;hh.style.transform=bl.style.transform=`translateX(${W*v/100}px)`};new ResizeObserver(()=>{W=ba.clientWidth;bar()}).observe(ba);
const setv=v=>{r.value=v;bar();r.setAttribute('aria-valuetext',Math.round(v)+' percent before')};
r.step='any';r.addEventListener('input',()=>setv(r.value));r.addEventListener('keydown',e=>{const k={ArrowLeft:-4,ArrowDown:-4,ArrowRight:4,ArrowUp:4,PageDown:-20,PageUp:20}[e.key];if(k){e.preventDefault();setv(clamp(+r.value+k,0,100))}});
let g=null,glide=0;const pct=e=>{const b=ba.getBoundingClientRect();return(e.clientX-b.left)/b.width*100},to=v=>{cancelAnimationFrame(glide);if(matchMedia('(prefers-reduced-motion:reduce)').matches)return setv(v);const f=+r.value,t0=performance.now();glide=requestAnimationFrame(function go(n){const k=Math.min(1,(n-t0)/240);setv(f+(v-f)*(1-(1-k)**4));if(k<1)glide=requestAnimationFrame(go)})};
ba.addEventListener('pointerdown',e=>{if(e.button||g)return;cancelAnimationFrame(glide);const hd=!!e.target.closest('.ba-h');g={id:e.pointerId,x:e.clientX,o:hd?+r.value-pct(e):0,go:hd||e.pointerType==='mouse',hd};ba.setPointerCapture(e.pointerId);if(g.go){ba.classList.add('on');if(!hd)to(clamp(pct(e),0,100))}});
ba.addEventListener('pointermove',e=>{if(!g||e.pointerId!==g.id)return;if(!g.go){if(Math.abs(e.clientX-g.x)<5)return;g.go=true;g.o=+r.value-pct(e);ba.classList.add('on')}cancelAnimationFrame(glide);setv(clamp(pct(e)+g.o,0,100))});
const end=e=>{if(!g||e.pointerId!==g.id)return;if(!g.go&&e.type==='pointerup')to(clamp(pct(e),0,100));g=null;ba.classList.remove('on')};ba.addEventListener('pointerup',end);ba.addEventListener('pointercancel',end);
ba.addEventListener('touchmove',e=>{if(g&&g.go&&e.cancelable)e.preventDefault()},{passive:false});ba.addEventListener('dragstart',e=>e.preventDefault());
// valve box lid: follows the hand, then springs (0.5s, slight bounce) with the throw's velocity
const dig=$('#dig'),lid=dig.querySelector('.lid'),pic=lid.querySelector('.sh'),rev=dig.querySelector('.rev'),still=matchMedia('(prefers-reduced-motion:reduce)');
let x=0,y=0,vx=0,vy=0,tx=0,ty=0,z=0,tz=0,open=false,d=null,raf=0,last=0,skip=false;
const put=()=>{const w=lid.offsetWidth||1;lid.style.transform=`translate3d(${x}px,${y}px,0) rotate(${-7+x/w*34}deg) scale(${1+z*.035},${(1+z*.035)*.89})`;pic.style.transform=`translate(${5+z*18}px,${9+z*30}px)`;pic.style.opacity=.62-z*.2};
const run=n=>{let t=Math.min(.04,(n-last)/1000);last=n;while(t>0){const s=Math.min(t,.004);t-=s;if(!d){vx+=((tx-x)*158-vx*20)*s;vy+=((ty-y)*158-vy*20)*s;x+=vx*s;y+=vy*s}z+=(tz-z)*(1-Math.exp(-16*s))}
const rest=!d&&Math.hypot(tx-x,ty-y)<.3&&Math.hypot(vx,vy)<4&&Math.abs(tz-z)<.01;if(rest){x=tx;y=ty;vx=vy=0;z=tz}put();raf=rest||(d&&Math.abs(tz-z)<.01)?0:requestAnimationFrame(run)};
const wake=()=>{if(!raf){last=performance.now();raf=requestAnimationFrame(run)}};
const spot=()=>{const w=lid.offsetWidth;return innerWidth<900?[w*.62,-w*.86]:[w*.84,-w*.3]};
const set=(o,at,now)=>{open=o;[tx,ty]=o?(at||spot()):[0,0];tz=0;dig.classList.toggle('open',o);lid.setAttribute('aria-expanded',o);lid.querySelector('.sr').textContent=o?'Put the lid back on the valve box':'Lift the lid off the valve box';rev.textContent=o?'One of our valve boxes, before the lid goes on.':'';if(now||still.matches){x=tx;y=ty;vx=vy=z=0;put()}else wake()};
lid.addEventListener('pointerdown',e=>{if(e.button||d)return;d={id:e.pointerId,px:e.clientX,py:e.clientY,x,y,m:0,t:e.timeStamp};vx=vy=0;tz=1;lid.setPointerCapture(e.pointerId);wake()});
lid.addEventListener('pointermove',e=>{if(!d||e.pointerId!==d.id)return;const nx=d.x+e.clientX-d.px,ny=d.y+e.clientY-d.py,dt=Math.max(.008,(e.timeStamp-d.t)/1000);vx=vx*.6+(nx-x)/dt*.4;vy=vy*.6+(ny-y)/dt*.4;d.t=e.timeStamp;x=nx;y=ny;d.m=Math.max(d.m,Math.hypot(e.clientX-d.px,e.clientY-d.py));put()});
const up=e=>{if(!d||e.pointerId!==d.id)return;const m=d.m,w=lid.offsetWidth;if(e.timeStamp-d.t>80)vx=vy=0;d=null;skip=true;setTimeout(()=>skip=false,60);if(e.type==='pointercancel'){set(open,open?[tx,ty]:0);return}
if(m<8){set(!open);return}const fx=x+vx*.12,fy=y+vy*.12,off=Math.hypot(fx,fy);if(off<Math.min(w*.3,100))set(false);else{const b=dig.getBoundingClientRect(),q=dig.querySelector('.dig-i').getBoundingClientRect(),cx=q.left-b.left+q.width*.494,cy=q.top-b.top+q.height*.519;const k=off<w*.72?w*.72/off:1;set(true,[clamp(fx*k,w*.2-cx,b.width-w*.2-cx),clamp(fy*k,w*.2-cy,b.height-w*.2-cy)])}};
lid.addEventListener('pointerup',up);lid.addEventListener('pointercancel',up);
lid.addEventListener('click',e=>{if(!skip)set(!open,0,e.detail===0)});
addEventListener('resize',()=>{if(open)set(true,0,true)});put();
// text builder
const f=$('#f'),town=$('#town'),bub=$('#bub'),send=$('#send');
const qs=[...f.querySelectorAll('input[name=q]')],rb=$('#rb');
const msg=()=>{const i=qs.findIndex(x=>x.checked),q=i<0?'':qs[i].value,t=town.value;let d='';for(const n of[1,2]){const u=$('#fu'+n);u.hidden=i!==n;if(i===n)d=f.elements['d'+n].value;else u.querySelectorAll('input').forEach(x=>x.checked=false)}
rb.hidden=!(i===3&&/Cedar City|Enoch/.test(t));$('#rbt').textContent=t;
const m=`Hi${t?`, I'm in ${t}`:''}. ${q||"I'd like some work done on my yard."}${d?' '+d:''} Can I get an estimate?`;bub.textContent=m;send.href='sms:+18018311223?&body='+encodeURIComponent(m)};
document.querySelectorAll('.ac').forEach(a=>{const b=a.querySelector('button'),d=a.querySelector('.ab'),u=a.querySelector('.bub'),l=a.querySelector('.btn');
const say=()=>{const c=a.querySelector(':checked'),m=`Hi. ${a.dataset.base}${c?' '+c.value:''} Can you come take a look?`;u.textContent=m;l.href='sms:+18018311223?&body='+encodeURIComponent(m)};a.addEventListener('change',say);say();
b.addEventListener('click',()=>{const o=a.classList.toggle('open');b.setAttribute('aria-expanded',o);d.inert=!o})});
f.addEventListener('input',msg);f.addEventListener('submit',e=>e.preventDefault());msg();
// clips: hover or tap plays one at a time
const wk=$('.work'),clips=[...wk.querySelectorAll('.clip')];const play=c=>{for(const o of clips){const v=o.querySelector('video'),on=o===c;o.classList.toggle('on',on);o.setAttribute('aria-pressed',on);if(on)v.play().catch(()=>{});else v.pause()}wk.classList.toggle('live-clip',!!c)};
for(const c of clips){let tap=false;c.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&!still.matches)play(c)});c.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')play(null)});c.addEventListener('pointerdown',e=>tap=e.pointerType!=='mouse');c.addEventListener('click',e=>{if(!tap&&e.detail&&!still.matches)return;play(c.classList.contains('on')?null:c)})}
new IntersectionObserver(e=>{if(!e[0].isIntersecting)play(null)}).observe(wk);
// pages: home, #contact, #book
const V={contact:$('#v-contact'),quote:$('#v-quote'),book:$('#v-book')},home=$('#main'),ttl=document.title;let now='';
const route=first=>{const h=location.hash.slice(1),v=V[h]?h:'';const moved=v!==now;now=v;home.hidden=!!v;for(const n in V)V[n].hidden=n!==v;
document.querySelectorAll('.top [href^="#"]').forEach(a=>a.getAttribute('href')==='#'+v&&v?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
document.title=v?({book:'Book a visit',quote:'Get a quote',contact:'Contact'}[v])+' | Warner Innovations':ttl;if(!moved)return;
if(v){scrollTo({top:0,behavior:'instant'});if(!first)V[v].focus({preventScroll:true})}else{const e=h&&h!=='main'&&document.getElementById(h);if(e)e.scrollIntoView({behavior:'instant'});else scrollTo({top:0,behavior:'instant'})}};
addEventListener('hashchange',()=>route());route(true);
const flag=(e,bad)=>{const w=e.closest('.f');w.classList.toggle('bad',bad);e.setAttribute('aria-invalid',bad);let m=w.querySelector('.em');if(bad&&!m){m=document.createElement('p');m.className='em';m.id=e.id+'-e';m.textContent='We need this one.';w.append(m);e.setAttribute('aria-describedby',m.id)}else if(!bad&&m){m.remove();e.removeAttribute('aria-describedby')}};
const need=fm=>{const bad=[...fm.querySelectorAll('[required]')].filter(e=>{const b=!e.value.trim();flag(e,b);return b});return bad[0]};
document.querySelectorAll('.fm [required]').forEach(e=>e.addEventListener('input',()=>e.value.trim()&&flag(e,false)));
const cf=$('#cf');cf.addEventListener('submit',e=>{e.preventDefault();const b=need(cf);if(b)return b.focus();const d=cf.querySelector('.done');d.hidden=false;d.focus()});
// quote form: six steps, questions follow the job, answers build the job sheet
const bf=$('#bf'),sts=[...bf.querySelectorAll('.st')],nx=$('#next'),bk=$('#back'),err=$('#berr'),pics={};let at=0;
const el=(n,x,c)=>{const e=document.createElement(n);if(x!=null)e.textContent=x;if(c)e.className=c;return e},one=n=>bf.querySelector(`[name="${n}"]:checked`)?.value||'',val=i=>$('#'+i).value.trim();
const read=()=>{const is=[...bf.querySelectorAll('[name=issue]:checked')].map(x=>x.value);bf.querySelectorAll('[data-for]').forEach(d=>d.hidden=!d.dataset.for.split('|').some(x=>is.includes(x)));$('#now').hidden=one('soon')!=='Water is running right now';
const w=+val('b-w'),h=+val('b-h'),sq=w>0&&h>0?`${w} x ${h} ft, about ${Math.round(w*h).toLocaleString('en-US')} sq ft`:'';$('#sq').textContent=sq&&'About '+Math.round(w*h).toLocaleString('en-US')+' square feet';
return{is,g:sts.map(s=>[s.querySelector('h2').textContent,[...s.querySelectorAll('[data-l]')].filter(d=>!d.closest('[hidden][data-for]')).map(d=>[d.dataset.l,d.dataset.l==='Size'?sq:d.matches('.f')?d.querySelector('input,textarea').value.trim():[...d.querySelectorAll(':checked')].map(x=>x.value).join(', ')]).filter(x=>x[1])])}};
const sheet=()=>{const{is,g}=read(),P=Object.entries(pics);document.querySelectorAll('.sheet').forEach(o=>{o.replaceChildren();const order=[5,0,1,2,3,4];for(const k of order){const[h,rows]=g[k];const ph=k===2&&P.length;if(!rows.length&&!ph)continue;const d=el('section');d.append(el('p',k===5?'Who and when':k===0?'The job':h,'sh'));if(rows.length){const l=el('dl');for(const[a,b]of rows){const q=el('div');q.append(el('dt',a),el('dd',b));l.append(q)}d.append(l)}if(ph){const f=el('div',null,'ph');for(const[a,u]of P){const b=el('figure'),m=new Image;m.src=u;m.alt=a;b.append(m,el('figcaption',a));f.append(b)}d.append(f)}o.append(d)}if(!o.children.length)o.append(el('p','Fills in as you answer.','mt'))});
const n=P.length,L=['New quote request',is.join(', ')];if(one('soon')==='Water is running right now')L.push('WATER IS RUNNING RIGHT NOW');else if(one('soon'))L.push('How soon: '+one('soon'));L.push([val('b-n'),val('b-p')].filter(Boolean).join(', '),[val('b-a'),val('b-t')].filter(Boolean).join(', '),`Full job sheet${n?` and ${n} photo${n>1?'s':''}`:''} in your email.`);$('#sms').replaceChildren(...L.filter(Boolean).map(x=>el('p',x)));$('#subj').textContent=['Quote: '+(is[0]||'New job'),val('b-n'),val('b-t')].filter(Boolean).join(', ')};
const step=(n,mv=true)=>{at=n;sts.forEach((x,i)=>x.hidden=i!==n);$('#pn').textContent=`Step ${n+1} of 6`;$('#pb').style.transform=`scaleX(${(n+1)/6})`;bk.hidden=!n;nx.textContent=n===5?'Send it to Warner':'Next';err.textContent='';if(mv){bf.scrollIntoView({block:'start',behavior:'instant'});sts[n].querySelector('h2').focus({preventScroll:true})}};
bf.addEventListener('input',()=>{sheet();err.textContent=''});sheet();step(0,false);
bk.addEventListener('click',()=>step(at-1));
bf.addEventListener('submit',e=>{e.preventDefault();if(!at&&!bf.querySelector('[name=issue]:checked')){err.textContent='Pick at least one.';return bf.querySelector('[name=issue]').focus({preventScroll:true})}if(at<5){const m=need(sts[at]);if(m){err.textContent='What town is it in?';return m.focus()}return step(at+1)}const b=need(bf);if(b){err.textContent='We need your name and phone to get back to you.';return b.focus()}sheet();$('#v-quote').classList.add('sent');$('#hq').textContent="That's it";$('#out').hidden=false;scrollTo({top:0,behavior:'instant'});$('#out').focus({preventScroll:true})});
bf.querySelectorAll('.slot input').forEach(i=>i.addEventListener('change',()=>{const f=i.files[0],k=i.dataset.k,s=i.parentNode;if(pics[k])URL.revokeObjectURL(pics[k]);delete pics[k];s.querySelector('img')?.remove();if(f&&f.type.startsWith('image/')){pics[k]=URL.createObjectURL(f);const m=new Image;m.src=pics[k];m.alt='';s.append(m)}s.classList.toggle('has',!!pics[k]);sheet()}));
// booking calendar
const kf=$('#kf'),kv=n=>kf.querySelector(`[name=${n}]:checked`)?.value;
{const pick=(n,v,h)=>{const l=el('label'),i=el('input'),e=el('span');i.type='radio';i.name=n;i.value=v;h.forEach((x,k)=>e.append(el(k?'b':'i',x)));l.append(i,e);return l};
const d=new Date;d.setDate(d.getDate()+1);const F=o=>new Intl.DateTimeFormat('en-US',o).format(d);let c=0;while(c<8){d.setDate(d.getDate()+1);if(d.getDay()%6===0||d.getMonth()===0&&d.getDate()===1)continue;c++;$('#days').append(pick('day',F({weekday:'long',month:'long',day:'numeric'}),[F({weekday:'short'}),F({month:'short',day:'numeric'})]))}
for(const x of['8:00 am','10:00 am','1:00 pm','3:30 pm'])$('#times').append(pick('time',x,[x]))}
kf.addEventListener('change',()=>{if(kv('day'))$('#tw').hidden=false;if(kv('time'))$('#ww').hidden=false;if(kv('day')&&kv('time'))$('#kb').textContent=`Ask for ${kv('day').split(',')[0]} at ${kv('time')}`});
kf.addEventListener('submit',e=>{e.preventDefault();const b=need(kf);if(b)return b.focus();$('#kwhen').textContent=`You asked for ${kv('day')} at ${kv('time')}.`;const d=$('#kdone');d.hidden=false;d.focus();d.scrollIntoView({block:'center',behavior:'instant'})});
})();
