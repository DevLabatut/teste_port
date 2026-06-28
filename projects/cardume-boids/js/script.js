const c=document.getElementById('c'),x=c.getContext('2d');
let W,H,B=[],m={x:-1e3,y:-1e3,on:false,flee:false};
function size(){W=c.width=innerWidth;H=c.height=innerHeight;}
size();addEventListener('resize',size);
const N=Math.min(220,Math.floor(innerWidth/7));
for(let i=0;i<N;i++)B.push({x:Math.random()*W,y:Math.random()*H,vx:Math.random()*2-1,vy:Math.random()*2-1,h:185+Math.random()*150});
addEventListener('pointermove',e=>{m.x=e.clientX;m.y=e.clientY;m.on=true;});
addEventListener('pointerdown',()=>m.flee=true);addEventListener('pointerup',()=>m.flee=false);
function frame(){
 x.fillStyle='rgba(5,8,15,.26)';x.fillRect(0,0,W,H);
 for(const b of B){
  let ax=0,ay=0,cX=0,cY=0,sx=0,sy=0,n=0;
  for(const o of B){if(o===b)continue;const dx=o.x-b.x,dy=o.y-b.y,d=Math.hypot(dx,dy);
   if(d<62&&d>0){ax+=o.vx;ay+=o.vy;cX+=o.x;cY+=o.y;n++;if(d<24){sx-=dx/d;sy-=dy/d;}}}
  if(n){ax/=n;ay/=n;cX/=n;cY/=n;b.vx+=(ax-b.vx)*.045;b.vy+=(ay-b.vy)*.045;b.vx+=(cX-b.x)*.0008;b.vy+=(cY-b.y)*.0008;}
  b.vx+=sx*.07;b.vy+=sy*.07;
  if(m.on){const dx=m.x-b.x,dy=m.y-b.y,d=Math.hypot(dx,dy)||1;if(d<170){const f=(m.flee?-1:1)*.16*(1-d/170);b.vx+=dx/d*f;b.vy+=dy/d*f;}}
  const sp=Math.hypot(b.vx,b.vy),mx=3.4;if(sp>mx){b.vx=b.vx/sp*mx;b.vy=b.vy/sp*mx;}if(sp<1.2){b.vx*=1.05;b.vy*=1.05;}
  b.x+=b.vx;b.y+=b.vy;
  if(b.x<-10)b.x=W+10;if(b.x>W+10)b.x=-10;if(b.y<-10)b.y=H+10;if(b.y>H+10)b.y=-10;
  const ang=Math.atan2(b.vy,b.vx);
  x.save();x.translate(b.x,b.y);x.rotate(ang);
  x.fillStyle=`hsla(${b.h},100%,66%,.92)`;x.shadowColor=`hsl(${b.h},100%,60%)`;x.shadowBlur=8;
  x.beginPath();x.moveTo(8,0);x.lineTo(-6,4.5);x.lineTo(-6,-4.5);x.closePath();x.fill();x.restore();
 }
 x.shadowBlur=0;requestAnimationFrame(frame);
}
frame();