// The cut-open valve and backflow preventer: short videos, played on a tap.
(()=>{const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.querySelectorAll('[data-toy]').forEach(t=>{const d=t.dataset.toy,im=t.querySelector('img'),say=t.querySelector('[data-say]'),on=t.querySelector('[data-on]'),gr=t.querySelector('[data-grit]');t.querySelector('canvas')?.remove();const poster=im,S=player(t.querySelector('.toy-s'),im),u=s=>`film/c/${d}/${s}.mp4`;let seen=false,begun=false,tok=0,hurry=false,shown=0;
// notes: words that change at a given moment, counted in 24ths of a second of the real thing
const play=async(s,{loop=false,rate=1,notes={}}={})=>{const k=++tok;begun=true;if(d==='valve')setTimeout(()=>{if(k===tok)lift({open:1,run:1,close:0,grit:.32,leak:.32}[s])},still?0:{open:1400,close:2600,grit:1500}[s]||0);
const all=()=>Object.values(notes).forEach(n=>say.textContent=n);if(still){all();await S.still(`film/c/${d}/${s}.jpg`);poster.classList.add('off');return k===tok}
let said=-1,hold_=0;const r=await S.play(u(s),{loop,tick:c=>{poster.classList.add('off');const v=S.v;if(hold_&&v){if(performance.now()<hold_&&!hurry)return;hold_=0;if(!v.ended)v.play().catch(()=>{});return}for(const n in notes)if(+n<=c*24*rate&&+n>said){const first=said<0;if(!first&&v&&!hurry){const w=say.textContent.split(' ').length,need=Math.max(1300,w*230),left=need-(performance.now()-shown);if(left>60){hold_=performance.now()+left;v.pause();return}}said=+n;say.textContent=notes[n];shown=performance.now();break}}});if(r==='gone'||k!==tok)return false;if(!r){all();await S.still(`film/c/${d}/${s}.jpg`)}poster.classList.add('off');return k===tok};
const hold=s=>still?0:play(s,{loop:true});
new IntersectionObserver(e=>{const was=seen;seen=e[0].isIntersecting;S.seen(seen);if(seen&&!was&&!begun){if(d==='pvb')hold('flow');else if(!still)S.get(u('open')).then(()=>S.get(u('run'))).catch(()=>{})}},{rootMargin:'250px'}).observe(t);
const lift=k=>{t.querySelector('[data-disc]')?.setAttribute('transform',`translate(0,${-34*k})`);const l=t.querySelector('[data-l="1"]');if(l)l.style.top=27-4.53*k+'%'};const press=(b,o)=>{b.disabled=false;b.textContent=o};
// One move at a time. A tap in the middle hurries the move that's on, then the next one starts from where it ends, so nothing jumps.
let cur=d==='valve'?'shut':'flow',goal=cur,busy=false;const T={
open:{rate:.55,notes:{0:'The timer sends a little power up the wire.',6:'It lifts a plunger off a tiny door. That is all the power does.',13:'The water on top sneaks out through that door.',22:'Now the water below wins. The disc lifts and the sprinklers come on.'}},
close:{rate:.55,notes:{0:'Power off. The plunger drops and the tiny door shuts.',12:'Water fills up on top of the disc again, slowly.',36:'Enough push on top now. The disc settles down and it is shut.'}},
grit:{rate:.5,notes:{0:'Say the timer turns off, like normal.',10:'But a bit of grit washed in and got stuck under the disc.',24:'It can\'t close all the way, so a little water keeps running. The timer thinks it is off.'}},
drop:{rate:.5,notes:{0:'The city side loses its push.',5:'The lower check snaps shut, so nothing can go back down.',10:'The top falls open and lets air in. Air breaks the pull.',18:'Water in the pipe drains to the yard, not to your kitchen. A little stays in the bottom, and that is the part that freezes.'}},
back:{rate:.5,notes:{0:'Water comes back up and pushes the check open.',14:'It fills the inside and pops the top shut. Sometimes it spits a little right here. That is normal.',22:'Back to a normal day.'}}};
const IDLE={open:'run',grit:'leak',flow:'flow',air:'air'};
const next=()=>d==='pvb'?(cur==='flow'?['drop','air']:['back','flow']):cur==='shut'?['open','open']:cur==='open'?goal==='grit'?['grit','grit']:['close','shut']:null;
const work=async()=>{if(busy){hurry=true;const v=S.v;if(v&&!v.loop){v.playbackRate=2.2;v.play().catch(()=>{})}return}busy=true;while(cur!==goal){const n=next();if(!n){lift(0);await S.still('film/c/valve/close.jpg');cur='shut';continue}
const way=goal==='grit'&&cur==='shut'?{notes:{0:'First it opens, like normal.'},rate:.55}:T[n[0]];hurry=false;await play(n[0],way);cur=n[1]}busy=false;if(d==='valve')gr.hidden=cur==='open';if(IDLE[cur])hold(IDLE[cur])};
if(d==='valve'){
on.addEventListener('click',()=>{goal=goal==='open'?'shut':'open';press(on,goal==='open'?'Turn it off':'Turn the water on');press(gr,"Why won't mine shut off?");gr.hidden=true;work()});
gr.addEventListener('click',()=>{if(cur==='grit')cur='stuck';goal='grit';press(on,'Turn the water on');press(gr,'Show me again');gr.hidden=true;work()})}
else on.addEventListener('click',()=>{goal=goal==='flow'?'air':'flow';press(on,goal==='air'?'Pressure comes back':'City pressure drops');work()});
})})();
