// Builds the message on the page. Nothing is stored or sent from here.
(()=>{
const d=document,f=d.getElementById('msg');if(!f)return;
const bub=d.getElementById('bub'),say=d.querySelector('.say'),TEL='+13854842546',E=f.elements;
const why={name:"Add your name so we know who's texting.",biz:'Add your business and city, like Main Street Plumbing, Provo.',bad:"Tell us one thing that's not working. One line is plenty."};
const v=n=>E[n].value.trim().replace(/[ \t]+/g,' ');
const parts=()=>{const p=["Hi Hudson and Cade, I'm ",['name','your name'],'. My business is ',['biz','business and city'],'.'];
if(v('site'))p.push(' My website is ',['site',''],'.');p.push("\n\nWhat's not working: ",['bad','a line or two']);return p};
const text=()=>parts().map(p=>Array.isArray(p)?v(p[0]):p).join('');
const draw=()=>{bub.replaceChildren(...parts().map(p=>{if(!Array.isArray(p))return p;if(v(p[0]))return v(p[0]);const i=d.createElement('i');i.textContent=p[1];return i}))};
let tried=false;
const check=n=>{const bad=!v(n);E[n].setAttribute('aria-invalid',bad);d.getElementById('e-'+n).textContent=bad?why[n]:'';return !bad};
f.addEventListener('input',e=>{draw();say.textContent='';if(tried&&why[e.target.name])check(e.target.name)});
const copy=async()=>{try{await navigator.clipboard.writeText(text());say.textContent='Copied. Paste it into a text to (385) 484-2546.'}
catch{const s=getSelection();s.selectAllChildren(bub);bub.focus();say.textContent="Your browser wouldn't let us copy it. The message is selected, so copy it from there."}};
f.addEventListener('submit',e=>{e.preventDefault();tried=true;
const wrong=Object.keys(why).filter(n=>!check(n));
if(wrong.length){say.textContent='';E[wrong[0]].focus();return}
const go=e.submitter?.dataset.go||'sms';
if(go==='copy')return copy();
const body=encodeURIComponent(text());
if(go==='mail')location.href=`mailto:${e.submitter.dataset.mail}?subject=${encodeURIComponent('Website help: '+v('biz'))}&body=${body}`;
else location.href=`sms:${TEL}?&body=${body}`; // "?&" is read by both iOS and Android
setTimeout(()=>{if(d.visibilityState==='visible'&&d.hasFocus())say.textContent=go==='mail'?"Didn't open? Copy the message and paste it into an email.":"Didn't open? Some computers can't send texts. Copy the message and text it to (385) 484-2546 from your phone."},1500)});
draw();
})();
