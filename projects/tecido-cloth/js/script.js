const c=document.getElementById('c'),x=c.getContext('2d');
let W,H,pts=[],cons=[],COLS,ROWS,SP,off,grab=null,tear=false,mouse={x:0,y:0,px:0,py:0,down:false};
function build(){
 W=c.width=innerWidth;H=c.height=innerHeight;
 SP=Math.max(22,Math.min(34,Math.floor(W/34)));
 COLS=Math.floor(W*0.7/SP);ROWS=Math.floor(H*0.55/SP);
 const startX=(W-COLS*SP)/2,startY=H*0.13;
 pts=[];cons=[];
 for(let r=0;r<=ROWS;r++)for(let col=0;col<=COLS;col++){
  const px=startX+col*SP,py=startY+r*SP;
  pts.push({x:px,y:py,ox:px,oy:py,pin:r===0&&col%2===0});
 }
 const idx=(r,col)=>r*(COLS+1)+col;
 for(let r=0;r<=ROWS;r++)for(let col=0;col<=COLS;col++){
  if(col<COLS)cons.push({a:idx(r,col),b:idx(r,col+1),len:SP,on:true});
  if(r<ROWS)cons.push({a:idx(r,col),b:idx(r+1,col),len:SP,on:true});
 }
}
build();addEventListener('resize',build);
function setM(e){mouse.px=mouse.x;mouse.py=mouse.y;mouse.x=e.clientX;mouse.y=e.clientY;}
c.addEventListener('pointerdown',e=>{setM(e);mouse.down=true;
 if(tear)return;
 let best=null,bd=40;for(const p of pts){const d=Math.hypot(p.x-mouse.x,p.y-mouse.y);if(d<bd){bd=d;best=p;}}grab=best;});
addEventListener('pointermove',e=>{setM(e);
 if(mouse.down&&tear){for(const cc of cons){if(!cc.on)continue;const a=pts[cc.a],b=pts[cc.b];const mxp=(a.x+b.x)/2,myp=(a.y+b.y)/2;if(Math.hypot(mxp-mouse.x,myp-mouse.y)<26)cc.on=false;}}
});
addEventListener('pointerup',()=>{mouse.down=false;grab=null;});
function frame(){
 // physics
 for(const p of pts){if(p.pin)continue;const vx=(p.x-p.ox)*0.99,vy=(p.y-p.oy)*0.99;p.ox=p.x;p.oy=p.y;p.x+=vx;p.y+=vy+0.45;}
 if(grab){grab.x=mouse.x;grab.y=mouse.y;grab.ox=mouse.x;grab.oy=mouse.y;}
 for(let k=0;k<5;k++)for(const cc of cons){if(!cc.on)continue;const a=pts[cc.a],b=pts[cc.b];let dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1;const diff=(cc.len-d)/d*0.5;const ox=dx*diff,oy=dy*diff;if(!a.pin){a.x-=ox;a.y-=oy;}if(!b.pin){b.x+=ox;b.y+=oy;}}
 x.fillStyle='#05080f';x.fillRect(0,0,W,H);
 x.lineWidth=1.4;
 for(const cc of cons){if(!cc.on)continue;const a=pts[cc.a],b=pts[cc.b];const st=Math.min(1,Math.abs(Math.hypot(b.x-a.x,b.y-a.y)-cc.len)/18);
  x.strokeStyle=`hsla(${190-st*120},100%,${60}%,${.5+st*.5})`;x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke();}
 for(const p of pts){if(p.pin){x.fillStyle='#3ee9ff';x.beginPath();x.arc(p.x,p.y,3,0,6.28);x.fill();}}
 requestAnimationFrame(frame);
}
frame();
document.getElementById('tear').addEventListener('click',function(){tear=!tear;this.classList.toggle('on',tear);this.textContent=tear?'Rasgar: ON':'Rasgar';});
document.getElementById('reset').addEventListener('click',build);