const $=i=>document.getElementById(i);
const star='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 0c.7 5 2.900 7.300 8 8-5.100.700-7.300 3-8 8-.700-5-2.900-7.300-8-8 5.100-.700 7.300-3 8-8z"/></svg>';
const plus='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 3v10M3 8h10"/></svg>';
const rooms=[['bathroom','Bathroom','Bathroom counter and floor covered in bottles and trash','the same bathroom, clean'],['kitchen','Kitchen','Kitchen with a dull, dirty floor','the same kitchen with a shining floor'],['bedroom','Bedroom','Bedroom with an unmade bed and clutter on the rug','the same bedroom with the bed made'],['stove','Stove','Stove top with crumbs and grease','the same stove, wiped clean']];
const extra=['Living room','Fridge','Cabinets','Baseboards','The whole house'];
const kinds=[['Standard clean','a standard clean'],['Deep clean','a deep clean'],['Move-in or move-out','a move-in or move-out clean'],['Airbnb turnover','an Airbnb turnover'],['Regular cleaning','regular cleaning'],['Office or business','my business cleaned']];
const towns=['Peachtree City','Fayetteville','Newnan','Tyrone','Fairburn','Palmetto','Union City','College Park','Somewhere else'];
const picked=new Set();
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
$('rooms').innerHTML=rooms.map(([k,n,b,a])=>`<button type="button" class="room" data-r="${n.toLowerCase()}" aria-pressed="false" aria-label="${n}. ${b}."><img src="img/${k}-before.webp" alt="" width="720" height="900"><img class="after" src="img/${k}-after.webp" alt="" width="720" height="900"><span class="edge"></span><span class="tag">${plus}<span>${n}</span></span></button>`).join('');
$('extra').innerHTML=extra.map(n=>`<label><input type="checkbox" value="${n.toLowerCase()}"><span>${n}</span></label>`).join('');
$('kind').innerHTML=kinds.map(([n,m])=>`<label><input type="radio" name="kind" value="${m}"><i></i><b>${n}</b></label>`).join('');
$('town').innerHTML=towns.map(n=>`<label><input type="radio" name="town" value="${n}"><span>${n}</span></label>`).join('');
let dh='<label><input type="radio" name="day" value="any"><span>Any day works</span></label>';
for(let i=1;i<=14;i++){const d=new Date();d.setDate(d.getDate()+i);const o=x=>d.toLocaleDateString('en-US',x);
 dh+=`<label><input type="radio" name="day" value="${o({weekday:'long',month:'long',day:'numeric'})}"><span>${o({weekday:'short'})}<b>${d.getDate()}</b>${o({month:'short'})}</span></label>`}
$('day').innerHTML=dh;
const list=a=>a.length<3?a.join(' and '):a.slice(0,-1).join(', ')+' and '+a[a.length-1];
const val=n=>document.querySelector(`input[name=${n}]:checked`)?.value;
function all(){const a=[...picked,...[...document.querySelectorAll('#extra input:checked')].map(x=>x.value)];return a}
function draw(){
 const a=all(),k=val('kind'),t=val('town'),d=val('day'),n=$('name').value.trim(),p=$('phone').value.trim(),o=$('note').value.trim();
 const m=s=>`<mark>${esc(s)}</mark>`;let h='';
 if(!a.length&&!k&&!t&&!d&&!n&&!p&&!o)h='<p class="blank">Hi! I need some cleaning done...</p>';
 else{
  const w=a.map(x=>x=='the whole house'?x:'the '+x);
  h=`<p>Hi${n?`, it's ${m(n)}`:''}! I'd like ${k?m(k):'a clean'}${t?t=='Somewhere else'?`. I'm ${m('outside your usual towns')}`:` in ${m(t)}`:''}.</p>`;
  if(a.length)h+=`<p>${a.length>1||/s$/.test(a[0])?'These need':'This needs'} it most: ${m(list(w))}.</p>`;
  if(d)h+=`<p>${d=='any'?m('Any day')+' works for me.':`Is ${m(d)} open?`}</p>`;
  if(o)h+=`<p>${esc(o)}</p>`;
  if(p)h+=`<p>You can reach me at ${m(p)}.</p>`;
 }
 $('bubble').innerHTML=h;
 const c=a.length;$('barText').textContent=c?`${c} ${c>1?'things':'thing'} picked`:'';
 bar();
}
let seen=false;
function bar(){$('bar').hidden=seen||!all().length}
new IntersectionObserver(e=>{seen=e[0].isIntersecting;bar()}).observe($('msg'));
$('rooms').addEventListener('click',e=>{const b=e.target.closest('.room');if(!b)return;const on=b.getAttribute('aria-pressed')!='true',i=[...b.parentNode.children].indexOf(b),r=rooms[i];
 b.setAttribute('aria-pressed',on);b.setAttribute('aria-label',`${r[1]}. ${on?'Picked. Now showing '+r[3]:r[2]}.`);
 b.querySelector('.tag').innerHTML=(on?star:plus)+`<span>${r[1]}</span>`;
 on?picked.add(b.dataset.r):picked.delete(b.dataset.r);draw()});
$('f').addEventListener('input',draw);
$('f').addEventListener('submit',e=>{e.preventDefault();
 const miss=[];if(!all().length&&!val('kind'))miss.push(['pick something to clean',document.querySelector('.room')]);
 if(!val('town'))miss.push(['pick your town',document.querySelector('[name=town]')]);
 if(!$('name').value.trim())miss.push(['add your name',$('name')]);
 if($('phone').value.replace(/\D/g,'').length<10)miss.push(['add your phone number with the area code',$('phone')]);
 if(miss.length){const t='Almost there. Please '+list(miss.map(x=>x[0]))+'.';const sec=miss[0][1].closest('.step,section');sec.querySelector('h1,h2,legend').after($('err'));$('err').textContent=t;miss[0][1].focus({preventScroll:true});sec.scrollIntoView({block:'start'});return}
 $('err').textContent='';$('send').hidden=true;$('hint').textContent='This is what the owner would get.';$('done').hidden=false;$('done').focus({preventScroll:true})});
$('again').addEventListener('click',()=>{location.hash='';location.reload()});
if('scrollRestoration'in history)history.scrollRestoration='manual';
draw();
