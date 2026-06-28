const c=document.getElementById('c'),x=c.getContext('2d');
let W,H,cx,cy,P=[],steer={x:0,y:0},t=0;
function np(z){return {a:Math.random()*6.28,r:50+Math.random()*70,z:z===undefined?Math.random():z,h:Math.random()};}
function size(){W=c.width=innerWidth;H=c.height=innerHeight;cx=W/2;cy=H/2;P=[];for(let i=0;i<520;i++)P.push(np());}
addEventListener('pointermove',e=>{steer.x=(e.clientX/W-.5);steer.y=(e.clientY/H-.5);});
function frame(){
 t+=.01;x.fillStyle='rgba(5,8,15,.32)';x.fillRect(0,0,W,H);
 x.globalCompositeOperation='lighter';
 const ox=steer.x*220,oy=steer.y*220;
 P.sort((a,b)=>b.z-a.z);
 for(const p of P){
  p.z-=0.0055;if(p.z<=0.02){Object.assign(p,np(1));}
  const persp=1/p.z,ang=p.a+t*1.6*(1-p.z);
  const px=cx+Math.cos(ang)*p.r*persp*.42+ox*(1-p.z);
  const py=cy+Math.sin(ang)*p.r*persp*.42+oy*(1-p.z);
  const close=1-p.z,size=Math.max(.6,persp*1.5);
  x.fillStyle=`hsla(${180+close*140+p.h*40},100%,${48+close*22}%,${Math.min(1,close*1.3)})`;
  x.beginPath();x.arc(px,py,size,0,6.28);x.fill();
 }
 x.globalCompositeOperation='source-over';requestAnimationFrame(frame);
}
size();addEventListener('resize',size);frame();