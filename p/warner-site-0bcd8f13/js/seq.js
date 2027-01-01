// A run of pictures. Files stay packed; only the few next to the playhead are unpacked, off the main thread, so nothing stutters and phones don't run out of memory.
window.seq=urls=>{let files=null;const live=new Map,busy=new Set,n=urls.length;
// each picture is usable the moment it lands, so nobody waits for the whole set
const one=urls.map(()=>null),file=i=>one[i]||(one[i]=fetch(urls[i]).then(r=>r.ok?r.blob():Promise.reject(urls[i])).catch(e=>{one[i]=null;throw e}));
const load=()=>files||(files=Promise.all(urls.map((_,i)=>file(i))).catch(e=>{files=null;throw e}));
const open=async i=>{if(live.has(i)||busy.has(i))return live.get(i);busy.add(i);try{const b=await createImageBitmap(await file(i));live.set(i,b)}catch{}busy.delete(i);return live.get(i)};
return{n,load,ready:async(i,d=1)=>{load().catch(()=>{});await file(Math.max(0,Math.min(n-1,i)));await Promise.all([0,1,2,3].map(k=>i+k*d).filter(k=>k>=0&&k<n).map(open))},
// loop: wrap round the end. d: which way the playhead is going
at(i,d=1,loop=false){const keep=new Set;for(let k=-1;k<7;k++){let j=i+k*d;if(loop)j=(j+n*2)%n;if(j>=0&&j<n){keep.add(j);open(j)}}if(live.size>14)for(const[k,b]of live)if(!keep.has(k)){b.close();live.delete(k)}return live.get(i)},
drop(){for(const b of live.values())b.close();live.clear()}}};

// same thing, from video frames when the browser can do that
window.clip=(name,n,urls)=>{let A=null;const P=reels().then(m=>A=m&&m[name]?reel(name,m[name]):seq(urls()));return{n,load:()=>P.then(a=>a.load()),ready:(i,d)=>P.then(a=>a.ready(i,d)),at:(i,d,l)=>A?.at(i,d,l),drop:()=>A?.drop()}};
