const $=(s,r=document)=>r.querySelector(s),B=BOOKS,byH=Object.fromEntries(B.map((b,i)=>[b.h,(b.id=i,b)]));
const IMPS=['Carlini Classics','Enigma','Poetica','Q','Simply Charly','Vita','Storia','Vagabondo','Wonder','Thrive','Topic'];
const src=(b,w)=>'https://casacarlini.com/cdn/shop/'+(/^https/.test(b.i)?'':'files/')+b.i+(b.i.includes('?')?'&':'?')+'width='+w;
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),usd=n=>'$'+n.toFixed(2);
const short=t=>t.replace(/ \((?:.*(?:Edition|Edición|Edição|Édition|édition|Ausgabe|Español|Português).*)\)/i,'').replace(/^(.{12,}?): .*/,'$1');
const hash=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};
const from=b=>Math.min(...[b.e,b.p,b.x,b.d,b.y].filter(Boolean));
const url=b=>"https://casacarlini.com/products/"+b.h,inPrint=b=>b.p||b.x||b.d||b.y;
const phone=matchMedia('(max-width:820px)');
let filt=null;

/* shelves: spine width follows the paperback price, colours come from each cover */
function spine(b){const r=hash(b.h),m=phone.matches,w=Math.round((m?30:17)+b.w*(m?20:25)),H=m?(by==='g'?148:172):166,h=Math.round(H*(.84+(r%17)/100)),t=short(b.t),
  f=Math.max(8,Math.min(w*.56,(h-48)/(t.length*.55),17));
  return `<a href="${url(b)}" tabindex="-1" class="sp s${r%3} t${(r>>>4)%4}" data-id="${b.id}" aria-label="${esc(b.t+(b.a?' by '+b.a:''))}" style="--c:#${b.c};--k:#${b.k};--w:${w}px;--h:${h}px;--f:${f.toFixed(1)}px"><span>${esc(t)}</span></a>`}
let by='g';
const seg=(k,list)=>`<div class="seg" style="flex:${list.reduce((a,b)=>a+17+b.w*25,0).toFixed(0)} 1 0"><div class="lip">${k<0?'':`<button type="button" class="lab" data-g="${k}" title="${esc(SHELVES[k])}">${esc(SHELVES[k])}</button>`}</div><div class="bk" role="group" aria-label="${k<0?'Books by color':esc(SHELVES[k])}">${list.map(spine).join('')}</div></div>`;
function shelves(){const el=$('#floors'),W=el.clientWidth-20,m=phone.matches,rows=[],wd=b=>17+b.w*25;
  if(by==='c'){if(m){const n=5,per=Math.ceil(B.length/n);for(let i=0;i<n;i++)rows.push([[-1,B.slice(i*per,(i+1)*per)]])}
    else{let row=[],s=0;for(const b of B){const w=wd(b);if(s+w>W){rows.push([[-1,row]]);row=[];s=0}row.push(b);s+=w}rows.push([[-1,row]])}}
  else if(m)SHELVES.forEach((_,k)=>rows.push([[k,B.filter(b=>b.g===k)]]));
  else{let row=[],s=0;SHELVES.forEach((n,k)=>{const l=B.filter(b=>b.g===k);let left=l.reduce((a,b)=>a+wd(b),0),cur=[];if(row.length&&W-s<Math.min(left,n.length*8.4+30)){rows.push(row);row=[];s=0}
      for(const b of l){const w=wd(b);if(s+w>W&&left>n.length*8.4+34){row.push([k,cur]);rows.push(row);row=[];cur=[];s=0}cur.push(b);s+=w;left-=w}row.push([k,cur]);s+=14;if(s>W){rows.push(row);row=[];s=0}});if(row.length)rows.push(row)}
  el.classList.toggle('named',by==='g');el.innerHTML=rows.map(r=>`<div class="floor">${r.map(x=>seg(...x)).join('')}</div>`).join('');
  el.querySelectorAll('.floor').forEach(f=>$('.sp',f).tabIndex=0);if(filt)mark()}
