// The dot: drag, toss or tap it back into the C. It rests on the footer when dropped.
(()=>{
const b=document.querySelector('.d'),s=document.querySelector('.lost'),c=s.querySelector('.c'),p=document.getElementById('lost-p');
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
let x=0,y=0,vx=0,vy=0,raf=0,last=0,mode='rest',g=null,moved=false,loose=false;
const draw=()=>b.style.transform=`translate(${x}px,${y}px)`;
// Where the center of the C is, measured from the dot's resting spot.
const home=()=>{const a=c.getBoundingClientRect(),z=s.getBoundingClientRect();
return[a.left+a.width/2-z.left-b.offsetLeft-b.offsetWidth/2,a.top+a.height/2-z.top-b.offsetTop-b.offsetHeight/2]};
const near=k=>{const[h,j]=home();return Math.hypot(h-x,j-y)<b.offsetWidth*k};
const done=()=>{[x,y]=home();mode='home';draw();b.setAttribute('aria-label','Drop the dot again');p.textContent="Fixed. The page is still missing, but the logo's in good shape."};
const tick=t=>{const dt=Math.min(.032,(t-last)/1000);last=t;
if(mode==='fly'){const[h,j]=home();vx+=((h-x)*170-vx*20)*dt;vy+=((j-y)*170-vy*20)*dt;x+=vx*dt;y+=vy*dt;
if(near(.01)&&Math.hypot(vx,vy)<20)return done()}
else{vy+=3600*dt;x+=vx*dt;y+=vy*dt;
const l=-b.offsetLeft,r=s.offsetWidth-b.offsetWidth+l;
if(x<l||x>r){x=x<l?l:r;vx*=-.5}
if(y>0){y=0;vy*=-.42;vx*=.8;if(Math.abs(vy)<90){vy=0;if(Math.abs(vx)<12){mode='rest';draw();return}}}
if(loose)loose=near(.6);else if(vy>-400&&near(.35))mode='fly'}
draw();raf=requestAnimationFrame(tick)};
const run=m=>{mode=m;cancelAnimationFrame(raf);
if(still){if(m==='fly')return done();x=0;y=0;mode='rest';return draw()}
last=performance.now();raf=requestAnimationFrame(tick)};
const out=()=>{b.setAttribute('aria-label','Put the dot back in the logo');p.textContent='The dot fell out of our logo. Drag it back, or tap it.'};
b.addEventListener('pointerdown',e=>{if(e.button||g)return;cancelAnimationFrame(raf);b.setPointerCapture(e.pointerId);
g={i:e.pointerId,x:e.clientX-x,y:e.clientY-y,t:e.timeStamp};moved=false;vx=vy=0});
b.addEventListener('pointermove',e=>{if(!g||e.pointerId!==g.i)return;const a=e.clientX-g.x,o=Math.min(0,e.clientY-g.y),dt=(e.timeStamp-g.t)/1000;
if(!moved&&Math.hypot(a-x,o-y)<5)return;moved=true;
if(dt>0){vx=vx*.5+(a-x)/dt*.5;vy=vy*.5+(o-y)/dt*.5;g.t=e.timeStamp}x=a;y=o;draw()});
const up=e=>{if(!g||e.pointerId!==g.i)return;if(e.timeStamp-g.t>80)vx=vy=0;g=null;
if(moved){if(near(.9))run('fly');else{out();run('fall')}}};
b.addEventListener('pointerup',up);b.addEventListener('pointercancel',up);
b.addEventListener('click',e=>{if(moved&&e.detail){moved=false;return}vx=vy=0;
if(mode==='home'){vx=-420;y-=1;loose=true;out();run('fall')}else run('fly')});
addEventListener('resize',()=>{if(mode==='home'){[x,y]=home();draw()}});
})();
