// Everything stays on the page. Nothing is stored or sent from here.
(()=>{
const d=document,$=i=>d.getElementById(i),f=$('ck');if(!f)return;
const name=$('ck-name'),town=$('ck-town'),err=$('ck-e'),end=$('result'),head=$('ck-r'),say=end.querySelector('.say'),st=[...d.querySelectorAll('.st')],TEL='+13854842546';
const v=e=>e.value.trim().replace(/\s+/g,' '),pick=s=>s.querySelector('input:checked')?.value;
const NOSITE={fix:'Get a website',how:"One page can do it: what you do, where, photos of your work, and a number people can tap. Put it in your own name so it's always yours."};
let shown=false;
const query=()=>[v(name),v(town)].filter(Boolean).join(' ');
const names=()=>{$('who').textContent=v(name)||'you';$('look').href='https://www.google.com/search'+(v(name)?'?q='+encodeURIComponent(query()):'');
if(v(name)){name.removeAttribute('aria-invalid');err.textContent=''}};
const live=()=>st.filter(s=>!s.classList.contains('off'));
const bad=()=>live().filter(s=>pick(s)!=='yes').map(s=>pick(s)==='none'?NOSITE:{fix:s.dataset.fix,how:s.dataset.how});
const list=()=>`Hi Hudson and Cade, I did your checkup${v(name)?` for ${query()}`:''}.\n\n`+(bad().length?'What I need to fix:\n'+bad().map((b,i)=>`${i+1}. ${b.fix}`).join('\n')+'\n\nCan you take a look?':'Everything came back yes. Can you take a look and tell me what I missed?');
const finish=()=>{
const L=live(),done=L.every(pick);end.hidden=!done;if(!done){shown=false;return}
const b=bad(),n=b.length,none=pick(st.find(s=>s.dataset.k==='open'))==='none';
$('verdict').textContent=!n?'Calling them right now.':n===1&&!none?'Yeah. Took me a minute, but yeah.':n===2&&!none?"Maybe. I'm looking at one more place first.":'I went with somebody else.';
head.textContent=!n?'Nothing to fix. Nice work.':n===1?'Fix this one thing.':'Fix these, in this order.';
$('fixes').replaceChildren(...b.map(x=>{const li=d.createElement('li'),h=d.createElement('h3'),p=d.createElement('p');h.textContent=x.fix;p.textContent=x.how;li.append(h,p);return li}));
$('send').textContent=n?'Text us this list':'Text us anyway';
$('send').href=`sms:${TEL}?&body=${encodeURIComponent(list())}`; // "?&" is read by both iOS and Android
$('after').textContent=n?"You can do most of these yourself. If you'd rather not, we'll do our own checkup for free and tell you what we'd start with.":'Now hand your phone to somebody who has never seen your site, and watch what they do.';
say.textContent='';
if(!shown){shown=true;end.scrollIntoView({block:'start'});head.focus({preventScroll:true})}};
name.addEventListener('input',()=>{names();finish()});town.addEventListener('input',()=>{names();finish()});
$('look').addEventListener('click',e=>{if(v(name))return;e.preventDefault();name.setAttribute('aria-invalid','true');err.textContent='Type your business name first, so we know what to search.';name.focus()});
f.addEventListener('submit',e=>e.preventDefault());
f.addEventListener('change',e=>{const s=e.target.closest('.st');if(!s)return;const a=pick(s);
s.querySelector('.msg').textContent=a==='yes'?s.dataset.yes:a==='none'?"They don't have a website. That's weird.":s.dataset.no;
if(s.dataset.k==='open')st.forEach(x=>{if('site'in x.dataset)x.classList.toggle('off',a==='none')});
finish()});
$('send').addEventListener('click',()=>setTimeout(()=>{if(d.visibilityState==='visible'&&d.hasFocus())say.textContent="Didn't open? Some computers can't send texts. Copy the list and text it to (385) 484-2546 from your phone."},1500));
$('copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(list());say.textContent='Copied. Paste it into a text to (385) 484-2546.'}catch{say.textContent="Your browser wouldn't let us copy it. Text us at (385) 484-2546 and tell us the first thing on your list."}});
names();
})();