function roof(){const s=$('.roof'),w=s.clientWidth,h=s.clientHeight,m=phone.matches,eave=m?(w>500?170:138):212,b=m?7:9,px=w*.5,o=b/2,wall=$('.doors').offsetTop+$('.doors').offsetHeight;
  s.innerHTML=`<path d="M${o} ${h}V${eave}L${px} ${o+4}L${w-o} ${eave}V${h}"/>`}

/* filtering */
function mark(){const ids=filt&&new Set(filt.list.map(b=>b.id));$('#house').classList.toggle('filtering',!!filt);
  document.querySelectorAll('.sp').forEach(e=>e.classList.toggle('on',!!ids&&ids.has(+e.dataset.id)));
  if(ids&&phone.matches)document.querySelectorAll('.bk').forEach(f=>{const o=$('.on',f);if(o)f.scrollLeft=o.offsetLeft-60})}
function show(list,label){const d=$('#display'),n=filt?400:phone.matches?12:8,pick=(filt?[...list].sort((a,b)=>(!!FIRST[b.h]-!!FIRST[a.h])||(b.m.includes('fav')-a.m.includes('fav'))):list).slice(0,n);
  d.innerHTML=pick.map((b,i)=>`<a href="${url(b)}" class="face${first?" new":""}" data-id="${b.id}" style="--i:${i}" aria-label="${esc(b.t+(b.a?' by '+b.a:'')+', from '+usd(from(b)))}"><img src="${src(b,300)}" width="142" height="213" alt=""${i>7?' loading="lazy"':""}></a>`).join('')||`<p style="margin:auto">Nothing in the house by that name. Try a surname, or one word of the title.</p>`;
  d.scrollLeft=0;$('#count').innerHTML=label}
const BEST=['the-swallows-of-montafia','operation-condor-the-pact-that-terrorized-a-continent','simply-nabokov','fearful-in-gaza'].map(h=>byH[h]),FAV=[...BEST,...['jane-eyre','the-great-gatsby','crime-and-punishment','a-tale-of-two-cities'].map(h=>byH[h]),...B.filter(b=>b.m.includes('fav'))].filter((b,i,a)=>b&&a.indexOf(b)===i);
let first=true;
function setF(f,keepQ){filt=f;document.querySelectorAll('#moods button,.door').forEach(b=>b.setAttribute('aria-pressed',!!f&&b.dataset.k===f.k));if(!keepQ)$('#q').value='';
  if(f)show(f.list,`${esc(f.name)}: ${f.list.length} ${f.list.length===1?'book':'books'} <button type="button" id="clr">Show all ${B.length}</button>`);
  else show(FAV,`Best sellers, then a few favorites. Below, ${B.length} books by ${by==='g'?'subject':'color'}. <button type="button" id="srt">Sort by ${by==='g'?'color':'subject'}</button> <button type="button" id="prt">Show what’s in print</button>`);mark();first=false}
