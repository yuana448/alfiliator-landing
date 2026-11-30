(function(){
"use strict";
var D=document;
if(D.documentElement.hasAttribute("data-b4"))return;
D.documentElement.setAttribute("data-b4","1");
function $(s,c){return (c||D).querySelector(s)}

var EXTRA={
  glitch:function(g,A){var c=A.ctx;c.fillStyle=g;
    for(var i=0;i<9;i++){var y=Math.random()*A.H,h=2+Math.random()*7;
      c.globalAlpha=.07+Math.random()*.16;c.fillRect(Math.random()*40-20,y,A.W,h)}},
  scanline:function(g,A){A.t+=.6;var c=A.ctx;c.fillStyle=g;
    for(var y=0;y<A.H;y+=3){c.globalAlpha=.03;c.fillRect(0,y,A.W,1)}
    c.globalAlpha=.28;c.fillRect(0,A.t%A.H,A.W,2)},
  tunnel:function(g,A){A.t+=.02;var c=A.ctx,cx=A.W/2,cy=A.H/2;c.strokeStyle=g;c.lineWidth=1.2;
    for(var k=0;k<12;k++){var z=((k+A.t*4)%12)/12,s=Math.pow(z,2.4)*A.W*1.4;
      c.globalAlpha=.2*(1-z);c.strokeRect(cx-s/2,cy-s/2,s,s)}},
  vortex:function(g,A){A.t+=.02;var c=A.ctx,cx=A.W/2,cy=A.H/2;c.fillStyle=g;
    A.P.forEach(function(a,i){var r=20+(i%9)*34,an=A.t*(2-i%3)+i;
      c.globalAlpha=.26;c.beginPath();
      c.arc(cx+Math.cos(an)*r,cy+Math.sin(an)*r,1.4,0,6.283);c.fill()})},
  mosaik:function(g,A){var c=A.ctx,s=26;c.fillStyle=g;
    for(var x=0;x<A.W;x+=s)for(var y=0;y<A.H;y+=s){
      if(Math.random()>.86){c.globalAlpha=Math.random()*.22;c.fillRect(x,y,s-2,s-2)}}},
  jalur:function(g,A){A.t+=.01;var c=A.ctx;c.strokeStyle=g;c.lineWidth=1;
    A.P.slice(0,8).forEach(function(a,i){c.globalAlpha=.1;c.beginPath();c.moveTo(a.x,a.y);
      var x=a.x,y=a.y;
      for(var k=0;k<10;k++){x+=Math.sin(A.t+i+k*.5)*18;y+=Math.cos(A.t*.7+i+k*.4)*18;c.lineTo(x,y)}
      c.stroke()})},
  benteng:function(g,A){A.t+=.09;var c=A.ctx;c.fillStyle=g;
    for(var i=0;i<40;i++){var h=(Math.sin(A.t+i*.7)*.5+.5)*A.H*.55+6;
      c.globalAlpha=.14;c.fillRect(i*A.W/40+2,A.H-h,A.W/40-4,h)}},
  komet:function(g,A){var c=A.ctx;c.strokeStyle=g;c.lineWidth=1.4;
    A.P.slice(0,14).forEach(function(a){a.x-=2.6;a.y+=1.4;
      if(a.x<0||a.y>A.H){a.x=A.W+Math.random()*200;a.y=-20}
      c.globalAlpha=.28;c.beginPath();c.moveTo(a.x,a.y);c.lineTo(a.x+26,a.y-14);c.stroke()})},
  cermin:function(g,A){A.t+=.01;var c=A.ctx,cx=A.W/2,cy=A.H/2;c.strokeStyle=g;
    for(var i=0;i<8;i++){var an=i/8*6.283+A.t;c.globalAlpha=.06;c.beginPath();
      c.moveTo(cx,cy);c.lineTo(cx+Math.cos(an)*A.W,cy+Math.sin(an)*A.W);
      c.lineTo(cx+Math.cos(an+.35)*A.W,cy+Math.sin(an+.35)*A.W);c.closePath();c.stroke()}},
  teks:function(g,A){A.t+=.5;var c=A.ctx;c.fillStyle=g;c.font="600 42px 'Space Grotesk',sans-serif";
    ["ALFILIATOR","ATELIER","2030","SYSTEMS"].forEach(function(w,i){
      var x=A.W+140-((A.t*(1+i*.4))%(A.W+420));
      c.globalAlpha=.05;c.fillText(w,x,A.H*(.2+i*.22))})},
  hologram:function(g,A){A.t+=.05;var c=A.ctx;c.fillStyle=g;
    for(var y=0;y<A.H;y+=4){c.globalAlpha=.02+Math.abs(Math.sin(y*.06+A.t))*.07;c.fillRect(0,y,A.W,2)}},
  kubus:function(g,A){A.t+=.014;var c=A.ctx,cx=A.W/2,cy=A.H/2,s=Math.min(A.W,A.H)*.22;
    var v=[[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]];
    var e=[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];
    function pr(p){var x=p[0],y=p[1],z=p[2];
      var x2=x*Math.cos(A.t)-z*Math.sin(A.t),z2=x*Math.sin(A.t)+z*Math.cos(A.t);
      var y2=y*Math.cos(A.t*.7)-z2*Math.sin(A.t*.7);
      var sc=1/(1.9+z2*.4);return [cx+x2*s*sc,cy+y2*s*sc]}
    c.strokeStyle=g;c.globalAlpha=.18;c.lineWidth=1;
    e.forEach(function(ed){var a=pr(v[ed[0]]),b=pr(v[ed[1]]);
      c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()})},
  sonar:function(g,A){A.t+=.02;var c=A.ctx,cx=A.W/2,cy=A.H*.5,r=Math.min(A.W,A.H)*.4;
    c.strokeStyle=g;c.lineWidth=1;
    for(var i=1;i<=3;i++){c.globalAlpha=.06;c.beginPath();c.arc(cx,cy,r*i/3,0,6.283);c.stroke()}
    c.globalAlpha=.28;c.beginPath();c.moveTo(cx,cy);
    c.lineTo(cx+Math.cos(A.t)*r,cy+Math.sin(A.t)*r);c.stroke();
    c.fillStyle=g;
    A.P.slice(0,10).forEach(function(a){var d=Math.hypot(a.x-cx,a.y-cy);
      if(d<r){c.globalAlpha=.35;c.beginPath();c.arc(a.x,a.y,2,0,6.283);c.fill()}})},
  serat:function(g,A){A.t+=.012;var c=A.ctx;c.strokeStyle=g;c.lineWidth=.6;
    for(var i=0;i<14;i++){c.globalAlpha=.05;c.beginPath();
      for(var y=0;y<=A.H;y+=14){var x=A.W*(i/14)+Math.sin(y*.01+A.t+i)*22;
        y?c.lineTo(x,y):c.moveTo(x,y)}c.stroke()}},
  kilat:function(g,A){if(Math.random()<.06){A.fl={x:Math.random()*A.W,pts:[]};
      for(var y=0;y<A.H;y+=26)A.fl.pts.push([A.fl.x+(Math.random()-.5)*60,y])}
    if(!A.fl)return;var c=A.ctx;c.strokeStyle=g;c.lineWidth=1.4;c.globalAlpha=.3;
    c.beginPath();A.fl.pts.forEach(function(p,i){i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])});c.stroke()},
  pasir:function(g,A){var c=A.ctx;c.fillStyle=g;
    A.P.forEach(function(a){a.y+=1.6;if(a.y>A.H){a.y=0;a.x=Math.round(Math.random()*A.W/8)*8}
      c.globalAlpha=.16;c.fillRect(a.x,a.y,2,4)})},
  lingkar:function(g,A){A.t+=.014;var c=A.ctx,cx=A.W/2,cy=A.H/2;c.strokeStyle=g;c.lineWidth=2;
    for(var i=0;i<7;i++){var r=50+i*52,a=A.t*(i%2?1:-1)+i;
      c.globalAlpha=.1;c.beginPath();c.arc(cx,cy,r,a,a+1.6);c.stroke()}},
  barcode:function(g,A){A.t+=.08;var c=A.ctx;c.fillStyle=g;
    for(var i=0;i<60;i++){var w=2+((i*7)%5);
      c.globalAlpha=.04+Math.abs(Math.sin(A.t+i*.3))*.14;c.fillRect(i*A.W/60,A.H*.25,w,A.H*.5)}},
  kristal:function(g,A){A.t+=.009;var c=A.ctx;c.strokeStyle=g;c.lineWidth=1;
    A.P.slice(0,12).forEach(function(a,i){var an=A.t+i;c.globalAlpha=.09;c.beginPath();
      c.moveTo(a.x,a.y);
      for(var k=0;k<3;k++)c.lineTo(a.x+Math.cos(an+k*2.09)*34,a.y+Math.sin(an+k*2.09)*34);
      c.closePath();c.stroke()})},
  gelap:function(g,A){A.t+=.006;var c=A.ctx;
    A.P.slice(0,6).forEach(function(a,i){var r=90+Math.sin(A.t+i)*40;
      var gr=c.createRadialGradient(a.x,a.y,0,a.x,a.y,r);
      gr.addColorStop(0,g);gr.addColorStop(1,"rgba(0,0,0,0)");
      c.fillStyle=gr;c.globalAlpha=.07;c.beginPath();c.arc(a.x,a.y,r,0,6.283);c.fill()})},
  presisi:function(g,A){A.t+=.01;var c=A.ctx,cx=A.W/2,cy=A.H/2,r=Math.min(A.W,A.H)*.3;
    c.strokeStyle=g;c.lineWidth=1;
    c.globalAlpha=.1;c.beginPath();c.arc(cx,cy,r,0,6.283);c.stroke();
    c.beginPath();c.moveTo(cx-r*1.3,cy);c.lineTo(cx+r*1.3,cy);
    c.moveTo(cx,cy-r*1.3);c.lineTo(cx,cy+r*1.3);c.stroke();
    for(var i=0;i<24;i++){var an=i/24*6.283+A.t*.4;c.globalAlpha=.18;
      c.beginPath();c.moveTo(cx+Math.cos(an)*r,cy+Math.sin(an)*r);
      c.lineTo(cx+Math.cos(an)*(r+8),cy+Math.sin(an)*(r+8));c.stroke()}},
  tangga:function(g,A){A.t+=.02;var c=A.ctx;c.strokeStyle=g;c.lineWidth=1;
    for(var i=0;i<16;i++){var off=(i*40+A.t*30)%(A.H+80);c.globalAlpha=.08;
      c.beginPath();c.moveTo(0,off);c.lineTo(A.W*.5,off-70);c.lineTo(A.W,off);c.stroke()}},
  spiral:function(g,A){A.t+=.02;var c=A.ctx,cx=A.W/2,cy=A.H/2;c.fillStyle=g;
    for(var i=0;i<160;i++){var an=i*.16+A.t,r=i*1.6;
      c.globalAlpha=.18;c.beginPath();
      c.arc(cx+Math.cos(an)*r,cy+Math.sin(an)*r*.7,1.5,0,6.283);c.fill()}},
  denyut:function(g,A){A.t+=.03;var c=A.ctx,cx=A.W/2,cy=A.H/2;c.strokeStyle=g;
    for(var i=0;i<5;i++){var r=((A.t*60+i*70)%350);
      c.globalAlpha=Math.max(0,.2-r/1400);c.lineWidth=1.6;
      c.beginPath();c.arc(cx,cy,r,0,6.283);c.stroke()}},
  kisimiring:function(g,A){A.t+=.5;var c=A.ctx;c.strokeStyle=g;c.lineWidth=1;
    var s=44,o=A.t%s;
    for(var i=-A.H;i<A.W+A.H;i+=s){c.globalAlpha=.045;c.beginPath();
      c.moveTo(i+o,0);c.lineTo(i+o+A.H,A.H);c.stroke()}},
  turbin:function(g,A){A.t+=.02;var c=A.ctx,cx=A.W/2,cy=A.H/2,r=Math.min(A.W,A.H)*.3;
    c.fillStyle=g;
    for(var i=0;i<9;i++){var an=i/9*6.283+A.t;c.globalAlpha=.06;
      c.beginPath();c.moveTo(cx,cy);c.arc(cx,cy,r,an,an+.28);c.closePath();c.fill()}},
  matriksTitik:function(g,A){A.t+=.05;var c=A.ctx;c.fillStyle=g;
    for(var x=0;x<A.W;x+=22)for(var y=0;y<A.H;y+=22){
      var v=Math.sin(x*.03+y*.03+A.t)*.5+.5;c.globalAlpha=.03+v*.14;
      c.beginPath();c.arc(x,y,1.4,0,6.283);c.fill()}},
  siluet:function(g,A){A.t+=.004;var c=A.ctx;
    for(var l=0;l<3;l++){c.fillStyle=g;c.globalAlpha=.04+l*.025;c.beginPath();
      c.moveTo(0,A.H);
      for(var x=0;x<=A.W;x+=18)c.lineTo(x,A.H*(.55+l*.12)+Math.sin(x*.008+A.t*(1+l))*40);
      c.lineTo(A.W,A.H);c.closePath();c.fill()}},
  pita:function(g,A){A.t+=.014;var c=A.ctx;c.strokeStyle=g;c.lineWidth=2;
    for(var i=0;i<6;i++){c.globalAlpha=.06;c.beginPath();
      for(var x=0;x<=A.W;x+=16){var y=A.H*(i+1)/7+Math.sin(x*.012+A.t+i)*26;
        x?c.lineTo(x,y):c.moveTo(x,y)}c.stroke()}},
  jaring3d:function(g,A){A.t+=.01;var c=A.ctx,cx=A.W/2,cy=A.H*.45;c.fillStyle=g;
    for(var i=-8;i<=8;i++)for(var j=0;j<10;j++){
      var z=(j+A.t*2)%10,y=cy+Math.pow(z/10,2)*(A.H-cy);
      var x=cx+i*(8+Math.pow(z/10,2)*70);
      c.globalAlpha=.22*(1-z/10);c.beginPath();c.arc(x,y,1.2,0,6.283);c.fill()}}
};
var NAMES3=[["glitch","Glitch"],["scanline","Scanline"],["tunnel","Tunnel"],["vortex","Vortex"],
  ["mosaik","Mosaik"],["jalur","Jalur"],["benteng","Equalizer"],["komet","Komet"],
  ["cermin","Kaleidoskop"],["teks","Tipografi"],["hologram","Hologram"],["kubus","Kubus 3D"],
  ["sonar","Sonar"],["serat","Serat"],["kilat","Kilat"],["pasir","Pasir"],
  ["lingkar","Lingkar"],["barcode","Barcode"],["kristal","Kristal"],["gelap","Kabut"],
  ["presisi","HUD"],["tangga","Tangga"],["spiral","Spiral"],["denyut","Denyut"],
  ["kisimiring","Diagonal"],["turbin","Turbin"],["matriksTitik","Titik"],["siluet","Siluet"],
  ["pita","Pita"],["jaring3d","Jaring 3D"]];

function boot(){
  if(!window.__bcNet)return;
  Object.assign(window.__bcNet,EXTRA);
  window.__bcNetNames.push.apply(window.__bcNetNames,NAMES3);
  setTimeout(function(){
    var old=$(".bc-net-pick");
    if(old&&old.parentElement)old.parentElement.remove();
    window.__bcNetRefresh&&window.__bcNetRefresh();
  },700);
}
if(D.readyState==="loading")D.addEventListener("DOMContentLoaded",boot);else boot();
})();
