(function(){
"use strict";
var D=document,R=document.documentElement;
if(R.hasAttribute("data-b9"))return;
R.setAttribute("data-b9","1");
var px=-9999,py=-9999;
addEventListener("pointermove",function(e){px=e.clientX;py=e.clientY},{passive:true});

var UP={
  neural:function(g,A){var c=A.ctx;
    A.P.forEach(function(a){a.x+=a.vx;a.y+=a.vy;
      if(a.x<0||a.x>A.W)a.vx*=-1; if(a.y<0||a.y>A.H)a.vy*=-1;
      var dx=a.x-px,dy=a.y-py,d2=dx*dx+dy*dy;
      if(d2<26000){var f=(26000-d2)/26000;a.x+=dx*.012*f;a.y+=dy*.012*f}
      c.globalAlpha=.3+a.r*.18;c.fillStyle=g;
      c.beginPath();c.arc(a.x,a.y,a.r,0,6.283);c.fill()});
    c.strokeStyle=g;
    for(var i=0;i<A.P.length;i++)for(var j=i+1;j<A.P.length;j++){
      var a=A.P[i],b=A.P[j],ex=a.x-b.x,ey=a.y-b.y,dd=ex*ex+ey*ey;
      if(dd<30000){var t=1-dd/30000;c.globalAlpha=t*t*.5;c.lineWidth=.35+t*1.2;
        c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke()}}
    if(px>0){c.globalAlpha=.5;c.fillStyle=g;c.beginPath();c.arc(px,py,2.4,0,6.283);c.fill()}},

  plexus:function(g,A){var c=A.ctx;c.fillStyle=g;c.strokeStyle=g;
    A.P.forEach(function(a){a.x+=a.vx*.7;a.y+=a.vy*.7;
      if(a.x<0||a.x>A.W)a.vx*=-1; if(a.y<0||a.y>A.H)a.vy*=-1;
      var d=Math.hypot(a.x-px,a.y-py);
      var lit=d<160?1-d/160:0;
      c.globalAlpha=.25+lit*.6;c.beginPath();c.arc(a.x,a.y,1.3+lit*1.6,0,6.283);c.fill()});
    for(var i=0;i<A.P.length;i++){
      var a=A.P[i];
      for(var k=0;k<4;k++){var b=A.P[(i*5+k*3)%A.P.length];if(!b)continue;
        var dd=Math.hypot(a.x-b.x,a.y-b.y);
        if(dd<130){c.globalAlpha=(1-dd/130)*.22;c.lineWidth=.5;
          c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke()}}}},

  konstelasi:function(g,A){var c=A.ctx;c.fillStyle=g;c.strokeStyle=g;
    A.P.forEach(function(a,i){a.a+=.012;
      var tw=.2+Math.abs(Math.sin(a.a))*.7;
      c.globalAlpha=tw;c.beginPath();c.arc(a.x,a.y,a.r*.8,0,6.283);c.fill();
      c.globalAlpha=tw*.12;c.lineWidth=.7;
      var b=A.P[(i*11+5)%A.P.length];
      if(b&&i%2===0){c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke()}})},

  sarang:function(g,A){A.t+=.012;var c=A.ctx,cx=A.W/2,cy=A.H*.42;c.strokeStyle=g;
    for(var i=0;i<14;i++){var an=i/14*6.283+A.t*.18;c.globalAlpha=.045;c.lineWidth=.7;
      c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+Math.cos(an)*A.W,cy+Math.sin(an)*A.W);c.stroke()}
    for(var r=36;r<A.W;r+=42){var w=.4+Math.sin(A.t*2+r*.01)*.4;
      c.globalAlpha=.05+w*.06;c.lineWidth=1;
      c.beginPath();c.arc(cx,cy,r,0,6.283);c.stroke()}
    c.fillStyle=g;
    A.P.forEach(function(a,i){var an=A.t*(1+i%3)+i;
      var rr=40+(i%8)*44;
      c.globalAlpha=.35;c.beginPath();
      c.arc(cx+Math.cos(an)*rr,cy+Math.sin(an)*rr*.8,a.r*.9,0,6.283);c.fill()})},

  jaring3d:function(g,A){A.t+=.014;var c=A.ctx,cx=A.W/2,cy=A.H*.42;c.fillStyle=g;
    for(var i=-9;i<=9;i++)for(var j=0;j<12;j++){
      var z=(j+A.t*2.4)%12,k=Math.pow(z/12,2);
      var y=cy+k*(A.H-cy),x=cx+i*(7+k*76);
      c.globalAlpha=.3*(1-z/12);c.beginPath();c.arc(x,y,1.1+k*1.6,0,6.283);c.fill()}}
};

function boot(){
  if(!window.__bcNet)return;
  Object.assign(window.__bcNet,UP);
  if(!localStorage.getItem("alf.net")) window.__bcNetSet("neural");
  setTimeout(function(){
    var old=document.querySelector(".bc-net-pick");
    if(old&&old.parentElement)old.parentElement.remove();
    window.__bcNetRefresh&&window.__bcNetRefresh();
  },900);
}
if(D.readyState==="loading")D.addEventListener("DOMContentLoaded",boot);else boot();
})();
