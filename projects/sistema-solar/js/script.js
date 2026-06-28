const c=document.getElementById("sky"),x=c.getContext("2d");
let W,H,cx,cy;function size(){W=c.width=innerWidth;H=c.height=innerHeight;cx=W/2;cy=H/2;}
size();addEventListener("resize",size);
const PLANETS=[
 {n:"Mercúrio",r:4,d:60,c:"#b0a48f",sp:4.1,info:"O menor planeta, mais próximo do Sol."},
 {n:"Vênus",r:7,d:88,c:"#e6c27a",sp:1.6,info:"O mais quente, com atmosfera densa de CO₂."},
 {n:"Terra",r:7.5,d:120,c:"#3ee9ff",sp:1.0,info:"Nosso lar. O único com vida conhecida."},
 {n:"Marte",r:6,d:152,c:"#ff6b5a",sp:0.53,info:"O planeta vermelho, com os maiores vulcões."},
 {n:"Júpiter",r:18,d:210,c:"#d9a066",sp:0.084,info:"O gigante gasoso, maior planeta do sistema."},
 {n:"Saturno",r:15,d:270,c:"#e8d9a0",sp:0.034,ring:true,info:"Famoso pelos seus anéis de gelo e rocha."},
 {n:"Urano",r:11,d:320,c:"#9fe6e0",sp:0.012,info:"Gira 'deitado', inclinado quase 98°."},
 {n:"Netuno",r:11,d:365,c:"#5c7bff",sp:0.006,info:"O mais distante, com ventos super velozes."}
];
const stars=Array.from({length:220},()=>({x:Math.random(),y:Math.random(),r:Math.random()*1.2+.2,t:Math.random()*6.28}));
let speed=1,paused=false,ang=PLANETS.map(()=>Math.random()*6.28),t=0,sel=-1;
document.getElementById("speed").addEventListener("input",e=>speed=+e.target.value);
document.getElementById("pause").addEventListener("click",e=>{paused=!paused;e.target.textContent=paused?"Continuar":"Pausar";});
c.addEventListener("click",e=>{
  let best=-1,bd=20;
  PLANETS.forEach((p,i)=>{const px=cx+Math.cos(ang[i])*p.d,py=cy+Math.sin(ang[i])*p.d*.55;const dd=Math.hypot(e.clientX-px,e.clientY-py);if(dd<p.r+10&&dd<bd){bd=dd;best=i;}});
  sel=best;const info=document.getElementById("info");
  if(best>=0){info.classList.add("show");info.innerHTML="<b>"+PLANETS[best].n+"</b><br>"+PLANETS[best].info;}else info.classList.remove("show");
});
function draw(){
  t+=.016;
  x.fillStyle="#05080f";x.fillRect(0,0,W,H);
  stars.forEach(s=>{s.t+=.02;const a=.3+Math.sin(s.t)*.3;x.fillStyle="rgba(220,235,255,"+a+")";x.beginPath();x.arc(s.x*W,s.y*H,s.r,0,6.28);x.fill();});
  // orbits
  PLANETS.forEach(p=>{x.strokeStyle="rgba(140,160,220,.1)";x.lineWidth=1;x.beginPath();x.ellipse(cx,cy,p.d,p.d*.55,0,0,6.28);x.stroke();});
  // sun
  const g=x.createRadialGradient(cx,cy,0,cx,cy,40);g.addColorStop(0,"#fff3c4");g.addColorStop(.4,"#ffd27a");g.addColorStop(1,"rgba(255,160,60,0)");
  x.fillStyle=g;x.beginPath();x.arc(cx,cy,40,0,6.28);x.fill();
  x.fillStyle="#ffcf6b";x.beginPath();x.arc(cx,cy,16,0,6.28);x.fill();
  PLANETS.forEach((p,i)=>{
    if(!paused)ang[i]+=p.sp*0.01*speed;
    const px=cx+Math.cos(ang[i])*p.d,py=cy+Math.sin(ang[i])*p.d*.55;
    if(p.ring){x.strokeStyle="rgba(232,217,160,.5)";x.lineWidth=3;x.beginPath();x.ellipse(px,py,p.r+9,p.r+3,.5,0,6.28);x.stroke();}
    x.fillStyle=p.c;x.beginPath();x.arc(px,py,p.r,0,6.28);x.fill();
    if(sel===i){x.strokeStyle="#3ee9ff";x.lineWidth=2;x.beginPath();x.arc(px,py,p.r+6,0,6.28);x.stroke();
      x.fillStyle="#eef1fb";x.font="12px monospace";x.fillText(p.n,px+p.r+8,py+4);}
  });
  requestAnimationFrame(draw);
}
draw();
