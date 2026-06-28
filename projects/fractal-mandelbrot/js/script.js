const c=document.getElementById('c'),x=c.getContext('2d');
let W,H,buf,bw,bh,bctx,centerX=-0.6,centerY=0,scale=3.2,need=true;
const tmp=document.createElement('canvas'),tctx=tmp.getContext('2d');
function size(){W=c.width=innerWidth;H=c.height=innerHeight;bw=tmp.width=Math.min(560,W);bh=tmp.height=Math.round(bw*H/W);buf=tctx.createImageData(bw,bh);need=true;}
function render(){
 const maxI=Math.min(500,Math.round(90+Math.log2(3.2/scale)*55));
 const aspect=H/W;const sx=scale,sy=scale*aspect;
 const data=buf.data;
 for(let py=0;py<bh;py++){
  const y0=centerY+(py/bh-0.5)*sy;
  for(let px=0;px<bw;px++){
   const x0=centerX+(px/bw-0.5)*sx;
   let zx=0,zy=0,i=0;
   while(zx*zx+zy*zy<=4&&i<maxI){const t=zx*zx-zy*zy+x0;zy=2*zx*zy+y0;zx=t;i++;}
   const o=(py*bw+px)*4;
   if(i>=maxI){data[o]=0;data[o+1]=0;data[o+2]=8;data[o+3]=255;}
   else{
    const sm=i+1-Math.log(Math.log(Math.sqrt(zx*zx+zy*zy)))/Math.log(2);
    const h=(200+sm*9)%360,l=Math.min(60,sm*4);
    const [r,g,b]=hsl(h,90,l);data[o]=r;data[o+1]=g;data[o+2]=b;data[o+3]=255;
   }
  }
 }
 tctx.putImageData(buf,0,0);
 x.imageSmoothingEnabled=true;x.clearRect(0,0,W,H);x.drawImage(tmp,0,0,bw,bh,0,0,W,H);
}
function hsl(h,s,l){s/=100;l/=100;const k=n=>(n+h/30)%12;const a=s*Math.min(l,1-l);const f=n=>l-a*Math.max(-1,Math.min(k(n)-3,Math.min(9-k(n),1)));return[Math.round(f(0)*255),Math.round(f(8)*255),Math.round(f(4)*255)];}
function loop(){if(need){need=false;render();}requestAnimationFrame(loop);}
size();addEventListener('resize',size);
c.addEventListener('wheel',e=>{e.preventDefault();const r=1-Math.sign(e.deltaY)*0.18;const mx=centerX+(e.clientX/W-0.5)*scale,my=centerY+(e.clientY/H-0.5)*scale*(H/W);centerX=mx+(centerX-mx)*r;centerY=my+(centerY-my)*r;scale*=r;need=true;},{passive:false});
let drag=false,lx,ly;
c.addEventListener('pointerdown',e=>{drag=true;lx=e.clientX;ly=e.clientY;});
addEventListener('pointermove',e=>{if(!drag)return;centerX-=(e.clientX-lx)/W*scale;centerY-=(e.clientY-ly)/H*scale*(H/W);lx=e.clientX;ly=e.clientY;need=true;});
addEventListener('pointerup',()=>drag=false);
c.addEventListener('dblclick',()=>{centerX=-0.6;centerY=0;scale=3.2;need=true;});
loop();