$('#moods').onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.k;filt&&filt.k===k?setF(null):setF({k,name:b.textContent,list:B.filter(x=>x.m.includes(k))})};
$('#doorlist').innerHTML=IMPS.map((n,i)=>`<li><button type="button" class="door" data-k="i${i}" aria-pressed="false"><i>${B.filter(b=>b.n.includes(i)).length}<span class="vh"> books in</span></i><b>${n}</b></button></li>`).join('');
$('#doorlist').onclick=e=>{const d=e.target.closest('.door');if(!d)return;const i=+d.dataset.k.slice(1);if(filt&&filt.k===d.dataset.k)return setF(null);setF({k:d.dataset.k,name:IMPS[i],list:B.filter(b=>b.n.includes(i))});setTimeout(()=>$('.ask').scrollIntoView({block:'start'}),matchMedia('(prefers-reduced-motion:reduce)').matches?0:340)};
$('#floors').addEventListener('click',e=>{const l=e.target.closest('.lab');if(!l)return;const k=+l.dataset.g;if(filt&&filt.k==='g'+k)return setF(null);setF({k:'g'+k,name:SHELVES[k],list:B.filter(b=>b.g===k)});$('.ask').scrollIntoView({block:'start'})});
$('#count').onclick=e=>{if(e.target.id==='clr')setF(null);if(e.target.id==='srt'){by=by==='g'?'c':'g';shelves();fit();setF(null);$('#srt').focus({preventScroll:true})}if(e.target.id==='prt')setF({k:'print',name:'In print',list:B.filter(inPrint)})};
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’']/g,'').toLowerCase();
const MN=Object.fromEntries(MOODS),XT={murder:'mystery crime detective',love:'love',laugh:'comedy funny humor humour',away:'travel adventure',ideas:'philosophy science politics essays',lives:'biography memoir',haunt:'horror gothic ghost scary',lang:'foreign french german spanish portuguese'};
B.forEach(b=>{b.q=norm(b.t+' '+b.a);b.z=norm(b.m.filter(m=>m!=='fav').map(m=>MN[m]+' '+(XT[m]||'')).join(' ')+' '+b.n.map(i=>IMPS[i]).join(' ')+' '+SHELVES[b.g])});let qt;
const WORDS=[...new Set(B.flatMap(b=>b.q.split(/[^a-z0-9]+/)).filter(w=>w.length>3))];
const near=(a,b)=>{if(Math.abs(a.length-b.length)>1)return false;let i=0;while(i<a.length&&a[i]===b[i])i++;const x=a.slice(i),y=b.slice(i);return x.slice(1)===y.slice(1)||x.slice(1)===y||x===y.slice(1)||(x[0]===y[1]&&x[1]===y[0]&&x.slice(2)===y.slice(2))};
function find(q){const ws=q.split(/\s+/),hit=f=>B.filter(b=>ws.every(w=>f(b,w)));let l=[...new Set([...hit((b,w)=>b.q.includes(w)),...hit((b,w)=>b.q.includes(w)||w.length>3&&(' '+b.z).includes(' '+w))])];if(l.length)return l;
  const alt=ws.map(w=>w.length<4?[w]:[w,...WORDS.filter(x=>near(w,x))]);return B.filter(b=>alt.every(a=>a.some(w=>b.q.includes(w))))}
$('#q').oninput=e=>{clearTimeout(qt);qt=setTimeout(()=>{const q=norm(e.target.value.trim());if(q.length<2)return setF(null,true);const l=find(q);setF({k:'q',name:'“'+e.target.value.trim()+'”',list:l},true);const r=$('#display').getBoundingClientRect();if(r.bottom<80||r.top>innerHeight-120)$('.ask').scrollIntoView({block:'start'})},140)};

/* keyboard: one tab stop per shelf */
$('#floors').onkeydown=e=>{const s=e.target.closest('.sp');if(!s)return;const kids=f=>[...f.querySelectorAll('.sp')],row=kids(s.closest('.floor')),i=row.indexOf(s),fl=[...$('#floors').children],r=fl.indexOf(s.closest('.floor'));let t;
  if(e.key==='ArrowRight')t=row[i+1];else if(e.key==='ArrowLeft')t=row[i-1];else if(e.key==='Home')t=row[0];else if(e.key==='End')t=row.at(-1);
  else if(e.key==='ArrowDown'||e.key==='ArrowUp'){const n=fl[r+(e.key==='ArrowDown'?1:-1)];t=n&&kids(n)[Math.min(i,kids(n).length-1)]}else return;
  e.preventDefault();if(t){row.forEach(x=>x.tabIndex=-1);kids(t.closest('.floor')).forEach(x=>x.tabIndex=-1);t.tabIndex=0;t.focus()}};
/* peek at the cover */
const pk=$('#peek');let pt;
function peek(el){const b=B[el.dataset.id],r=el.getBoundingClientRect();pk.innerHTML=`<img src="${src(b,160)}" alt=""><div><strong>${esc(short(b.t))}</strong>${esc(b.a)}<br>From ${usd(from(b))}${inPrint(b)?'':'<br>Ebook only'}</div>`;
  const h=pk.offsetHeight;pk.style.transform=`translate(${Math.max(8,Math.min(innerWidth-258,r.left+r.width/2-125))}px,${r.top-h-24<4?r.bottom+10:r.top-h-24}px)`;pk.classList.add('on')}
