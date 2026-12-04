(function(){
"use strict";
var D=document,R=document.documentElement;
if(R.hasAttribute("data-b10"))return;
R.setAttribute("data-b10","1");
var px=-9999,py=-9999;
addEventListener("pointermove",function(e){px=e.clientX;py=e.clientY},{passive:true});

var MORE={
  ombak:function(g,A){A.t+=.03;var c=A.ctx;c.strokeStyle=g;
    for(var k=0;k<3;k++){c.globalAlpha=.07;c.lineWidth=1+k*.5;c.beginPath();
      for(var x=0;x<=A.W;x+=10){var y=A.H*.5+Math.sin(x*.014+A.t+k*1.6)*(70+k*26);
        x?c.lineTo(x,y):c.moveTo(x,y)}c.stroke()}},
  geometri:function(g,A){A.t+=.01;var c=A.ctx,cx=A.W/2,cy=A.H/2;c.strokeStyle=g;c.lineWidth=1.2;
    for(var s=0;s<3;s++){var r=90+s*70,n=5+s;c.globalAlpha=.08;c.beginPath();
      for(var i=0;i<=n;i++){var an=i/n*6.283+A.t*(s%2?-1:1);
        var x=cx+Math.cos(an)*r,y=cy+Math.sin(an)*r;
        i?c.lineTo(x,y):c.moveTo(x,y)}c.stroke()}},
  runtuh:function(g,A){var c=A.ctx;c.fillStyle=g;
    A.P.forEach(function(a){a.y+=a.r*2.2;if(a.y>A.H){a.y=-14;a.x=Math.round(Math.random()*A.W/18)*18}
      c.globalAlpha=.16;c.fillRect(a.x,a.y,14,7)})},
  lensa:function(g,A){A.t+=.02;var c=A.ctx,cx=A.W/2,cy=A.H/2;c.strokeStyle=g;
    for(var i=0;i<9;i++){var r=(A.t*30+i*40)%380;
      c.globalAlpha=Math.max(0,.16-r/2400);c.lineWidth=1.5;
      c.beginPath();c.arc(cx,cy,r,0,6.283);c.stroke()}},
  sutra:function(g,A){A.t+=.012;var c=A.ctx;c.strokeStyle=g;c.lineWidth=1.4;
    for(var i=0;i<8;i++){c.globalAlpha=.06;c.beginPath();
      for(var x=0;x<=A.W;x+=12){var y=A.H*(i+1)/9+Math.sin(x*.009+A.t*2+i*1.1)*34;
        x?c.lineTo(x,y):c.moveTo(x,y)}c.stroke()}},
  bintik3d:function(g,A){A.t+=.008;var c=A.ctx,cx=A.W/2,cy=A.H/2;c.fillStyle=g;
    A.P.forEach(function(a,i){var an=A.t+i*.4,r=60+(i%11)*28;
      var x=cx+Math.cos(an)*r,y=cy+Math.sin(an)*r*.5;
      c.globalAlpha=.2+.3*Math.abs(Math.sin(an));c.beginPath();c.arc(x,y,1.5,0,6.283);c.fill()})},
  lubang:function(g,A){A.t+=.02;var c=A.ctx,cx=A.W/2,cy=A.H/2;c.strokeStyle=g;
    c.globalAlpha=.3;c.lineWidth=2;c.beginPath();c.arc(cx,cy,26,0,6.283);c.stroke();
    for(var i=0;i<5;i++){var r=40+i*34,a=A.t*(1+i*.3);
      c.globalAlpha=.12;c.lineWidth=1;
      c.beginPath();c.arc(cx,cy,r,a,a+1.1);c.stroke()}},
  pilar:function(g,A){A.t+=.04;var c=A.ctx;c.fillStyle=g;
    for(var i=0;i<26;i++){var h=(Math.sin(A.t+i*.9)*.5+.5)*A.H*.7+10;
      c.globalAlpha=.06;c.fillRect(i*A.W/26,A.H-h,A.W/26-6,h)}},
  kaligrafi:function(g,A){A.t+=.013;var c=A.ctx;c.strokeStyle=g;c.lineWidth=2;
    A.P.slice(0,7).forEach(function(a,i){c.globalAlpha=.1;c.beginPath();c.moveTo(a.x,a.y);
      var x=a.x,y=a.y,an=A.t+i;
      for(var k=0;k<8;k++){an+=Math.sin(k*.9+A.t)*.7;x+=Math.cos(an)*20;y+=Math.sin(an)*20;c.lineTo(x,y)}
      c.stroke()})},
  sinar:function(g,A){A.t+=.006;var c=A.ctx,cx=A.W/2,cy=A.H*.45;c.strokeStyle=g;
    for(var i=0;i<18;i++){var an=i/18*6.283+A.t;c.globalAlpha=.06;c.lineWidth=1;
      c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+Math.cos(an)*A.W,cy+Math.sin(an)*A.W);c.stroke()}}
};
var NM=[["ombak","Ombak"],["geometri","Geometri"],["runtuh","Runtuh"],["lensa","Lensa"],
  ["sutra","Sutra"],["bintik3d","Awan Titik"],["lubang","Lubang"],["pilar","Pilar"],
  ["kaligrafi","Kaligrafi"],["sinar","Sinar"]];

function trap(){
  D.addEventListener("keydown",function(e){
    if(e.key!=="Tab")return;
    var box=D.getElementById("bc-pal").classList.contains("on")?D.getElementById("bc-pal")
      :D.getElementById("bc-sheet").classList.contains("on")?D.getElementById("bc-sheet"):null;
    if(!box)return;
    var f=box.querySelectorAll('a,button,input,select,textarea,[tabindex]:not([tabindex="-1"])');
    if(!f.length)return;
    var first=f[0],last=f[f.length-1];
    if(e.shiftKey&&D.activeElement===first){e.preventDefault();last.focus()}
    else if(!e.shiftKey&&D.activeElement===last){e.preventDefault();first.focus()}
  });
}

function boot(){
  if(!window.__bcNet)return;
  Object.assign(window.__bcNet,MORE);
  window.__bcNetNames.push.apply(window.__bcNetNames,NM);
  setTimeout(function(){
    var o=document.querySelector(".bc-net-pick");
    if(o&&o.parentElement)o.parentElement.remove();
    window.__bcNetRefresh&&window.__bcNetRefresh();
  },1100);
  trap();
}
if(D.readyState==="loading")D.addEventListener("DOMContentLoaded",boot);else boot();
})();
