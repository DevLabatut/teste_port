const c=document.getElementById('c'),x=c.getContext('2d');
let W,H,t=0,mx=.5;
function size(){W=c.width=innerWidth;H=c.height=innerHeight;}
size();addEventListener('resize',size);
addEventListener('pointermove',e=>mx=e.clientX/W);
const stars=Array.from({length:170},()=>({x:Math.random(),y:Math.random()*.7,r:Math.random()*1.3+.2,t:Math.random()*6.28}));
const bands=[{c:'62,233,255',o:.5,sp:1,a:70,y:.30},{c:'93,242,160',o:.5,sp:1.4,a:95,y:.26},{c:'255,92,221',o:.42,sp:.8,a:60,y:.36},{c:'157,80,255',o:.4,sp:1.8,a:80,y:.32}];
function frame(){
 t+=.006;x.fillStyle='#05080f';x.fillRect(0,0,W,H);
 for(const s of stars){s.t+=.02;const a=.25+Math.sin(s.t)*.28;x.fillStyle='rgba(220,235,255,'+a+')';x.beginPath();x.arc(s.x*W,s.y*H,s.r,0,6.28);x.fill();}
 x.globalCompositeOperation='lighter';
 bands.forEach((b,bi)=>{
  for(let i=0;i<=W;i+=7){
   const ph=t*b.sp+bi;const base=H*b.y;
   const yy=base+Math.sin(i*.006+ph)*b.a+Math.sin(i*.014+ph*1.7+mx*7)*b.a*.55;
   const g=x.createLinearGradient(0,yy-20,0,yy+300);
   g.addColorStop(0,`rgba(${b.c},0)`);g.addColorStop(.12,`rgba(${b.c},${b.o*.6})`);g.addColorStop(1,`rgba(${b.c},0)`);
   x.fillStyle=g;x.fillRect(i,yy-20,8,320);
  }
 });
 x.globalCompositeOperation='source-over';requestAnimationFrame(frame);
}
frame();