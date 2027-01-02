// Short ordinary video clips, two players taking turns so one is always holding its last picture while the next gets ready.
// Running water loops until someone pauses it. One pause quiets every scene on the page.
window.loopBtn=host=>{const b=document.createElement('button');b.type='button';b.className='lp';b.hidden=true;host.append(b);let v=null;const all=window.loopAll||=new Set,I=['M8 5v14M16 5v14','M8 5l11 7-11 7z'];const draw=()=>{const o=!!window.loopOff;b.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${I[+o]}"/></svg>`;b.setAttribute('aria-label',o?'Play the water':'Pause the water');if(v)o?v.pause():v.play().catch(()=>{})};all.add(draw);
b.addEventListener('click',e=>{e.stopPropagation();window.loopOff=!window.loopOff;all.forEach(f=>f())});return{show(x){v=x;b.hidden=false;draw()},hide(){v=null;b.hidden=true}}};
window.player=(box,after)=>{const LB=loopBtn(box);const blob={},V=[0,1].map(()=>{const v=document.createElement('video');v.muted=true;v.playsInline=true;v.setAttribute('playsinline','');v.setAttribute('muted','');v.disableRemotePlayback=true;v.tabIndex=-1;v.setAttribute('aria-hidden','true');v.className='film-v';after.after(v);return v}),pic=new Image;pic.className='film-v film-st';pic.alt='';after.after(pic);let front=-1,ver=0,paused=false;
const get=u=>blob[u]||(blob[u]=fetch(u).then(r=>r.ok?r.blob():Promise.reject()).then(b=>URL.createObjectURL(b)).catch(e=>{delete blob[u];throw e}));
const top=i=>{V.forEach((v,j)=>{v.classList.toggle('on',j===i);if(j!==i)v.pause()});front=i;if(i>=0)pic.classList.remove('on')};
const painted=v=>new Promise(r=>{let d=0;const k=()=>{if(!d){d=1;r()}};v.requestVideoFrameCallback?v.requestVideoFrameCallback(k):v.addEventListener('timeupdate',k,{once:true});setTimeout(k,700)});
// Low Power Mode only plays a video that a tap has touched
let woke=false;document.addEventListener('click',()=>{if(woke)return;woke=true;if(front<0)V.forEach(v=>{v.play()?.catch(()=>{});v.pause()})},true);
const api={get,stop(){ver++},get v(){return front>=0?V[front]:null},
// 'end' when it played through, 'gone' when something newer started, false when the phone won't play it
async play(u,{from=0,loop=false,rate=1,tick}={}){const me=++ver;let v;LB.hide();try{const b=await get(u);if(me!==ver)return'gone';const j=front===0?1:0;v=V[j];v.loop=loop;if(v.dataset.u!==b){v.src=b;v.dataset.u=b}
if(v.readyState<1)await new Promise((r,x)=>{v.onloadedmetadata=r;v.onerror=x;setTimeout(x,6000)});if(Math.abs(v.currentTime-from)>.01)await new Promise(r=>{v.onseeked=r;setTimeout(r,600);v.currentTime=from});if(me!==ver)return'gone';v.playbackRate=rate;const p=painted(v);await v.play();await p;if(me!==ver){if(front!==j)v.pause();return'gone'}top(j)}catch{return me===ver?false:'gone'}
if(loop){LB.show(v);if(paused)v.pause();return'end'}return new Promise(r=>{let z=0;const k=x=>{if(z)return;z=1;clearInterval(t);tick?.(v.currentTime);r(x)},t=setInterval(()=>{if(me!==ver)return k('gone');tick?.(v.currentTime);if(v.ended||v.duration&&v.currentTime>=v.duration-.02)k('end')},30);v.onended=()=>k(me===ver?'end':'gone')})},
still(u){LB.hide();const me=++ver,n=new Image;return new Promise(r=>{n.onload=()=>{if(me===ver){pic.src=n.src;pic.classList.add('on');setTimeout(()=>{if(me===ver)top(-1),pic.classList.add('on')},320)}r()};n.onerror=r;n.src=u})},
clear(){LB.hide();ver++;top(-1);pic.classList.remove('on')},
seen(on){paused=!on;const v=api.v;if(v?.loop)on&&!window.loopOff?v.play().catch(()=>{}):v.pause()}};return api};