if(matchMedia('(hover:hover) and (pointer:fine)').matches){$('#floors').addEventListener('pointerover',e=>{const s=e.target.closest('.sp');clearTimeout(pt);if(s)pt=setTimeout(()=>peek(s),pk.classList.contains('on')?0:90)});$('#floors').addEventListener('pointerleave',()=>{clearTimeout(pt);pk.classList.remove('on')});addEventListener('scroll',()=>pk.classList.remove('on'),{passive:true})}
$('#floors').addEventListener('focusin',e=>{if(e.target.matches('.sp:focus-visible'))peek(e.target)});$('#floors').addEventListener('focusout',()=>pk.classList.remove('on'));

/* endpapers: a pattern of little houses, seeded by the book's own name and coloured by its cover */
function endpaper(cv,b){const S=3,w=cv.width=300*S,h=cv.height=450*S,x=cv.getContext('2d');let s=hash(b.h);const R=()=>((s=Math.imul(s^s>>>15,s|1),s^=s+Math.imul(s^s>>>7,s|61),(s^s>>>14)>>>0)/4294967296);
  x.fillStyle='#'+b.c;x.fillRect(0,0,w,h);x.strokeStyle=x.fillStyle='#'+b.k;x.globalAlpha=.62;const n=5+(R()*4|0),u=w/n,ty=R()*3|0;x.lineWidth=u*.055;x.lineJoin='miter';
  for(let j=-1;j<h/u+1;j++)for(let i=-1;i<n+1;i++){const X=i*u+(j%2?u/2:0),Y=j*u*.96,pk=.32+R()*.36,ev=.42+R()*.1,l=X+u*.2,r=X+u*.8,lit=R();
    x.beginPath();x.moveTo(l,Y+u*.86);x.lineTo(l,Y+u*ev);x.lineTo(X+u*(.2+.6*pk),Y+u*.16);x.lineTo(r,Y+u*ev);x.lineTo(r,Y+u*.86);if(ty)x.closePath();x.stroke();
    if(lit>.55)x.fillRect(X+u*.43,Y+u*.62,u*.14,u*.24);if(ty===2&&lit<.3)x.fillRect(X+u*.34,Y+u*.52,u*.1,u*.1)}}
function build(b,blind){const d=document.createElement('div');d.className='b3';d.style.cssText=`--c:#${b.c};--k:#${b.k};--d:${Math.round(22+b.w*30)}px`;const f=FIRST[b.h];
  d.innerHTML=`<div class="back"></div><div class="spine"><span>${esc(short(b.t))}</span></div><div class="edge"></div><div class="lid"></div><div class="lid low"></div><div class="block"${f?'':' hidden'}><div class="pg${f&&/^[“"]/.test(f[0])?' q':''}" tabindex="0" role="region" aria-label="First page">${f?f.map(p=>'<p>'+esc(p.replace(/--/g,'—'))+'</p>').join(''):''}</div><div class="fol">1</div></div><div class="cover"><img src="${src(b,700)}" alt="${blind?'':esc('Cover of '+b.t)}"><div class="sheen"></div><canvas class="end" aria-hidden="true"></canvas></div>`;
  endpaper($('canvas',d),b);return d}

