const c=document.getElementById('c'),x=c.getContext('2d');
let W,H,P=[],hole={x:0,y:0};
function size(){W=c.width=innerWidth;H=c.height=innerHeight;hole.x=W/2;hole.y=H/2;init();}
function spawn(p){const a=Math.random()*6.28,r=Math.max(W,H)*(.45+Math.random()*.6);p.x=hole.x+Math.cos(a)*r;p.y=hole.y+Math.sin(a)*r;const t=a+1.5708;const s=.6+Math.random()*1.4;p.vx=Math.cos(t)*s;p.vy=Math.sin(t)*s;}
function init(){P=[];const n=Math.min(1500,Math.floor(W*H/1300));for(let i=0;i<n;i++){P[i]={};spawn(P[i]);}}
addEventListener('pointermove',e=>{hole.x=e.clientX;hole.y=e.clientY;});
function frame(){
 x.fillStyle='rgba(5,8,15,.22)';x.fillRect(0,0,W,H);
 x.globalCompositeOperation='lighter';
 for(const p of P){
  const dx=hole.x-p.x,dy=hole.y-p.y,d2=dx*dx+dy*dy,d=Math.sqrt(d2)||1;
  const f=Math.min(2.6,2600/d2);p.vx+=dx/d*f;p.vy+=dy/d*f;p.vx*=.9985;p.vy*=.9985;
  p.x+=p.vx;p.y+=p.vy;
  const close=Math.max(0,1-d/340);
  const r=(90+close*165)|0,g=(140+close*115)|0;
  x.fillStyle=`rgba(${r},${g},255,${.45+close*.55})`;
  x.beginPath();x.arc(p.x,p.y,1+close*2.4,0,6.28);x.fill();
  if(d<24)spawn(p);
 }
 x.globalCompositeOperation='source-over';
 const g=x.createRadialGradient(hole.x,hole.y,0,hole.x,hole.y,64);
 g.addColorStop(0,'#000');g.addColorStop(.5,'#000');g.addColorStop(.58,'rgba(62,233,255,.55)');g.addColorStop(.72,'rgba(255,92,221,.22)');g.addColorStop(1,'transparent');
 x.fillStyle=g;x.beginPath();x.arc(hole.x,hole.y,64,0,6.28);x.fill();
 x.fillStyle='#000';x.beginPath();x.arc(hole.x,hole.y,20,0,6.28);x.fill();
 x.strokeStyle='rgba(180,230,255,.85)';x.lineWidth=1.5;x.beginPath();x.arc(hole.x,hole.y,22,0,6.28);x.stroke();
 requestAnimationFrame(frame);
}
size();addEventListener('resize',size);frame();