const trail=document.getElementById('c'),tc=trail.getContext('2d');
const rod=document.getElementById('c2'),rc=rod.getContext('2d');
let W,H,cx,cy,P=[];
function size(){W=trail.width=rod.width=innerWidth;H=trail.height=rod.height=innerHeight;cx=W/2;cy=H*0.34;tc.clearRect(0,0,W,H);}
function mk(a1,a2,hue){return {a1,a2,a1v:0,a2v:0,L1:Math.min(W,H)*0.18,L2:Math.min(W,H)*0.18,m1:10,m2:10,hue,px:null,py:null};}
function reset(){P=[mk(Math.PI*0.7,Math.PI*0.7,190)];tc.clearRect(0,0,W,H);}
size();addEventListener('resize',()=>{size();reset();});
addEventListener('pointerdown',()=>{const h=(P.length*47+200)%360;const base=P[0];P.push(mk(base.a1+0.001*P.length,base.a2,h));});
function step(p){
 const g=1,dt=0.18;
 for(let s=0;s<3;s++){
  const {a1,a2,a1v,a2v,m1,m2,L1,L2}=p;
  const d=a1-a2;
  let n1=-g*(2*m1+m2)*Math.sin(a1)-m2*g*Math.sin(a1-2*a2)-2*Math.sin(d)*m2*(a2v*a2v*L2+a1v*a1v*L1*Math.cos(d));
  let den1=L1*(2*m1+m2-m2*Math.cos(2*a1-2*a2));
  let n2=2*Math.sin(d)*(a1v*a1v*L1*(m1+m2)+g*(m1+m2)*Math.cos(a1)+a2v*a2v*L2*m2*Math.cos(d));
  let den2=L2*(2*m1+m2-m2*Math.cos(2*a1-2*a2));
  p.a1v+=(n1/den1)*dt;p.a2v+=(n2/den2)*dt;
  p.a1v*=0.9999;p.a2v*=0.9999;
  p.a1+=p.a1v*dt;p.a2+=p.a2v*dt;
 }
}
function frame(){
 // fade trails
 tc.fillStyle='rgba(5,8,15,.045)';tc.fillRect(0,0,W,H);
 rc.clearRect(0,0,W,H);
 for(const p of P){
  step(p);
  const x1=cx+p.L1*Math.sin(p.a1),y1=cy+p.L1*Math.cos(p.a1);
  const x2=x1+p.L2*Math.sin(p.a2),y2=y1+p.L2*Math.cos(p.a2);
  if(p.px!=null){tc.strokeStyle=`hsla(${p.hue},100%,65%,.9)`;tc.lineWidth=2;tc.beginPath();tc.moveTo(p.px,p.py);tc.lineTo(x2,y2);tc.stroke();}
  p.px=x2;p.py=y2;
  rc.strokeStyle='rgba(200,215,245,.5)';rc.lineWidth=2;rc.beginPath();rc.moveTo(cx,cy);rc.lineTo(x1,y1);rc.lineTo(x2,y2);rc.stroke();
  rc.fillStyle=`hsl(${p.hue},100%,68%)`;rc.beginPath();rc.arc(x2,y2,6,0,6.28);rc.fill();
  rc.fillStyle='#cdd6ec';rc.beginPath();rc.arc(x1,y1,4,0,6.28);rc.fill();
 }
 rc.fillStyle='#3ee9ff';rc.beginPath();rc.arc(cx,cy,5,0,6.28);rc.fill();
 requestAnimationFrame(frame);
}
reset();frame();