/* pull a book */
const dlg=$('#book');let last,cur;
function openBook(b,el,push){last=el;cur=b;pk.classList.remove('on');const st=$('#stage'),o=[['Paperback',b.p],['Paperback + ebook',b.d],['Hardcover',b.x],['Hardcover + ebook',b.y],['Ebook',b.e]].filter(x=>x[1]),sv=b.p&&b.e&&b.d?b.p+b.e-b.d:0;
  st.style.setProperty('--c','#'+b.c);st.className='stage';const k=build(b),s=document.createElement('div');s.className='slide';$('.block',k).inert=true;s.append(k);st.replaceChildren(s);
  $('#info').innerHTML=`<h2 id="bkT" tabindex="-1" autofocus>${esc(b.t)}</h2><p class="by">${b.a?'by '+esc(b.a):''}</p><p class="hook">${esc(b.s)}</p><form id="buy"><fieldset class="fmt"><legend>Choose a format</legend>${o.map(([n,p],i)=>`<label><input type="radio" name="f" value="${n}|${p}" ${i?'':'checked'}>${n}${n==='Paperback + ebook'&&sv>0?` <em>Save ${usd(sv)}</em>`:''}<b>${usd(p)}</b></label>`).join('')}</fieldset><div class="acts"><button class="btn" type="submit">Add to bag</button>${FIRST[b.h]?'<button class="btn line" type="button" id="peekIn" aria-expanded="false">Read page one</button>':''}</div></form><p class="vh" role="status" id="say"></p><p class="fine">Free shipping from $25 to the US, Canada and the UK. <a href="https://casacarlini.com/products/${b.h}">See it on the current site</a></p>`;
  dlg.showModal();$('#info').scrollTop=0;dlg.scrollTop=0;if(push!==false)history.pushState({book:b.h},'','?book='+b.h);if(el&&!calm.matches){air=fly(el,k);if(el.matches('.sp,.face'))el.classList.add('out')}
  const pi=$('#peekIn');if(pi)pi.onclick=()=>{level(k);const op=k.classList.toggle('open');st.classList.toggle('opened',op);pi.textContent=op?'Close the book':'Read page one';pi.setAttribute('aria-expanded',op);$('.block',k).inert=!op;if(op&&phone.matches)dlg.scrollTo({top:0,behavior:'smooth'})};
  $('#buy').onsubmit=e=>{e.preventDefault();const [n,p]=new FormData(e.target).get('f').split('|');add(b,n,+p);const t=$('button[type=submit]',e.target);t.textContent='Added';setTimeout(()=>t.textContent='Add to bag',1400)}}
document.addEventListener('click',e=>{const s=e.target.closest('.sp,.face');if(s){if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();openBook(B[s.dataset.id],s)}const x=e.target.closest('[data-close]');if(x)x.closest('dialog')===dlg?shut():x.closest('dialog').close();if(e.target instanceof HTMLDialogElement){const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target===dlg?shut():e.target.close()}});
dlg.addEventListener('close',()=>{air.forEach(a=>a.cancel());air=[];document.querySelectorAll('.out').forEach(e=>e.classList.remove('out'));if(history.state&&history.state.book)history.back();last&&last.isConnected&&last.focus({preventScroll:true});pk.classList.remove('on')});

const calm=matchMedia('(prefers-reduced-motion:reduce)');
function fly(el,k){const st=k.closest('.stage'),r=el.getBoundingClientRect(),q=st.getBoundingClientRect(),D=parseFloat(k.style.getPropertyValue('--d')),W=k.offsetWidth,s=r.height/k.offsetHeight,sp=el.matches('.sp'),
  x=r.x+r.width/2-q.x-q.width/2,y=r.y+r.height/2-q.y-q.height/2,T=(x,y,z,a,b,c,e)=>`translate3d(${x}px,${y}px,${z}px) rotateY(${a}deg) rotateX(${b}deg) scale3d(${c},${c},${e})`,t={duration:720,fill:'backwards'};
  return[k.animate([{transform:sp?T(x,y,-W*s/2,90,0,s,r.width/D):T(x,y,0,0,0,s,s),easing:'cubic-bezier(.23,1,.32,1)'},{transform:sp?T(x,y-26,120,84,0,s*1.06,r.width/D):T(x,y-14,60,4,0,s*1.03,s),offset:.24,easing:'cubic-bezier(.77,0,.175,1)'},{transform:T(0,0,0,26,3,1,1)}],t),
  st.animate([{perspective:'20000px'},{perspective:'20000px',offset:.24},{perspective:'1800px'}],t),$('#info').animate([{opacity:0},{opacity:0,offset:.4},{opacity:1}],t)]}
