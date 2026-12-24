const $=s=>document.querySelector(s),shop='https://sywoodworkingllc.com/products/';
// name, paint, backdrop, light backdrop?, swatch
const fins=[['Unfinished',null,'#1f3d2b',0,'#dccf9c'],['Clearcoat','#e0bd7c','#1f3d2b',0,'#dcb87a'],['Extra White','#EEEFEA','#33503f',0],['Gray Clouds','#B7B7B2','#294636',0],['Gateway Gray','#B2AC9C','#294636',0],['African Gray','#939899','#1c3627',0],['Homburg Gray','#666D69','#d5d3c8',1],['Slate Tile','#606E74','#cfccc0',1],['Tiki Hut','#826F5E','#d9d6ca',1],['Caribou','#816450','#cdd6ca',1],['Homestead Brown','#6F5F52','#cbd4c8',1],['Sealskin','#48423C','#a9b7a8',1]];
$('#fin').innerHTML=fins.map((f,i)=>`<label><input type="radio" name="fin" value="${i}" aria-label="${f[0]}"${i?'':' checked'}><span style="background:${f[4]||f[1]}"></span></label>`).join('');
const card=(h,n,p,pos,alt,small)=>`<a class="item" href="${shop+h}"><div class="im"><img src="${h}.webp" loading="lazy" alt="${n} ${alt}" style="object-position:${pos||'50%'}"></div><h3>${n}</h3><p>From $${p}</p>${small?'<small>Preview image</small>':''}</a>`;
$('#tall').innerHTML=[['the-mission-porch-swing','Mission','379.99','50% 60%'],['the-rollback-porch-swing-cedar','Cedar Grandpa Joe','599.99','50% 60%'],['5-adirondack-porch-swing','Adirondack','491.67','50% 70%']].map(a=>card(...a,'porch swing')).join('');
$('#grid').innerHTML=[['the-martha-1','Magnolia','499.99','40% 50%'],['the-porch-swing','Art Deco','399.99','38%'],['the-crescent-porch-swing','Crescent','329.99','40%'],['the-diamondback-porch-swing','Diamondback','379.99','38%'],['the-contemporary-porch-swing','Contemporary','379.99','42%'],['the-eclipse-porch-swing','Eclipse','349.99','50%'],['the-grandpa-joe-porch-swing','Grandpa Joe','329.99','50% 80%']].map(a=>card(...a,'porch swing',1)).join('');
$('#rail').innerHTML=[['the-craftsman-style-bed-swing','Craftsman','1,399.99'],['the-mission-style-bedswing','Mission','1,499.99'],['the-farmhouse-style-bed-swing','Farmhouse','1,499.99','50% 30%'],['the-contemporary-style-bed-swing','Contemporary','1,599.99'],['the-artisan-style-bed-swing','Artisan','1,799.99']].map(a=>card(a[0],a[1],a[2],a[3],'bed swing')).join('');

const cut=$('#cut'),lit=$('#cutLight'),nm=$('#name'),val=n=>+$(`[name=${n}]:checked`).value,txt=()=>nm.value.toUpperCase().trim();
function fit(){
  const t=txt();cut.textContent=lit.textContent=t;
  let s=106;cut.style.fontSize=s+'px';
  const w=t?cut.getComputedTextLength():0;if(w>775)s=s*775/w;
  const y=174+s*.331;for(const e of[cut,lit])e.style.fontSize=s+'px';
  cut.setAttribute('y',y);lit.setAttribute('y',y+2);
}
function draw(){
  const i=val('fin'),f=fins[i],size=val('size'),h=val('ceil'),pr='$'+((i?399.99:299.99)+(h-8)*10).toFixed(2),pt=$('#paint'),hero=$('.hero');
  if(f[1])pt.style.backgroundColor=f[1];pt.style.opacity=f[1]?(i==1?.5:1):0;
  hero.style.setProperty('--ground',f[2]);hero.classList.toggle('light',!!f[3]);
  $('#stage').classList.toggle('painted',i>1);
  $('#finName').textContent=f[0];$('#price').textContent=$('#barPrice').textContent=pr;
  $('#nameHelp').textContent=size==6?'Carving is listed for 4 ft and 5 ft. Email Allen first for a 6 ft.':'Up to 17 characters, or leave it blank.';
  $('#barWhat').textContent=`${size} ft, ${f[0]}`;$('#msg').textContent='';fit();
}
$('#opts').addEventListener('input',draw);
$('#opts').addEventListener('submit',e=>{e.preventDefault();nm.blur();const t=txt();
  $('#msg').textContent=`This is a mockup, so nothing was added. On the real store the order would read: RollBack, ${val('size')} ft, ${fins[val('fin')][0]}, chain for ${val('ceil')==8?'an':'a'} ${val('ceil')} ft ceiling, ${t?`carved "${t}"`:'no carving'}.`;
  $('#msg').scrollIntoView({block:'nearest'})});
draw();document.fonts.load('94px Tinos').then(fit);
const bar=$('#bar');new IntersectionObserver(([e])=>{const on=!e.isIntersecting&&e.boundingClientRect.top<0;bar.classList.toggle('on',on);bar.inert=!on;bar.setAttribute('aria-hidden',!on)}).observe($('#buy'));
