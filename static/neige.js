/* Neige de Noël derrière le texte du bandeau d'accueil (Paul, 16/12/2026). */
(function(){
  var bg=document.querySelector('.hero-bg');
  if(!bg||(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches))return;
  var c=document.createElement('canvas');c.setAttribute('aria-hidden','true');
  c.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none';
  bg.appendChild(c);
  var x=c.getContext('2d'),W,H,d=window.devicePixelRatio||1,F=[];
  function size(){W=bg.clientWidth;H=bg.clientHeight;c.width=W*d;c.height=H*d;x.setTransform(d,0,0,d,0,0);}
  size();addEventListener('resize',size);
  for(var i=0,n=Math.round(Math.min(45,W/22));i<n;i++)F.push({x:Math.random()*W,y:Math.random()*H,r:5+Math.random()*7,v:.35+Math.random()*.6,s:Math.random()*6,a:Math.random()*6,o:.55+Math.random()*.35});
  function flake(f){x.save();x.translate(f.x,f.y);x.rotate(f.a);x.strokeStyle='rgba(255,255,255,'+f.o+')';x.lineWidth=1.8;x.lineCap='round';x.beginPath();
    for(var k=0;k<6;k++){x.moveTo(0,0);x.lineTo(f.r,0);x.moveTo(f.r*.55,0);x.lineTo(f.r*.8,f.r*.22);x.moveTo(f.r*.55,0);x.lineTo(f.r*.8,-f.r*.22);x.rotate(Math.PI/3);}
    x.stroke();x.restore();}
  var t=0;
  (function loop(){t+=.01;x.clearRect(0,0,W,H);
    F.forEach(function(f){f.y+=f.v;f.x+=Math.sin(t+f.s)*.3;f.a+=.004;if(f.y>H+12){f.y=-12;f.x=Math.random()*W;}flake(f);});
    requestAnimationFrame(loop);})();
})();
