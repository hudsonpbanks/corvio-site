// A run of 3D pictures stored as video frames, unpacked on the phone's video chip. Any frame, either direction, without the browser's video player.
// Safari opens ordinary pictures one at a time and can't keep up; this is about ten times faster there.
window.reels=(()=>{const V=window.VideoDecoder&&window.EncodedVideoChunk&&!/[?&]noreel/.test(location.search);let M=null;
return()=>M||(M=V?fetch('film/v/v.json').then(r=>r.json()).then(async m=>{const c=Object.values(m)[0];const ok=await VideoDecoder.isConfigSupported({codec:c[3],codedWidth:c[1],codedHeight:c[2]});return ok.supported?m:null}).catch(()=>null):Promise.resolve(null))})();
window.reel=(name,[n,w,h,codec])=>{const SEG=48,GOP=8,nseg=Math.ceil(n/SEG),seg=[],wait=[],KEEP=18;
// ---- files: 48 pictures each, nearest first
const get=s=>seg[s]?.p||(seg[s]={p:fetch(`film/v/${name}/${s}.bin`).then(r=>r.ok?r.arrayBuffer():Promise.reject(s)).then(b=>{const z=new Uint32Array(b,0,SEG),o=[];let a=SEG*4;for(const k of z){o.push([a,k]);a+=k}seg[s]={p:seg[s].p,b,o};api.onload?.();return b}).catch(e=>{seg[s]=null;throw e})}).p;
const has=i=>!!seg[Math.floor(i/SEG)]?.b;
// ---- unpacking
// every picture sent gets a later time than the last, even playing backward, or the video chip holds it back
let dec=null,fed=-9,bad=0,clk=0;const tag=new Map;const live=new Map,pool=[];let goal=0,gd=1,wrap=false;
const dist=j=>{let k=(j-goal)*gd;if(wrap){k=((k%n)+n)%n;if(k>n-3)k-=n}return k};
const trim=()=>{if(live.size<=KEEP)return;const q=[...live.keys()].sort((a,b)=>{const f=x=>{const k=dist(x);return k<0?-k*2+4:k};return f(b)-f(a)});while(live.size>KEEP){const k=q.shift();pool.push(live.get(k));live.delete(k)}};
const shut=()=>{try{dec?.close()}catch{}dec=null;fed=-9;tag.clear();sent.clear()};
const open=()=>{if(dec)return true;if(bad>4)return false;try{dec=new VideoDecoder({output:f=>{const ts=f.timestamp,i=tag.get(ts);tag.delete(ts);const k=dist(i);if(k<-2||k>KEEP||live.has(i)){f.close();return}const c=pool.pop()||document.createElement('canvas');if(c.width!==w){c.width=w;c.height=h}(c.x||(c.x=c.getContext('2d',{alpha:false}))).drawImage(f,0,0,w,h);f.close();live.set(i,c);trim();api.onload?.()},error:()=>{dec=null;fed=-9;bad++}});dec.configure({codec,codedWidth:w,codedHeight:h,optimizeForLatency:true});return true}catch{dec=null;bad++;return false}};
const put=i=>{const s=seg[Math.floor(i/SEG)],[a,k]=s.o[i%SEG];clk+=16667;tag.set(clk,i);dec.decode(new EncodedVideoChunk({type:i%GOP?'delta':'key',timestamp:clk,data:new Uint8Array(s.b,a,k)}));fed=i};
// make sure frames from..to are on their way. Pictures between key pictures need the ones before them.
const want=(a,b)=>{for(let i=a;i<=b;i++){if(live.has(i))continue;if(!has(i)||!open()||dec.decodeQueueSize>24)return;const key=i-i%GOP;if(i<=fed&&i>fed-4&&key<=fed&&flying(i))continue;try{let j=fed>=key&&fed<i?fed+1:key;if(!has(j))return;for(;j<=i;j++){put(j);sent.set(j,performance.now())}}catch{shut();return}}};
const sent=new Map,flying=i=>performance.now()-(sent.get(i)||-1e9)<160;
const at=(i,d=1,loop=false)=>{i=Math.max(0,Math.min(n-1,i));goal=i;gd=d;wrap=loop;
if(d>0){const e=i+7;want(i,Math.min(n-1,e));if(loop&&e>=n)want(0,e-n)}else{const g=i-i%GOP;want(g,Math.min(n-1,i));if(g>0)want(g-GOP,g-1)}
return live.get(i)};
const api={n,w,h,has,at,
// nearest unpacked picture, for when somebody flicks past faster than anything can keep up
near(i,max=1e9){let b=null,m=max;for(const k of live.keys()){const q=Math.abs(k-i);if(q<m){m=q;b=k}}return b===null?null:[b,live.get(b)]},
file:i=>get(Math.floor(Math.max(0,Math.min(n-1,i))/SEG)),
load:()=>Promise.all([...Array(nseg)].map((_,s)=>get(s))),
async ready(i,d=1){api.load().catch(()=>{});i=Math.max(0,Math.min(n-1,i));await api.file(i);if(d<0&&i>=GOP)await api.file(i-GOP);for(let k=0;k<60;k++){if(at(i,d)||bad>4)return;await new Promise(r=>setTimeout(r,16))}},
// fetch what's near a place, a few files at a time
fetchNear(i,all){const s=Math.floor(i/SEG),o=[...Array(nseg).keys()].sort((a,b)=>(a<s?(s-a)*1.6:a-s)-(b<s?(s-b)*1.6:b-s));let busy=0;for(const k of o){if(seg[k]&&!seg[k].b)busy++}for(const k of o){if(busy>=2)break;if(seg[k])continue;if(!all&&Math.abs(k-s)>1)break;busy++;get(k).then(()=>api.fetchNear(goal,all)).catch(()=>{})}},
drop(){shut();live.clear();pool.length=0;sent.clear()}};
document.addEventListener('visibilitychange',()=>{if(document.hidden)shut();else bad=0});return api};