let air=[];
/* the book turns to face the mouse */
function level(k){k.classList.remove('live');k.style.transform='';k.style.removeProperty('--lx')}
function turn(box,ok){if(calm.matches||!matchMedia('(hover:hover) and (pointer:fine)').matches)return;
  box.addEventListener('pointermove',e=>{const k=$('.b3',box);if(!k||e.pointerType==='touch'||!ok(k))return;const r=box.getBoundingClientRect(),x=Math.max(-1,Math.min(1,(e.clientX-r.left-r.width/2)/(r.width*.42))),y=Math.max(-1,Math.min(1,(e.clientY-r.top-r.height/2)/(r.height*.46)));
    k.classList.add('live');k.style.transform=`rotateY(${(x*52).toFixed(1)}deg) rotateX(${(-y*20).toFixed(1)}deg)`;k.style.setProperty('--lx',(50+x*42).toFixed(0)+'%')});
  box.addEventListener('pointerleave',()=>{const k=$('.b3',box);if(k)level(k)})}
turn($('#stage'),k=>!k.classList.contains('open')&&!air.some(a=>a.playState==='running'));
turn($('#fpBook'),k=>k.classList.contains('shut'));
function shut(){if(!dlg.open)return;const k=$('#stage .b3');if(k.classList.contains('live')&&air.length){k.classList.remove('live');k.style.transition='transform 150ms cubic-bezier(.23,1,.32,1)';k.style.transform='';setTimeout(shut,150);return}if(calm.matches||!air.length||k.classList.contains('open')||!last||!last.isConnected)return dlg.close();
  air.forEach(a=>{a.updatePlaybackRate(-1.6);a.play()});air[0].onfinish=()=>dlg.close()}
dlg.addEventListener('cancel',e=>{e.preventDefault();shut()});
function fit(){const c=document.createElement('canvas').getContext('2d');document.querySelectorAll('.sp').forEach(e=>{const s=e.firstChild,g=getComputedStyle(s),H=parseFloat(e.style.getPropertyValue('--h'))-44,W=parseFloat(e.style.getPropertyValue('--w'));
  c.font=`${g.fontStyle} ${g.fontWeight} 100px ${g.fontFamily}`;const m=c.measureText(s.textContent).width/100;let f=Math.min(17,W*.56,H/m*.98);
  if(f<9.5&&W>=22){const two=Math.min(W*.4,H/(m*.58));if(two>f){f=two;s.style.cssText='white-space:normal;line-height:1.02'}}s.style.fontSize=Math.max(f,7.5)+'px';for(let n=0;n<7&&s.offsetHeight>W-1&&f>7.5;n++){f*=.92;s.style.fontSize=f+'px'}})}
addEventListener('popstate',e=>{const h=e.state&&e.state.book;if(h&&byH[h]&&!dlg.open)openBook(byH[h],null,false);else if(!h&&dlg.open)shut()});

/* bag */
const bag=[];function add(b,n,p){const x=bag.find(i=>i.b===b&&i.n===n);x?x.q++:bag.push({b,n,p,q:1});draw();$('#live').textContent=$('#say').textContent=short(b.t)+', '+n.toLowerCase()+', is in your bag.'}
function draw(){const n=bag.reduce((a,i)=>a+i.q,0),t=bag.reduce((a,i)=>a+i.q*i.p,0),pr=bag.some(i=>i.n!=='Ebook');$('#bagN').textContent=n;
  $('#bagBody').innerHTML=n?`<ul>${bag.map((i,k)=>`<li><img src="${src(i.b,120)}" alt=""><div><strong>${esc(short(i.b.t))}</strong><br>${i.n}${i.q>1?', '+i.q+' copies':''}<br><button type="button" data-rm="${k}">Remove</button></div><b>${usd(i.p*i.q)}</b></li>`).join('')}</ul><p class="tot"><span>Subtotal</span><span>${usd(t)}</span></p><p>${!pr?'Ebooks arrive by email, so there is nothing to ship.':t>=25?'You have free shipping to the US, Canada and the UK.':usd(25-t)+' more for free shipping to the US, Canada and the UK.'}</p><p class="concept" style="margin-top:1rem">Checkout is off in this concept.</p>`:`<p>Nothing in here yet. Pull a book off the shelf and add it.</p>`}
$('#bagOpen').onclick=()=>{draw();$('#bag').showModal()};$('#bagBody').onclick=e=>{const k=e.target.dataset.rm;if(k!=null){bag.splice(k,1);draw()}};

