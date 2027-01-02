/* someone who set big letters on their phone: a few crowded spots switch to sizes that still fit */
{const r=document.documentElement,f=()=>r.classList.toggle('lgtx',parseFloat(getComputedStyle(r).fontSize)>22);f();addEventListener('resize',f)}
(()=>{
const el=(n,x,c)=>{const e=document.createElement(n);if(x!=null)e.textContent=x;if(c)e.className=c;return e};
const $=s=>document.querySelector(s),clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),still=matchMedia('(prefers-reduced-motion:reduce)');
// menu
const mb=$('.mb'),nav=$('#nav'),dr=nav.querySelector('.drop'),db=dr.querySelector('button');
const menu=o=>{nav.classList.toggle('open',o);mb.setAttribute('aria-expanded',o);document.documentElement.style.overflow=o?'hidden':'';nav.style.setProperty('--navtop',$('.top').getBoundingClientRect().bottom+'px');document.querySelectorAll('main,footer,.note').forEach(e=>e.inert=o);if(o){if(!history.state?.menu)history.pushState({...history.state,menu:1},'');nav.querySelector('a,button')?.focus({preventScroll:true})}};const shut=()=>{menu(false);if(history.state?.menu)history.back()};addEventListener('popstate',()=>nav.classList.contains('open')&&menu(false));
mb.addEventListener('click',()=>nav.classList.contains('open')?shut():menu(true));
const sub=o=>{dr.classList.toggle('open',o);db.setAttribute('aria-expanded',o)};let hov=0;db.addEventListener('click',()=>{if(performance.now()-hov<700){hov=0;return}sub(!dr.classList.contains('open'))});
let hv;dr.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&innerWidth>980){clearTimeout(hv);if(!dr.classList.contains('open')){hov=performance.now();sub(true)}}});dr.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')hv=setTimeout(()=>sub(false),160)});
document.addEventListener('click',e=>{if(!dr.contains(e.target))sub(false)});dr.addEventListener('focusout',e=>{if(!dr.contains(e.relatedTarget))sub(false)});
addEventListener('keydown',e=>{if(e.key!=='Escape')return;if(dr.classList.contains('open')){sub(false);db.focus()}if(nav.classList.contains('open')){shut();mb.focus()}});
matchMedia('(min-width:981px)').addEventListener('change',()=>menu(false));
// the bottom bar gets out of the way of the keyboard
document.addEventListener('focusin',e=>document.body.classList.toggle('kb',e.target.matches('textarea,select,input:not([type=radio],[type=checkbox],[type=file],[type=range])')));document.addEventListener('focusout',()=>document.body.classList.remove('kb'));
// on a computer a text link often does nothing, so copy the number too
if(matchMedia('(hover:hover) and (pointer:fine)').matches)document.addEventListener('click',e=>{const a=e.target.closest('a[href^="sms:"]');if(!a)return;let m=decodeURIComponent((a.href.split('body=')[1]||''));if(m.length<16)m='';navigator.clipboard?.writeText(m?m+' (text to 801-831-1223)':'801-831-1223').then(()=>toast(m?'Message copied. Text it to 801-831-1223.':'Number copied. 801-831-1223')).catch(()=>{})});
const toast=t=>{let d=$('#toast');if(!d){d=document.createElement('div');d.id='toast';d.setAttribute('role','status');d.style.cssText='position:fixed;left:50%;bottom:28px;translate:-50% 0;background:var(--ink);color:#fff;padding:16px 22px;border-radius:4px;z-index:60;font-weight:600;max-width:90vw';document.body.append(d)}d.hidden=false;d.textContent=t;clearTimeout(d.t);d.t=setTimeout(()=>d.hidden=true,4200)};
document.querySelectorAll('[data-ba]').forEach(ba=>{const r=ba.querySelector('input');
const bb=ba.querySelector('.ba-b'),hh=ba.querySelector('.ba-h'),bl=ba.querySelector('.ba-l');const cb=ba.querySelector('.cb'),ca=ba.querySelector('.ca');let W=0;const bar=()=>{const v=+r.value;bb.style.clipPath=`inset(0 ${100-v}% 0 0)`;cb.style.opacity=v<14?0:1;ca.style.opacity=v>86?0:1;hh.style.translate=bl.style.translate=W*v/100+'px'};new ResizeObserver(()=>{W=ba.clientWidth;bar()}).observe(ba);
const setv=v=>{r.value=v;bar();r.setAttribute('aria-valuetext',Math.round(v)+' percent before')};
r.step='any';r.addEventListener('input',()=>setv(r.value));r.addEventListener('keydown',e=>{const k={ArrowLeft:-4,ArrowDown:-4,ArrowRight:4,ArrowUp:4,PageDown:-20,PageUp:20}[e.key];if(k){e.preventDefault();setv(clamp(+r.value+k,0,100))}});
let g=null,glide=0;const pct=e=>{const b=ba.getBoundingClientRect();return(e.clientX-b.left)/b.width*100},to=v=>{cancelAnimationFrame(glide);if(matchMedia('(prefers-reduced-motion:reduce)').matches)return setv(v);const f=+r.value,t0=performance.now();glide=requestAnimationFrame(function go(n){const k=Math.min(1,(n-t0)/240);setv(f+(v-f)*(1-(1-k)**4));if(k<1)glide=requestAnimationFrame(go)})};
ba.addEventListener('pointerdown',e=>{if(e.button||g)return;cancelAnimationFrame(glide);const hd=!!e.target.closest('.ba-h');g={id:e.pointerId,x:e.clientX,o:hd||e.pointerType!=='mouse'?+r.value-pct(e):0,go:e.pointerType==='mouse',hd};ba.setPointerCapture(e.pointerId);if(g.go){ba.classList.add('on');if(!hd)to(clamp(pct(e),0,100))}});
ba.addEventListener('pointermove',e=>{if(!g||e.pointerId!==g.id)return;if(!g.go){if(Math.abs(e.clientX-g.x)<5)return;g.go=true;ba.classList.add('on')}cancelAnimationFrame(glide);setv(clamp(pct(e)+g.o,0,100))});
const end=e=>{if(!g||e.pointerId!==g.id)return;if(!g.go&&e.type==='pointerup')to(clamp(pct(e),0,100));g=null;ba.classList.remove('on')};ba.addEventListener('pointerup',end);ba.addEventListener('pointercancel',end);
ba.addEventListener('touchmove',e=>{if(g&&g.go&&e.cancelable)e.preventDefault()},{passive:false});ba.addEventListener('dragstart',e=>e.preventDefault());
});
if($('#dig')){const dig=$('#dig'),lid=dig.querySelector('.lid'),pic=lid.querySelector('.sh'),rev=dig.querySelector('.rev');
let x=0,y=0,vx=0,vy=0,tx=0,ty=0,z=0,tz=0,open=false,d=null,raf=0,last=0,skip=false;
const put=()=>{const w=lid.offsetWidth||1;lid.style.transform=`translate3d(${x}px,${y}px,0) rotate(${-7+x/w*34}deg) scale(${1.045+z*.035},${(1.045+z*.035)*.89})`;pic.style.transform=`translate(${5+z*18}px,${9+z*30}px)`;pic.style.opacity=.62-z*.2};
const run=n=>{let t=Math.min(.04,(n-last)/1000);last=n;while(t>0){const s=Math.min(t,.004);t-=s;if(!d){vx+=((tx-x)*158-vx*20)*s;vy+=((ty-y)*158-vy*20)*s;x+=vx*s;y+=vy*s}z+=(tz-z)*(1-Math.exp(-16*s))}
const rest=!d&&Math.hypot(tx-x,ty-y)<.3&&Math.hypot(vx,vy)<4&&Math.abs(tz-z)<.01;if(rest){x=tx;y=ty;vx=vy=0;z=tz}put();raf=rest||(d&&Math.abs(tz-z)<.01)?0:requestAnimationFrame(run)};
const wake=()=>{if(!raf){last=performance.now();raf=requestAnimationFrame(run)}};
const spot=()=>{const w=lid.offsetWidth;return innerWidth<981?[w*.62,-w*.86]:[w*.84,-w*.3]};
const set=(o,at,now)=>{open=o;[tx,ty]=o?(at||spot()):[0,0];tz=0;dig.classList.toggle('open',o);lid.setAttribute('aria-expanded',o);lid.querySelector('.sr').textContent=o?'Put the lid back on the valve box':'Lift the lid off the valve box';rev.textContent=o?'One of our valve boxes. The W lid is just for show. Real ones are plain green or black.':'';if(now||still.matches){x=tx;y=ty;vx=vy=z=0;put()}else wake()};
lid.addEventListener('pointerdown',e=>{if(e.button||d)return;d={id:e.pointerId,px:e.clientX,py:e.clientY,x,y,m:0,t:e.timeStamp};vx=vy=0;tz=1;lid.setPointerCapture(e.pointerId);wake()});
lid.addEventListener('pointermove',e=>{if(!d||e.pointerId!==d.id)return;const nx=d.x+e.clientX-d.px,ny=d.y+e.clientY-d.py,dt=Math.max(.008,(e.timeStamp-d.t)/1000);vx=vx*.6+(nx-x)/dt*.4;vy=vy*.6+(ny-y)/dt*.4;d.t=e.timeStamp;x=nx;y=ny;d.m=Math.max(d.m,Math.hypot(e.clientX-d.px,e.clientY-d.py));put()});
const up=e=>{if(!d||e.pointerId!==d.id)return;const m=d.m,w=lid.offsetWidth;if(e.timeStamp-d.t>80)vx=vy=0;d=null;skip=true;setTimeout(()=>skip=false,60);if(e.type==='pointercancel'){set(open,open?[tx,ty]:0);return}
if(m<8){set(!open);return}const fx=x+vx*.12,fy=y+vy*.12,off=Math.hypot(fx,fy);if(off<Math.min(w*.3,100))set(false);else{const b=dig.getBoundingClientRect(),q=dig.querySelector('.dig-i').getBoundingClientRect(),cx=q.left-b.left+q.width*.494,cy=q.top-b.top+q.height*.519;const k=off<w*.72?w*.72/off:1;set(true,[clamp(fx*k,w*.2-cx,b.width-w*.2-cx),clamp(fy*k,w*.2-cy,b.height-w*.2-cy)])}};
lid.addEventListener('pointerup',up);lid.addEventListener('pointercancel',up);
lid.addEventListener('click',e=>{if(!skip)set(!open,0,e.detail===0)});
addEventListener('resize',()=>{if(open)set(true,0,true)});put();
}
if($('#f')){const f=$('#f'),town=$('#town'),bub=$('#bub'),send=$('#send');
const qs=[...f.querySelectorAll('input[name=q]')],rb=$('#rb');
const msg=()=>{const i=qs.findIndex(x=>x.checked),q=i<0?'':qs[i].value,t=town.value;let d='';for(const n of[1,2,3]){const u=$('#fu'+n);u.hidden=i!==n+1;if(i===n+1)d=f.elements['d'+n].value;else u.querySelectorAll('input').forEach(x=>x.checked=false)}
rb.hidden=!(i===5&&/Cedar City|Enoch/.test(t));$('#rbt').textContent=t;
const m=`Hi Korey${t==='-'?'':t?`, I'm in ${t}`:", I'm outside Cedar City, Enoch and Parowan"}. ${q||"I'd like some work done on my yard."}${d?' '+d:''} ${i===4?'When could you come?':i===0?'Can you come take a look?':'Can I get a quote?'}`;bub.textContent=m;send.href='sms:+13854842546?&body='+encodeURIComponent(m)};
f.addEventListener('input',msg);f.addEventListener('submit',e=>e.preventDefault());msg();
}
document.querySelectorAll('.ac').forEach(a=>{const b=a.querySelector('button'),d=a.querySelector('.ab'),u=a.querySelector('.bub'),l=a.querySelector('.btn');
const say=()=>{const c=a.querySelector(':checked'),m=`Hi Korey. ${a.dataset.base}${c?' '+c.value:''} Can you come take a look?`;u.textContent=m.trim();l.href='sms:+13854842546?&body='+encodeURIComponent(m)};a.addEventListener('change',say);say();
b.addEventListener('click',()=>{const y0=b.getBoundingClientRect().top,o=a.classList.toggle('open');b.setAttribute('aria-expanded',o);d.inert=!o;if(o){const t0=performance.now(),k=()=>{const m=b.getBoundingClientRect().top-y0;if(Math.abs(m)>.5)scrollBy({top:m,behavior:'instant'});if(performance.now()-t0<420)requestAnimationFrame(k)};requestAnimationFrame(k)}if(o)document.querySelectorAll('.ac.open').forEach(x=>{if(x!==a){x.classList.remove('open');x.querySelector('button').setAttribute('aria-expanded',false);x.querySelector('.ab').inert=true}})})});
if($('.work')){const wk=$('.work'),clips=[...wk.querySelectorAll('.clip')];const play=c=>{for(const o of clips){const v=o.querySelector('video'),on=o===c;o.classList.toggle('on',on);o.setAttribute('aria-pressed',on);if(on)v.play().catch(()=>{});else v.pause()}wk.classList.toggle('live-clip',!!c)};
for(const c of clips){let tap=false;c.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&!still.matches)play(c)});c.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')play(null)});c.addEventListener('pointerdown',e=>tap=e.pointerType!=='mouse');c.addEventListener('click',e=>{if(!tap&&e.detail&&!still.matches)return;play(c.classList.contains('on')?null:c)})}
new IntersectionObserver(e=>{if(!e[0].isIntersecting)play(null)}).observe(wk);
}
// dirt to done: each step sweeps in like a sprinkler head going round
const J={walk:['Cleared and laid out','Forms staked','Rebar in','Curb and drip line in','Mulch and gravel down','Done'],drain:['Digging starts','The trench','Fabric goes in','Then gravel','Filled to the end','Gravel across the yard'],valves:['The old pipe','Two new drip valves on gravel']},JF={valves:['valves-before','valves-after']};
const JA={"walk": ["Side yard cleared to bare dirt, with boards laid out for a new walkway", "Wood forms staked for a curved walkway in bare dirt", "Rebar laid inside the walkway forms, a loader behind it", "New curb with a drip line running through the dirt bed beside it", "Gray gravel against the new walkway, with black mulch behind the curb", "Finished concrete walkway with gray gravel on both sides and mulch beds"], "drain": ["A red excavator digging in a dirt back yard", "A narrow trench running across a back yard toward a white shed", "Gray fabric and drain pipe going into the trench", "Gravel poured into the fabric-lined trench", "The drain trench filled with gravel all the way to the end", "Back yard finished in gravel, with a small loader parked on it"], "valves": ["Old white sprinkler pipe dug up, with roots around it", "Two new drip valves with filters on gray pipe, set on clean gravel"]};
if($('[data-jobs3]')){const box=$('[data-stg]'),ol=$('[data-steps]'),tb=[...document.querySelectorAll('[data-j]')];let j='walk',n=0,tk=0;
const nm=(j,i)=>JF[j]?JF[j][i]:j+(i+1),mk=(j,i)=>{const m=new Image;m.sizes='(min-width:980px) 50vw, 90vw';m.srcset=[480,900].map(w=>`img/${nm(j,i)}-${w}.webp ${w}w`).join();m.src=`img/${nm(j,i)}-900.webp`;m.width=1200;m.height=1500;m.alt=JA[j][i];return m};
const go=async(i,k=j)=>{const t=++tk;n=i;if(k!==j){j=k;list()}mark();const m=mk(j,i);try{await m.decode()}catch{}if(t!==tk)return;const old=[...box.children];m.className='arc';box.append(m);const end=()=>{old.forEach(o=>o.remove());m.className=''};still.matches?end():m.addEventListener('animationend',end,{once:true});if(J[j][i+1])mk(j,i+1).decode().catch(()=>{})};
const mark=()=>[...ol.querySelectorAll('button')].forEach((b,i)=>{b.classList.toggle('was',i<n);i===n?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current')});
const list=()=>{ol.replaceChildren(...J[j].map((t,i)=>{const l=document.createElement('li'),b=document.createElement('button');b.type='button';b.textContent=t;b.addEventListener('click',()=>go(i));l.append(b);return l}));tb.forEach(b=>b.setAttribute('aria-pressed',b.dataset.j===j))};
{const d=$('[data-jobs3]').dataset;if(d.first)j=d.first;n=+d.start||0;if(location.hash==='#valves')go(0,'valves')}list();mark();tb.forEach(b=>b.addEventListener('click',()=>go(0,b.dataset.j)));
let sx=0;box.addEventListener('pointerdown',e=>sx=e.clientX);box.addEventListener('click',e=>{const d=e.clientX-sx;const L=J[j].length;go(d>30?(n+L-1)%L:(n+1)%L)});box.style.cursor='pointer'}
// watering days. Rules checked Dec 30, 2026. Recheck every March.
const W={cedar:{off:[8,18],fine:'City water, April 1 to October 31. The hours are the rule. The days are what the city asks for. New lawns get 30 days off from the rule.'},enoch:{off:[8,20],fine:'City water. The hours are the rule. The days are what the city recommends. New lawns are off the schedule until they take. Enoch turns secondary water off November 1 and back on around Easter.'},parowan:{off:[10,18],fine:'The hours were the rule for 2026, house water or irrigation water. '+([10,11,0,1,2].includes(new Date().getMonth())?'Irrigation water is off for the winter. ':'')+'Parowan sets its days each spring. In 2026 it was two days a week, and that can change mid-summer, so check the city schedule before you water.'}},DN=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
if($('[data-water]')){const w=$('[data-water]'),q=s=>w.querySelector(s),v=n=>q(`[name=${n}]:checked`).value,ap=h=>(h%12||12)+(h<12?'\u00a0am':'\u00a0pm'),tm=q('[data-time]');
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mx=(a,b,t)=>`rgb(${hex(a).map((x,i)=>Math.round(x+(hex(b)[i]-x)*t))})`;
// clock hour, sky top, sky bottom, hill brightness, hill color, warmth. The hills face west: dark at sunrise, red in the evening.
const K=[[0,'#24406f','#5877a6',.42,.6,0],[5.3,'#24406f','#5877a6',.42,.6,0],[6.6,'#6f9fdc','#f6c79a',.62,.7,.05],[8,'#5aa3f5','#dff0fc',.82,.9,0],[11,'#4a9bf9','#cfe9fb',.97,1,0],[16,'#4a9bf9','#cfe9fb',1.05,1.1,0],[18.8,'#6b9fe0','#f3d2ae',1.12,1.45,.12],[20.3,'#4a6da8','#d99c86',.66,.9,.05],[21.6,'#24406f','#5877a6',.42,.6,0],[24,'#24406f','#5877a6',.42,.6,0]];
let slid=false,off=[8,18],rest=[10,11,0,1,2].includes(+new Intl.DateTimeFormat('en-US',{timeZone:'America/Denver',month:'numeric'}).format(new Date)-1);const sky=()=>{const m=+tm.value,h=m/60;let i=0;while(K[i+1][0]<=h&&i<K.length-2)i++;const A=K[i],B=K[i+1],t=(h-A[0])/(B[0]-A[0]),n=k=>(A[k]+(B[k]-A[k])*t).toFixed(3),S=w.style;S.setProperty('--s1',mx(A[1],B[1],t));S.setProperty('--s2',mx(A[2],B[2],t));S.setProperty('--hb',n(3));S.setProperty('--hs',n(4));S.setProperty('--hr',n(5));S.setProperty('--sc',h<6||h>20.6?'#fff':'#1a1b1e');
// up behind the red hill, then over your right shoulder by lunch
const u=(h-6.3)/7;S.setProperty('--sx',26+u*76+'%');S.setProperty('--sy',92-Math.sin(Math.max(-.2,Math.min(1,u))*Math.PI/2)*110+'%');
const no=h>=off[0]&&h<off[1],s=`${Math.floor(h)%12||12}:${String(m%60).padStart(2,'0')} ${h<12?'am':'pm'}`,o=q('[data-now]');o.classList.toggle('no',no);o.children[0].textContent=s;o.classList.toggle('rest',rest);o.children[1].textContent=rest&&!slid?'Off till spring':(rest?'In season: ':'')+(no?'Leave it off':w.querySelector('[name=wtown]:checked').value==='parowan'?'Check your day':'OK on your day');tm.setAttribute('aria-valuetext',s+(rest?', off till spring. In season':'')+(no?', leave it off':', okay on your day'))};
const run=()=>{const t=v('wtown'),odd=v('wnum')==='odd',pw=t==='parowan';q('[data-num]').hidden=pw;const d=pw?[]:odd?[2,4,6]:[1,3,5],[a,b]=off=W[t].off;
q('[data-big]').textContent=(rest||w.dataset.r?'In season: ':'')+(pw?'':d.map(i=>DN[i]).join(', ')+'. ')+`Before ${ap(a)} or after ${ap(b)}.`+(pw?" Check the city for this year's days.":'');q('[data-days]').hidden=pw;q('[data-fine]').textContent=W[t].fine;
q('[data-days]').replaceChildren(...DN.map((n,i)=>{const e=document.createElement('span');e.textContent=n[0];if(d.includes(i))e.className='y';return e}));
const p=h=>h/24*100+'%';tm.style.setProperty('--track',`linear-gradient(90deg,var(--logo) ${p(a)},var(--ice) ${p(a)} ${p(b)},var(--logo) ${p(b)})`);sky()};
tm.addEventListener('input',()=>{slid=true;sky()});w.classList.toggle('rest',rest);w.addEventListener('change',run);run();const tip=()=>{const p=q('[data-month]').children[1];p.textContent=v('wtown')==='parowan'?p.dataset.t.replace(/ ?(Then a|A)bout every[^.]*\./g,''):p.dataset.t};w.addEventListener('change',tip);
const M=['Nothing to do. Enjoy it. Water off, good time to plan the yard.','Good month to plan. Get on the spring turn-on list.','Warm at noon, ice by morning. Hold off, or cover the backflow.','Nights still freeze. Turn it on slow, cover the backflow on cold nights, then walk every zone. About every 6 days, if it needs it.','Nights can still freeze, later by the airport than up in town. Then about every 4 days.','Brown patch? Check the head before you blame the grass. About every 3 days.','Hot one. Water early, not longer. About every 2 days, on the days your town allows.','Rained last night? Hit off. About every 3 days otherwise.','Book the blow-out. About every 6 days. Planting seed? Do it early in the month.','First freeze is usually October 13 in town, and already past by the airport. Not blown out yet? Text today.','One last mow, then leave it alone. Timer off.',"Lawn's asleep. Water off, good time to plan the yard."];
const m=+new Intl.DateTimeFormat('en-US',{timeZone:'America/Denver',month:'numeric'}).format(new Date)-1,c=q('[data-month]');c.children[0].textContent=['January','February','March','April','May','June','July','August','September','October','November','December'][m]+'.';c.children[1].dataset.t=c.children[1].textContent=M[m];tip();c.hidden=false}
// each problem shows a real one
if($('[data-prob]')){const P=[...document.querySelectorAll('[data-prob] picture')];document.querySelectorAll('.ac').forEach((a,i)=>a.querySelector('button').addEventListener('click',()=>P.forEach((p,k)=>p.classList.toggle('on',k===i&&k>0&&a.classList.contains('open')))))}
if($('[data-joke]')){const L=['What do you call a nervous sprinkler? A little on edge.','Why did the sprinkler get promoted? Great coverage.','Our valves have one job. We respect that.','I told a joke about digging. It was groundbreaking.','Backflow. The only thing in your yard that should not make a comeback.','Dirt jokes? We have a ton. Delivery is extra.','In Iron County the trees can\'t get enough iron. We don\'t make the rules.'];let i=-1;$('[data-joke]').addEventListener('click',e=>{i=(i+1)%L.length;const p=$('[data-jk]');p.textContent=L[i];if(!still.matches)p.animate([{opacity:0,translate:'0 12px'},{opacity:1,translate:'0 0'}],{duration:260,easing:'cubic-bezier(.23,1,.32,1)'});e.target.textContent='Another one'})}
// the blow-out band knows what month it is
if($('[data-season-h]')){const m=new Date().getMonth();if(m===10){$('[data-season-h]').textContent='Not blown out yet? Text today';}else if(m>=8&&m<=9);else if(m<3||m>4){$('[data-season-h]').textContent='Blow-outs in the fall, turn-ons in the spring';$('[data-season-p]').textContent='We push the water out with air before it freezes, then wake it back up slow and fix what winter broke. This photo is one of ours.'}else{$('[data-season-h]').textContent='Time to wake the sprinklers up';$('[data-season-p]').textContent='We turn the water on slow, walk every zone and fix what winter broke. In the fall we blow it all back out. This photo is one of ours.'}}
// pipe that fills as you read
document.querySelectorAll('.pipe').forEach(p=>{let on=false;const d=()=>{const r=p.getBoundingClientRect();p.style.setProperty('--p',clamp((innerHeight*.62-r.top)/r.height,0,1).toFixed(3))};new IntersectionObserver(e=>{on=e[0].isIntersecting;d()}).observe(p);addEventListener('scroll',()=>on&&requestAnimationFrame(d),{passive:true});d()});
const flag=(e,bad)=>{const w=e.closest('.f');if(!w)return;w.classList.toggle('bad',bad);e.setAttribute('aria-invalid',bad);let m=w.querySelector('.em');if(bad&&!m){m=document.createElement('p');m.className='em';m.id=e.id+'-e';m.textContent='We need this one.';w.append(m);e.setAttribute('aria-describedby',m.id)}else if(!bad&&m){m.remove();e.removeAttribute('aria-describedby')}};
const wrong=e=>!e.value.trim()?(e.required?e.type==='email'?'We need your email to write back.':'We need this one.':''):e.type==='email'?(/^\S+@\S+\.\S\S+$/.test(e.value.trim())?'':'That email looks off. Can you check it?'):e.type==='tel'&&e.value.replace(/\D/g,'').replace(/^1/,'').length<10||/^(\d)\1+$/.test(e.value.replace(/\D/g,''))?'That number looks off. Can you check it?':'';const need=fm=>{const bad=[...fm.querySelectorAll('[required],[type=email]')].filter(e=>{const m=wrong(e);flag(e,!!m);if(m){const p=e.closest('.f').querySelector('.em');if(p)p.textContent=m}return m});return bad[0]};
document.querySelectorAll('.fm [required],.fm [type=email]').forEach(e=>e.addEventListener('input',()=>e.value.trim()&&flag(e,false)));
// count taps on call and text buttons, and sent forms. No cookies.
const hit=n=>{try{window.goatcounter?.count({path:n,event:true})}catch{}};
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="tel:"],a[href^="sms:"]');if(a)hit(a.protocol==='tel:'?'tap-call':'tap-text')});
// launch: post to the host. No address set means preview, so nothing is sent.
const post=async(fm,sum,btn)=>{const u=document.body.dataset.form;if(!u)return true;btn.disabled=true;const old=btn.textContent;btn.textContent='Sending';let ok=false;try{fm.elements.summary.value=sum;const d=new FormData(fm);d.set('form-name',fm.getAttribute('name'));for(const[k,v]of[...d])if(v instanceof File){d.delete(k);if(v.size)d.append(k,await small(v),k+'.jpg')}const r=await fetch(u,{method:'POST',body:d});ok=r.ok}catch{}btn.disabled=false;btn.textContent=old;fm.querySelector('.fail')?.remove();if(ok)hit('form-'+fm.getAttribute('name'));else{const p=document.createElement('p');p.className='fail';p.setAttribute('role','alert');p.innerHTML='That didn\'t send. Nothing you typed is lost. Try again, or <a href="sms:+13854842546">text</a> or <a href="tel:+13854842546">call 801-831-1223</a>.';(btn.closest('.step')||btn).after(p);p.scrollIntoView({block:'nearest'})}return ok};
// phone photos are too big to post, so shrink them first
const small=async f=>{try{const b=await createImageBitmap(f),k=Math.min(1,1600/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=b.width*k;c.height=b.height*k;c.getContext('2d').drawImage(b,0,0,c.width,c.height);return await new Promise(r=>c.toBlob(x=>r(x||f),'image/jpeg',.8))}catch{return f}};
if($('#cf')){const cf=$('#cf');cf.addEventListener('submit',async e=>{e.preventDefault();const b=need(cf);if(b)return b.focus();if(!await post(cf,'Question from the website',cf.querySelector('[type=submit]')))return;const d=cf.querySelector('.done');cf.classList.add('gone-f');d.hidden=false;d.focus()});
}
if($('#bf')){const bf=$('#bf'),sts=[...bf.querySelectorAll('.st')],nx=$('#next'),bk=$('#back'),err=$('#berr'),pics={};let at=0;
const one=n=>bf.querySelector(`[name="${n}"]:checked`)?.value||'',val=i=>$('#'+i).value.trim();
const read=()=>{const is=[...bf.querySelectorAll('[name=issue]:checked')].map(x=>x.value);$('#b-e').required=$('#b-e').closest('.f').querySelector('label').classList[one('contact')==='Email'?'add':'remove']('must')||one('contact')==='Email'||[...bf.querySelectorAll('[data-l="Reach them by"] :checked')].some(x=>x.value==='Email');bf.querySelectorAll('[data-for]').forEach(d=>d.hidden=!d.dataset.for.split('|').some(x=>is.includes(x)));$('#now').hidden=one('soon')!=='Water is running right now';$('#now2').hidden=!(is.includes('Leak or high water bill')&&one('leak')==="Yes, it's running");
const w=+val('b-w'),h=+val('b-h'),sq=w>0&&h>0?`${w} x ${h} ft, about ${Math.round(w*h).toLocaleString('en-US')} sq ft`:'';$('#sq').textContent=sq&&'About '+Math.round(w*h).toLocaleString('en-US')+' square feet';
return{is,g:sts.map(s=>[s.querySelector('h2').textContent,[...s.querySelectorAll('[data-l]')].filter(d=>!d.closest('[hidden][data-for]')).map(d=>[d.dataset.l,d.dataset.l==='Size'?sq:d.matches('.f')?d.querySelector('input,textarea,select').value.trim():[...d.querySelectorAll(':checked')].map(x=>x.value).join(', ')]).filter(x=>x[1])])}};
const sheet=()=>{const{is,g}=read(),P=Object.entries(pics);document.querySelectorAll('.sheet').forEach(o=>{o.replaceChildren();const order=[1,0,2,3,4,5];for(const k of order){const[h,rows]=g[k];const ph=k===3&&P.length;if(!rows.length&&!ph)continue;const d=el('section');d.append(el('p',k===1?'Who and when':k===0?'The job':h,'sh'));if(rows.length){const l=el('dl');for(const[a,b]of rows){const q=el('div');q.append(el('dt',a),el('dd',b));l.append(q)}d.append(l)}if(ph){const f=el('div',null,'ph');for(const[a,u]of P){const b=el('figure'),m=new Image;m.src=u;m.alt=a;b.append(m,el('figcaption',a));f.append(b)}d.append(f)}o.append(d)}if(!o.children.length)o.append(el('p','Fills in as you answer.','mt'))});
const se=one('season'),job=is.map(x=>x==='Blow-out or spring turn-on'&&se?se==='Both, every year'?'Blow-out and turn-on, every year':se:x);const n=P.length,L=['New quote request',job.join(', ')];if(one('soon')==='Water is running right now')L.push('WATER IS RUNNING RIGHT NOW');else if(one('soon'))L.push('How soon: '+one('soon'));L.push([val('b-n'),val('b-p')].filter(Boolean).join(', '),[val('b-a'),val('b-t')].filter(Boolean).join(', '),`Full job sheet${n?` and ${n} photo${n>1?'s':''}`:''} in your email.`);$('#sms').replaceChildren(...L.filter(Boolean).map(x=>el('p',x)));$('#subj').textContent=['Quote: '+(job[0]||'New job'),val('b-n'),val('b-t')].filter(Boolean).join(', ')};
const step=(n,mv=true,hist=true)=>{at=n;if(mv&&hist)history.pushState({q:n},'');$('#now-send').hidden=n<1||n===5;sts.forEach((x,i)=>x.hidden=i!==n);$('#pn').textContent=n<2?`Step ${n+1} of 2`:`Extra ${n-1} of 4. Skip any of it.`;$('#pb').style.transform=`scaleX(${n<2?(n+1)/2:(n-1)/4})`;bf.classList.toggle('canend',n>0&&n<5);bk.hidden=!n;nx.textContent=n===5?'Send it to Korey':n?'Add more details':'Next';err.textContent='';if(mv){bf.scrollIntoView({block:'start',behavior:'instant'});sts[n].querySelector('h2').focus({preventScroll:true})}};
// a reload keeps what they typed, on this phone only, until it's sent
const KEEP='quote';try{const o=JSON.parse(sessionStorage.getItem(KEEP)||'{}');for(const e of bf.elements)if(e.name||e.id){const k=e.name||e.id;if(e.type==='checkbox'||e.type==='radio'){if(o[k]?.includes?.(e.value))e.checked=true}else if(e.type!=='file'&&e.type!=='hidden'&&e.type!=='submit'&&e.type!=='button'&&o[k])e.value=o[k]}}catch{}
const keep=()=>{const o={};for(const e of bf.elements){const k=e.name||e.id;if(!k||['file','hidden','submit','button'].includes(e.type))continue;if(e.type==='checkbox'||e.type==='radio'){if(e.checked)(o[k]||=[]).push(e.value)}else if(e.value)o[k]=e.value}try{sessionStorage.setItem(KEEP,JSON.stringify(o))}catch{}};
bf.addEventListener('input',()=>{sheet();keep();err.textContent=''});sheet();step(0,false);
bk.addEventListener('click',()=>history.back());if(history.state?.q&&bf.querySelector('[name=issue]:checked'))step(history.state.q,false);else history.replaceState({q:0},'');addEventListener('pageshow',()=>sheet());addEventListener('popstate',e=>{if(document.body.classList.contains('sent'))return history.back();const q=e.state?.q||0;if(q!==at)step(q,true,false)});let quick=false;$('#now-send').addEventListener('click',()=>{quick=true;bf.requestSubmit();quick=false});
bf.addEventListener('submit',async e=>{e.preventDefault();if(!bf.querySelector('[name=issue]:checked')){if(at)step(0);err.textContent='Pick at least one.';return bf.querySelector('[name=issue]').focus({preventScroll:true})}const fast=quick;if(at<5&&!fast){const m=need(sts[at]);if(m){err.textContent='We need the ones marked above to get back to you.';return m.focus()}return step(at+1)}const b=need(bf);if(b){err.textContent='We need the ones marked in red to get back to you.';return b.focus()}sheet();if(!await post(bf,read().g.map(([h,r])=>r.length?h+'\n'+r.map(x=>x.join(': ')).join('\n'):'').filter(Boolean).join('\n\n'),nx))return;try{sessionStorage.removeItem(KEEP);sessionStorage.setItem('who',JSON.stringify([val('b-n'),val('b-p'),val('b-a'),val('b-t')]))}catch{}document.body.classList.add('sent');$('#hq').textContent="That's it";$('#out').hidden=false;scrollTo({top:0,behavior:'instant'});$('#out').focus({preventScroll:true})});
bf.querySelectorAll('.slot input').forEach(i=>i.addEventListener('change',()=>{const f=i.files[0],k=i.dataset.k,s=i.parentNode;if(pics[k])URL.revokeObjectURL(pics[k]);delete pics[k];s.querySelector('img')?.remove();if(f&&f.type.startsWith('image/')){pics[k]=URL.createObjectURL(f);const m=new Image;m.src=pics[k];m.alt='';s.append(m)}s.classList.toggle('has',!!pics[k]);sheet()}));
}
if($('#kf')){try{const w=JSON.parse(sessionStorage.getItem('who')||'[]');['k-n','k-p','k-a'].forEach((i,k)=>w[k]&&($('#'+i).value=w[k]));const o=[...$('#k-t').options].find(o=>o.text.toLowerCase()===(w[3]||'').trim().toLowerCase());if(o)$('#k-t').value=o.value}catch{}const kf=$('#kf'),kv=n=>kf.querySelector(`[name=${n}]:checked`)?.value;
{const pick=(n,v,h)=>{const l=el('label'),i=el('input'),e=el('span');i.type='radio';i.name=n;i.value=v;h.forEach((x,k)=>e.append(el(k?'b':'i',x)));l.append(i,e);return l};
const d=new Date;d.setDate(d.getDate()+1);const F=o=>new Intl.DateTimeFormat('en-US',o).format(d);let c=0;while(c<8){d.setDate(d.getDate()+1);if(d.getDay()%6===0||d.getMonth()===0&&d.getDate()===1)continue;c++;$('#days').append(pick('day',F({weekday:'long',month:'long',day:'numeric'}),[F({weekday:'short'}),F({month:'short',day:'numeric'})]))}
for(const x of['8:00 am','10:00 am','1:00 pm','3:30 pm'])$('#times').append(pick('time',x,[x]))}
kf.addEventListener('change',()=>{for(const[n,i]of[['day','#tw'],['time','#ww']])if(kv(n)&&$(i).hidden){const d=$(i);d.hidden=false;if(d.getBoundingClientRect().top>innerHeight*.45)scrollBy({top:d.getBoundingClientRect().top-100,behavior:still.matches?'instant':'smooth'})}if(kv('day')&&kv('time'))$('#kb').textContent=`Ask for ${kv('day').split(',')[0]} at ${kv('time')}`});
kf.addEventListener('submit',async e=>{e.preventDefault();const b=need(kf);if(b)return b.focus();if(!await post(kf,`${kv('day')} at ${kv('time')}`,$('#kb')))return;$('#kwhen').textContent=`You asked for ${kv('day')} at ${kv('time')}.`;const d=$('#kdone');$('#ww').after(d);kf.classList.add('gone-f');d.hidden=false;d.focus();d.scrollIntoView({block:'center',behavior:'instant'})});
}
})();
(() => {
  const ZOOM = 3;
  const JOBS = {
    manifold: { alt: 'Three irrigation valves on a grey manifold, set over gravel in an open trench' },
    backflow: {
      alt: 'Brass backflow preventer with blue shutoff handles, joined to white pipe above river rock',
      stops: [
        [.855, .171, 'Brass backflow preventer', ''],
        [.57, .218, 'A shutoff you can reach', ''],
        [.497, .414, 'Hose tap off the same line', '']
      ]
    }
  };

  const root = document.querySelector('[data-inspect]');
  if (!root) return;
  const $ = s => root.querySelector(s);
  const stage = $('[data-stage]'), photo = $('[data-photo]'), lens = $('[data-lens]'),
        big = $('[data-lens-img]'), live = $('[data-live]');
  const stops = [...root.querySelectorAll('[data-stops] button')];
  const jobs = [...root.querySelectorAll('[data-jobs] button')];
  const still = matchMedia('(prefers-reduced-motion: reduce)');

  JOBS.manifold.stops = stops.map(b =>
    [+b.dataset.x, +b.dataset.y, b.children[0].textContent, '']);

  let W = 0, H = 0, R = 0, near = false, job = 'manifold', raf = 0, last = 0, drag = null, swap = 0;
  // positions are fractions of the photo, so a resize never moves the lens off its subject
  const pos = { x: .5, y: .5 }, vel = { x: 0, y: 0 }, goal = { x: .5, y: .5 };
  let stiff = 130, damp = 21, lift = 1, liftGoal = 1;

  const clamp = (v, r) => Math.min(1 - r, Math.max(r, v));
  const aim = (x, y, k, c) => {
    goal.x = clamp(x, (innerWidth < 981 ? Math.max(R / ZOOM, R - 16) : R * .94) / W); goal.y = clamp(y, R / ZOOM / H);
    stiff = k; damp = c;
    if (still.matches) { pos.x = goal.x; pos.y = goal.y; vel.x = vel.y = 0; draw(); }
    else wake();
  };

  function draw() {
    lens.style.transform = `translate3d(${pos.x * W}px,${pos.y * H}px,0) scale(${lift})`;
    big.style.transform = `translate3d(${R - pos.x * W * ZOOM}px,${R - pos.y * H * ZOOM}px,0)`;
  }
  function wake() { if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } }
  function tick(now) {
    let left = Math.min(.05, (now - last) / 1000); last = now;
    while (left > 0) {
      const dt = Math.min(left, 1 / 240); left -= dt;
      for (const a of ['x', 'y']) {
        vel[a] += ((goal[a] - pos[a]) * stiff - vel[a] * damp) * dt;
        pos[a] += vel[a] * dt;
      }
      lift += (liftGoal - lift) * (1 - Math.exp(-18 * dt));
    }
    const rest = Math.hypot(goal.x - pos.x, goal.y - pos.y) < 2e-4 &&
                 Math.hypot(vel.x, vel.y) < 2e-3 && Math.abs(lift - liftGoal) < 1e-3;
    if (rest) { pos.x = goal.x; pos.y = goal.y; vel.x = vel.y = 0; lift = liftGoal; }
    draw();
    raf = rest ? 0 : requestAnimationFrame(tick);
  }

  function measure() {
    W = stage.clientWidth; H = stage.clientHeight; R = lens.offsetWidth / 2;
    big.style.width = W * ZOOM + 'px'; big.style.height = H * ZOOM + 'px';
    draw();
  }

  const mark = i => stops.forEach((b, n) => n === i ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'));
  function visit(i, say) {
    const [x, y, title] = JOBS[job].stops[i];
    mark(i); aim(x, y, 130, 21);
    if (say) live.textContent = title;
  }

  async function sharpen() {
    const name = job, hi = new Image();
    hi.src = `img/${name}-lens.webp`;
    try { await hi.decode(); } catch { return; }
    if (name === job) big.src = hi.src;
  }

  async function show(name) {
    if (name === job && !swap) return;
    const turn = ++swap;
    const next = new Image(); next.src = `img/${name}.webp`;
    try { await next.decode(); } catch { return; }
    if (turn !== swap) return;
    swap = 0; job = name;
    photo.src = big.src = next.src; if (!still.matches) photo.animate([{ opacity: .25 }, { opacity: 1 }], { duration: 180, easing: 'cubic-bezier(.23,1,.32,1)' }); photo.alt = JOBS[name].alt;
    stops.forEach((b, i) => {
      b.children[0].textContent = JOBS[name].stops[i][2];
    });
    jobs.forEach(b => b.setAttribute('aria-pressed', b.dataset.job === name));
    visit(0); live.textContent = JOBS[name].alt;
    if (near) sharpen();
  }

  const at = e => { const r = stage.getBoundingClientRect(); return [(e.clientX - r.left) / W, (e.clientY - r.top) / H]; };

  stage.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse' || drag) return;
    mark(-1); aim(...at(e), 700, 50); pos.x = goal.x; pos.y = goal.y; vel.x = vel.y = 0; draw();
  });
  // tap anywhere on the photo and the lens comes to you; the page still scrolls normally
  photo.addEventListener('click', e => { mark(-1); aim(...at(e), 220, 27); });

  lens.addEventListener('pointerdown', e => {
    if (e.pointerType === 'mouse') return;
    const [x, y] = at(e);
    drag = { id: e.pointerId, dx: pos.x - x, dy: pos.y - y, sx: e.clientX, sy: e.clientY, up: false };
    lens.setPointerCapture(e.pointerId);
    liftGoal = still.matches ? 1 : 1.05; mark(-1); wake();
  });
  lens.addEventListener('pointermove', e => {
    if (!drag || e.pointerId !== drag.id) return;
    if (!drag.up) {
      if (Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) < 4) return;
      drag.up = true;
      if (e.pointerType === 'touch') drag.dy = Math.min(drag.dy, -R * .8 / H); // keep the glass above the finger
    }
    const [x, y] = at(e);
    aim(x + drag.dx, y + drag.dy, 900, 56); if (e.pointerType !== 'touch' || drag.dy !== drag.dy0) { drag.dy0 = drag.dy; } pos.x = goal.x; pos.y += (goal.y - pos.y) * .6; vel.x = vel.y = 0; draw();
  });
  const drop = e => {
    if (!drag || e.pointerId !== drag.id) return;
    drag = null; liftGoal = 1;
    aim(goal.x + vel.x * .12, goal.y + vel.y * .12, 160, 22);
  };
  lens.addEventListener('touchmove', e => { if (e.cancelable) e.preventDefault(); }, { passive: false });
  lens.addEventListener('pointerup', drop);
  lens.addEventListener('pointercancel', drop);

  lens.addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const step = (e.shiftKey ? 90 : 24) / W, up = step * W / H;
    const d = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -up], ArrowDown: [0, up] }[e.key];
    if (d) { e.preventDefault(); mark(-1); aim(goal.x + d[0], goal.y + d[1], 260, 30); }
    else if (stops[e.key - 1]) { e.preventDefault(); visit(e.key - 1, true); }
  });

  stops.forEach((b, i) => b.addEventListener('click', () => visit(i, true)));
  jobs.forEach(b => b.addEventListener('click', () => show(b.dataset.job)));

  big.src = photo.currentSrc || photo.src;
  lens.hidden = false;
  root.classList.add('is-live');
  measure();
  [pos.x, pos.y] = JOBS.manifold.stops[0]; goal.x = pos.x; goal.y = pos.y; mark(0); draw();
  new ResizeObserver(measure).observe(stage);
  new IntersectionObserver((en, io) => {
    if (en.some(x => x.isIntersecting)) { io.disconnect(); near = true; sharpen(); }
  }, { rootMargin: '400px' }).observe(stage);
})();

