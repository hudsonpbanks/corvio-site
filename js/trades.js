// Pick a trade: swaps the example job pages and the text we start for you. /home-services/#plumbing opens on plumbing.
(()=>{
const d=document,s=d.querySelector('[data-trades]');if(!s)return;
const pick=s.querySelector('.pick'),B=[...pick.children],G=[...s.querySelectorAll('[data-trade]')],say=s.querySelector('[role=status]'),hi=d.querySelector('[data-hi]'),sms=d.querySelector('[data-sms]');
const run={hvac:'an HVAC company',plumbing:'a plumbing company',electrical:'an electrical company',cleaning:'a cleaning company'};
const show=id=>{B.forEach(b=>b.setAttribute('aria-pressed',b.dataset.pick===id));G.forEach(g=>g.classList.toggle('now',g.dataset.trade===id))};
const choose=id=>{show(id);
const line=`Hi, we run ${run[id]} and need a website.`;hi.textContent=line;
sms.href='sms:+13854842546?&body='+encodeURIComponent(line+'\nJobs we do: \nCities we cover: \nBusiness name: ')};
pick.hidden=false;s.classList.add('on');
const byHash=()=>{const id=location.hash.slice(1);if(!run[id])return false;choose(id);return true};
if(!byHash())show('hvac'); // the text stays general until someone picks
addEventListener('hashchange',byHash);
pick.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
s.classList.toggle('keys',!e.detail); // no motion when it came from the keyboard
choose(b.dataset.pick);say.textContent='Example pages for '+b.textContent+': '+[...s.querySelectorAll('.now li')].map(x=>x.textContent).join(', ')+'.'});
})();