/* first page, cover hidden */
const FP=['howards-end','whose-body','great-expectations','jane-eyre','my-man-jeeves','dubliners','mrs-dalloway','the-great-gatsby','peter-pan','dracula','persuasion','wuthering-heights','adventures-of-huckleberry-finn','david-copperfield'].filter(h=>FIRST[h]&&byH[h]);let fi=-1,fk,fs;
function nextFP(){fi=(fi+1)%FP.length;fk=build(byH[FP[fi]],true);fs=document.createElement('div');fs.className='slide';fs.append(fk);$('#fpBook').replaceChildren(fs);$('#fpAns').innerHTML='';$('#fpShow').disabled=false;$('#fpShow').hidden=false}
$('#fpNext').onclick=nextFP;$('#fpShow').onclick=()=>{const b=byH[FP[fi]];level(fk);fk.classList.add('shut');fs.classList.add('shut');$('.block',fk).inert=true;$('img',fk).alt='Cover of '+b.t;$('#fpShow').hidden=true;$('#fpAns').innerHTML=`<h3>${esc(b.t)}</h3><p>by ${esc(b.a)}, from ${usd(from(b))}</p><button type="button" class="btn" id="fpGet">See formats</button>`;$('#fpGet').onclick=e=>openBook(b,e.target);$('#fpGet').focus({preventScroll:true})};
nextFP();

/* authors */
const AU=[['simply-nabokov','He is a humane publisher and gifted editor with genuine respect for the great lives celebrated by the Simply Charly series and the authors who bring them to life.','Dana Dragunoiu'],['fearful-in-gaza','They understood that Fearful in Gaza was not simply a book, but a piece of my family’s memory, and treated it with care at every stage.','Abdalhadi Alijla'],['the-swallows-of-montafia','One of the very few publishers today who believes in its authors and is committed to quality work for a thinking public.','Alan Strauss-Schom'],['the-marilyn-diaries','Casa Carlini stands out for championing writers beyond the usual names.','Aubrey Malone']];
$('#auC').innerHTML=AU.map(([h],i)=>`<button type="button" data-i="${i}" aria-pressed="false" aria-label="${esc(AU[i][2]+', '+byH[h].t)}"><img src="${src(byH[h],320)}" alt="" loading="lazy" width="160" height="240"></button>`).join('');
function au(i){const [h,q,n]=AU[i],b=byH[h];document.querySelectorAll('#auC button').forEach((x,k)=>x.setAttribute('aria-pressed',k===i));$('#auQ').innerHTML=`<p>“${q}”</p><footer>${n}, author of <cite>${esc(b.t)}</cite></footer><button type="button" class="btn line">See the book</button>`;$('#auQ button').onclick=e=>openBook(b,e.target)}
$('#auC').onclick=e=>{const b=e.target.closest('button');if(b)au(+b.dataset.i)};au(2);

/* the sum */
{const b=byH['jane-eyre'];$('#sum').innerHTML=`<img src="${src(b,260)}" alt="Jane Eyre" loading="lazy" width="108" height="162"><div class="eq">${usd(b.p)} + ${usd(b.e)} = <s>${usd(b.p+b.e)}</s> ${usd(b.d)}</div><p>Paperback and ebook of Jane Eyre, bought together. You save ${usd(b.p+b.e-b.d)}.</p>`}
$('#news').onsubmit=e=>{e.preventDefault();const v=$('#em').value.trim(),ok=/^\S+@\S+\.\S+$/.test(v);$('#emMsg').textContent=ok?'This is a concept, so nothing was sent. On the real site you’d be on the list.':'Enter an email address, like name@example.com.';$('#em').setAttribute('aria-invalid',!ok);if(!ok)$('#em').focus()};

function lay(){shelves();roof()}setF(null);lay();document.fonts.ready.then(()=>{roof();fit()});let rw=innerWidth,rt;addEventListener('resize',()=>{if(innerWidth===rw)return;rw=innerWidth;clearTimeout(rt);rt=setTimeout(()=>{lay();fit()},160)});new ResizeObserver(roof).observe($('#house'));

{const h=new URLSearchParams(location.search).get('book');if(h&&byH[h]){history.replaceState(null,'',location.pathname);openBook(byH[h],null)}}