/* lawn rebate: a yard from above, drawn to scale, turning from lawn into rock and plants */
(()=>{const b=document.querySelector('[data-reb]');if(!b)return;const r=b.querySelector('[data-r]'),c=b.querySelector('canvas'),x=c.getContext('2d'),W=1200,H=800,ft=b.querySelector('[data-ft]'),us=b.querySelector('[data-usd]');
let sd=7;const rnd=()=>(sd=sd*16807%2147483647)/2147483647,load=s=>new Promise(k=>{const i=new Image;i.onload=()=>k(i);i.onerror=()=>k(null);i.src=s});
const pebble=[],plants=[];for(let i=0;i<9000;i++)pebble.push([rnd()*W,rnd()*H,1.5+rnd()*4,rnd()]);
for(let i=0;i<900&&plants.length<64;i++){const p=[40+rnd()*(W-80),40+rnd()*(H-80),20+rnd()*26,rnd(),rnd()*6];if(plants.every(q=>Math.hypot(q[0]-p[0],q[1]-p[1])>q[2]+p[2]+26))plants.push(p)}
const rock=document.createElement('canvas');rock.width=W;rock.height=H;{const g=rock.getContext('2d');g.fillStyle='#b9a596';g.fillRect(0,0,W,H);for(const[a,d,s,t]of pebble){g.fillStyle=t<.3?'#a58d7c':t<.6?'#cbbcb0':t<.85?'#d9cec5':'#9b6a55';g.beginPath();g.ellipse(a,d,s*1.25,s,t*6,0,7);g.fill()}
for(const[a,d,s,t,o]of plants){g.fillStyle='rgba(40,28,20,.32)';g.beginPath();g.ellipse(a+s*.35,d+s*.4,s*1.05,s*.95,0,0,7);g.fill();const pal=t<.4?['#7d8f79','#9db098','#b9c8b2']:t<.7?['#8a7a1e','#d9a914','#f2c637']:t<.85?['#5e3a63','#8d5f95','#b48abb']:['#2f5a35','#4d7f4d','#74a266'];for(let k=0;k<70;k++){const q=k/70,an=o+k*2.4,l=s*Math.sqrt(1-q*.92);g.strokeStyle=pal[k<26?0:k<52?1:2];g.lineWidth=3;g.lineCap='round';g.beginPath();g.moveTo(a+Math.cos(an)*l*.3,d+Math.sin(an)*l*.3);g.lineTo(a+Math.cos(an)*l,d+Math.sin(an)*l);g.stroke()}}}
let lawn=null,cur=0,to=0,raf=0;const max=6000;
function draw(){x.clearRect(0,0,W,H);x.fillStyle='#6f8f2c';x.fillRect(0,0,W,H);if(lawn)x.drawImage(lawn,0,0,W,H);const w=W*cur/max;x.save();x.beginPath();x.moveTo(0,0);x.lineTo(w,0);for(let y=0;y<=H;y+=16)x.lineTo(w+Math.sin(y/92)*26*Math.min(1,(max-cur)/500),y);x.lineTo(0,H);x.closePath();x.clip();x.drawImage(rock,0,0);x.restore();if(cur<max-10){x.strokeStyle='#e9e3da';x.lineWidth=12;x.beginPath();for(let y=0;y<=H;y+=16){const u=w+Math.sin(y/92)*26*Math.min(1,(max-cur)/500);y?x.lineTo(u,y):x.moveTo(u,y)}x.stroke();x.strokeStyle='rgba(30,20,10,.25)';x.lineWidth=3;x.stroke()}}
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,step=()=>{cur+=(to-cur)*.22;if(Math.abs(to-cur)<2){cur=to;raf=0}draw();if(cur!==to)raf=requestAnimationFrame(step)};
const set=()=>{to=+r.value;ft.textContent=to.toLocaleString('en-US');us.textContent='$'+(to*2).toLocaleString('en-US');r.setAttribute('aria-valuetext',to+' square feet, up to '+to*2+' dollars');if(still){cur=to;draw()}else if(!raf)raf=requestAnimationFrame(step)};
r.addEventListener('input',set);set();load('img/game/lawn.webp').then(i=>{lawn=i;draw()})})();
