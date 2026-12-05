(function(){
"use strict";
var D=document,R=document.documentElement;
if(R.hasAttribute("data-b13"))return;
R.setAttribute("data-b13","1");
var gx=0,gy=0;
addEventListener("deviceorientation",function(e){
  gx=Math.max(-1,Math.min(1,(e.gamma||0)/35));
  gy=Math.max(-1,Math.min(1,((e.beta||0)-45)/35));
});
var T3={
  torus3d:function(g,A){A.t+=.018;var c=A.ctx,cx=A.W/2,cy=A.H/2,R1=Math.min(A.W,A.H)*.26,r2=R1*.36;
    c.strokeStyle=g;c.lineWidth=1;
    for(var i=0;i<26;i++){var u=i/26*6.283;c.globalAlpha=.09;c.beginPath();
      for(var j=0;j<=26;j++){var v=j/26*6.283;
        var x=(R1+r2*Math.cos(v))*Math.cos(u+A.t),z=(R1+r2*Math.cos(v))*Math.sin(u+A.t);
        var y=r2*Math.sin(v)+Math.sin(A.t*.7)*R1*.5;
        var sc=1/(1.9+z/R1*.5);
        var px=cx+x*sc,py=cy+y*sc;j?c.lineTo(px,py):c.moveTo(px,py)}
      c.stroke()}},
  bintang3d:function(g,A){var c=A.ctx;c.fillStyle=g;
    A.P.forEach(function(a){a.z=a.z||Math.random()*800+40;a.z-=3.4;
      if(a.z<20){a.z=840;a.x=Math.random()*A.W;a.y=Math.random()*A.H}
      var sc=280/a.z,x=A.W/2+(a.x-A.W/2)*sc,y=A.H/2+(a.y-A.H/2)*sc;
      if(x<0||x>A.W||y<0||y>A.H)return;
      c.globalAlpha=Math.min(.6,600/a.z);c.fillRect(x,y,1.6*sc,1.6*sc)})},
  kota3d:function(g,A){A.t+=.012;var c=A.ctx,hor=A.H*.62;c.strokeStyle=g;c.fillStyle=g;
    for(var i=0;i<40;i++){var w=A.W/40,x=i*w+2;
      var h=(Math.sin(i*1.7)*.5+.5)*A.H*.34+16;
      var d=(Math.sin(A.t+i*.5)*.5+.5);
      c.globalAlpha=.05+d*.1;c.fillRect(x,hor-h,w-4,h);
      c.globalAlpha=.2;c.fillRect(x,hor-h,w-4,1.4)}
    c.globalAlpha=.1;c.beginPath();c.moveTo(0,hor);c.lineTo(A.W,hor);c.stroke()}
};
function par(){
  var c=document.getElementById("bc-bg");
  if(!c)return;
  if(!matchMedia("(prefers-reduced-motion:reduce)").matches)
    c.style.transform="translate3d("+(gx*10).toFixed(1)+"px,"+(gy*8).toFixed(1)+"px,0) scale(1.03)";
}
function boot(){
  if(window.__bcNet){
    Object.assign(window.__bcNet,T3);
    window.__bcNetNames.push.apply(window.__bcNetNames,
      [["torus3d","Torus 3D"],["bintang3d","Lompatan Bintang"],["kota3d","Kota 3D"]]);
    setTimeout(function(){
      var o=document.querySelector(".bc-net-pick");
      if(o&&o.parentElement)o.parentElement.remove();
      window.__bcNetRefresh&&window.__bcNetRefresh();
    },1500);
  }
  setInterval(par,90);
}
if(D.readyState==="loading")D.addEventListener("DOMContentLoaded",boot);else boot();
})();
