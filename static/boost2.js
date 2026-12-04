(function(){
"use strict";
var R=document.documentElement,D=document,L=localStorage;
if(R.hasAttribute("data-b2"))return; R.setAttribute("data-b2","1");
var reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
var cv,ctx,W=0,H=0,raf=0,P=[],t=0,mx=-999,my=-999;
var mode=L.getItem("alf.net")||"neural";
function gold(){return getComputedStyle(R).getPropertyValue("--gold").trim()||"#00FF88"}

var NET={
  neural:function(g){P.forEach(function(a){a.x+=a.vx;a.y+=a.vy;
    if(a.x<0||a.x>W)a.vx*=-1; if(a.y<0||a.y>H)a.vy*=-1;
    var dx=a.x-mx,dy=a.y-my,d2=dx*dx+dy*dy;
    if(d2<20000){var f=(20000-d2)/20000;a.x+=dx*.008*f;a.y+=dy*.008*f}
    ctx.globalAlpha=.55;ctx.fillStyle=g;ctx.beginPath();ctx.arc(a.x,a.y,a.r,0,6.283);ctx.fill()});
    ctx.strokeStyle=g;ctx.lineWidth=1;
    for(var i=0;i<P.length;i++)for(var j=i+1;j<P.length;j++){
      var A=P[i],B=P[j],ex=A.x-B.x,ey=A.y-B.y,dd=ex*ex+ey*ey;
      if(dd<24000){ctx.globalAlpha=(1-dd/24000)*.3;ctx.beginPath();ctx.moveTo(A.x,A.y);ctx.lineTo(B.x,B.y);ctx.stroke()}}},
  plexus:function(g){ctx.fillStyle=g;ctx.strokeStyle=g;
    P.forEach(function(a){a.x+=a.vx*.5;a.y+=a.vy*.5;
      if(a.x<0||a.x>W)a.vx*=-1; if(a.y<0||a.y>H)a.vy*=-1;
      ctx.globalAlpha=.5;ctx.beginPath();ctx.arc(a.x,a.y,1.4,0,6.283);ctx.fill()});
    ctx.lineWidth=.8;
    P.forEach(function(a){for(var k=0;k<3;k++){var b=P[(Math.random()*P.length)|0];
      if(!b)return;var dd=(a.x-b.x)*(a.x-b.x)+(a.y-b.y)*(a.y-b.y);
      if(dd<30000){ctx.globalAlpha=.16;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke()}}})},
  konstelasi:function(g){ctx.fillStyle=g;ctx.strokeStyle=g;ctx.lineWidth=.9;
    P.forEach(function(a,i){a.a+=.01;
      ctx.globalAlpha=.25+Math.sin(a.a)*.25;ctx.beginPath();ctx.arc(a.x,a.y,a.r,0,6.283);ctx.fill();
      var b=P[(i*7+3)%P.length];
      if(b&&i%3===0){ctx.globalAlpha=.1;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke()}})},
  gelombang:function(g){t+=.02;ctx.strokeStyle=g;ctx.lineWidth=1;
    for(var x=0;x<=W;x+=14){var y=H/2+Math.sin(x*.012+t)*60+Math.sin(x*.03-t*2)*18;
      ctx.globalAlpha=.12;ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,y);ctx.stroke()}
    for(var y2=0;y2<=H;y2+=60){ctx.globalAlpha=.07;ctx.beginPath();ctx.moveTo(0,y2);ctx.lineTo(W,y2);ctx.stroke()}},
  orbit:function(g){t+=.008;ctx.strokeStyle=g;ctx.fillStyle=g;
    var cx2=W/2,cy2=H/2;
    for(var r=60;r<Math.max(W,H);r+=70){ctx.globalAlpha=.07;ctx.beginPath();ctx.arc(cx2,cy2,r,0,6.283);ctx.stroke()}
    P.forEach(function(a,i){var rr=60+(i%6)*70,an=a.a+t*(1+i%3);
      var x=cx2+Math.cos(an)*rr,y=cy2+Math.sin(an)*rr*.6;
      ctx.globalAlpha=.5;ctx.beginPath();ctx.arc(x,y,a.r,0,6.283);ctx.fill()})},
  aliran:function(g){ctx.fillStyle=g;
    P.forEach(function(a){var an=Math.sin(a.x*.006+t)+Math.cos(a.y*.008-t*.7);
      a.x+=Math.cos(an*2)*1.4;a.y+=Math.sin(an*2)*1.4;
      if(a.x<0)a.x=W;if(a.x>W)a.x=0;if(a.y<0)a.y=H;if(a.y>H)a.y=0;
      ctx.globalAlpha=.4;ctx.beginPath();ctx.arc(a.x,a.y,1.1,0,6.283);ctx.fill()});t+=.01},
  heksagon:function(g){var s=42;ctx.strokeStyle=g;ctx.lineWidth=1;
    for(var y=0,row=0;y<H+s;y+=s*.87,row++)for(var x=0;x<W+s;x+=s*1.5){
      var ox=x+(row%2?s*.75:0),ph=Math.sin(ox*.01+y*.01+t)*.5+.5;
      ctx.globalAlpha=.05+ph*.22;ctx.beginPath();
      for(var k=0;k<6;k++){var an=1.047*k;var px=ox+Math.cos(an)*s*.5,py=y+Math.sin(an)*s*.5;
        k?ctx.lineTo(px,py):ctx.moveTo(px,py)}ctx.closePath();ctx.stroke()}t+=.03},
  sirkuit:function(g){ctx.strokeStyle=g;ctx.lineWidth=1;
    P.forEach(function(a){ctx.globalAlpha=.1;ctx.beginPath();
      ctx.moveTo(a.x,a.y);ctx.lineTo(a.x,a.y+a.r*8);ctx.lineTo(a.x+a.r*8,a.y+a.r*8);ctx.stroke();
      ctx.globalAlpha=.4;ctx.fillStyle=g;ctx.fillRect(a.x-1,a.y-1,2,2)})},
  heliks:function(g){t+=.02;ctx.strokeStyle=g;ctx.fillStyle=g;
    for(var x=0;x<=W;x+=10){var p=Math.sin(x*.02+t)*70;
      ctx.globalAlpha=.25;ctx.beginPath();ctx.arc(x,H/2+p,1.6,0,6.283);ctx.fill();
      ctx.globalAlpha=.18;ctx.beginPath();ctx.arc(x,H/2-p,1.6,0,6.283);ctx.fill();
      if(x%40===0){ctx.globalAlpha=.08;ctx.beginPath();ctx.moveTo(x,H/2+p);ctx.lineTo(x,H/2-p);ctx.stroke()}}},
  hujan:function(g){ctx.fillStyle=g;ctx.font="13px monospace";
    P.forEach(function(a){a.y+=a.r*2.4;if(a.y>H){a.y=-20;a.x=Math.random()*W}
      ctx.globalAlpha=.3;ctx.fillText(a.c,a.x,a.y)})}
};
var GLYPH="01<>{}[]#$%&*";
var API={get ctx(){return ctx},get W(){return W},get H(){return H},get P(){return P},get t(){return t},set t(v){t=v}};

function mk(n){P=[];for(var i=0;i<n;i++)P.push({x:Math.random()*W,y:Math.random()*H,
  vx:(Math.random()-.5)*.4,vy:(Math.random()-.5)*.4,r:1+Math.random()*1.8,
  a:Math.random()*6.283,c:GLYPH.charAt((Math.random()*GLYPH.length)|0)})}

var DPR=Math.min(1.5,devicePixelRatio||1);
function size(){W=cv.width=innerWidth*DPR;H=cv.height=innerHeight*DPR;
  cv.style.width=innerWidth+'px';cv.style.height=innerHeight+'px';
  mk(mode==="konstelasi"?26:mode==="hujan"?40:mode==="sirkuit"?34:46)}

var lastT=0;
function loop(ts){
  raf=requestAnimationFrame(loop);
  if(ts-lastT<32)return;
  lastT=ts;
  ctx.setTransform(1,0,0,1,0,0);ctx.scale(DPR,DPR);
  W=innerWidth;H=innerHeight;
  ctx.clearRect(0,0,W,H);
  (NET[mode]||NET.neural)(gold(),API);
  ctx.globalAlpha=1;
}

function start(){
  if(cv)return;
  cv=D.createElement("canvas");cv.id="bc-bg";D.body.appendChild(cv);
  ctx=cv.getContext("2d");size();
  addEventListener("resize",size);
  addEventListener("pointermove",function(e){mx=e.clientX;my=e.clientY},{passive:true});
  if(reduce){NET[mode](gold());return}
  loop();
  D.addEventListener("visibilitychange",function(){
    if(D.hidden)cancelAnimationFrame(raf);else raf=requestAnimationFrame(loop)});
}

/* pemilih animasi di panel efek */
var NAMES=[["neural","Neural"],["plexus","Plexus"],["konstelasi","Konstelasi"],["gelombang","Gelombang"],
  ["orbit","Orbit"],["aliran","Aliran"],["heksagon","Heksagon"],["sirkuit","Sirkuit"],["heliks","Heliks"],["hujan","Hujan"]];
function picker(){
  var g=D.querySelector('#panel [data-g="efek"]'); if(!g||g.querySelector(".bc-net-pick"))return;
  var row=D.createElement("div");row.className="prow";
  row.innerHTML='<h3>Jaringan latar</h3>';
  var seg=D.createElement("div");seg.className="seg bc-net-pick";
  NAMES.forEach(function(n){
    var b=D.createElement("button");b.type="button";b.dataset.net=n[0];b.textContent=n[1];
    b.setAttribute("aria-pressed",String(n[0]===mode));
    b.addEventListener("click",function(){
      mode=n[0];L.setItem("alf.net",mode);
      seg.querySelectorAll("button").forEach(function(x){x.setAttribute("aria-pressed",String(x===b))});
      if(!cv)start(); else {P.length=0;size()}
    });
    seg.appendChild(b);
  });
  row.appendChild(seg);g.appendChild(row);
}

/* palet swatch mengikuti neon */
var NEON={emas:"#00FF88",sian:"#22E6FF",violet:"#A78BFA",zamrud:"#34FFA0",rose:"#FF6FA8",
  mono:"#E8E8E8",indigo:"#7C8CFF",toska:"#2FE6D0",kuning:"#FFD84D",merah:"#FF6B5F",
  langit:"#55BBFF",limau:"#B8FF4D",magenta:"#FF6AE0",baja:"#A9BED4",kertas:"#1B8A5A",
  kapur:"#1E7A9E",senja:"#FF9A5C",anggur:"#E26A9B"};
function swatches(){
  D.querySelectorAll("#panel .sw button[data-t]").forEach(function(b){
    if(NEON[b.dataset.t])b.style.background=NEON[b.dataset.t];
  });
}

/* penguat fitur dangkal */
function polish(){
  var calc=D.getElementById("bc-calc-sec");
  if(calc&&!calc.querySelector(".bc-cp2")){
    var o=calc.querySelector(".bc-out");
    if(o){var b=D.createElement("button");b.className="btn ghost bc-cp2";b.textContent="Salin rincian";
      b.onclick=function(){
        var t="Estimasi "+calc.querySelector("#bc-tot").textContent+" — "+
          calc.querySelector("#bc-f").value+" fitur, "+calc.querySelector("#bc-h").value+" halaman";
        navigator.clipboard&&navigator.clipboard.writeText(t);
        b.textContent="Tersalin";setTimeout(function(){b.textContent="Salin rincian"},1400);
      };o.appendChild(b)}
  }
  var as=D.getElementById("bc-oa1");
  if(as&&!as.dataset.chips){
    as.dataset.chips="1";
    var box=as.parentElement;
    var ch=D.createElement("div");ch.className="bc-pick bc-chips";
    ["Kasir toko","Booking klinik","Katalog produk","Dashboard operator","Bot WhatsApp"].forEach(function(t){
      var c=D.createElement("button");c.type="button";c.textContent=t;
      c.onclick=function(){as.value=t;as.focus()};ch.appendChild(c)});
    as.insertAdjacentElement("afterend",ch);
  }
  var ops=D.getElementById("bc-ops-sec");
  if(ops&&!ops.querySelector(".bc-stat2")){
    var live=ops.querySelector(".bc-card:last-child .bc-live");
    if(live){var s=D.createElement("span");s.className="bc-stat2";s.id="bc-avg";live.appendChild(s)}
  }
  var ac=D.getElementById("bc-sc");
  if(ac&&!D.getElementById("bc-bar2")){
    var bar=D.createElement("div");bar.id="bc-bar2";bar.className="bc-prog";
    bar.innerHTML='<i style="width:'+((+ac.textContent/6)*100)+'%"></i>';
    ac.parentElement.insertAdjacentElement("afterend",bar);
    setInterval(function(){
      var v=+ac.textContent||0;
      bar.firstChild.style.width=Math.min(100,(v/6)*100)+"%";
    },900);
  }
}

function boot(){
  start();picker();swatches();
  setTimeout(polish,900);
  var mo=new MutationObserver(function(){swatches();picker();polish()});
  var pn=D.getElementById("panel"); if(pn)mo.observe(pn,{childList:true,subtree:true});
  setTimeout(function(){swatches();polish()},2200);
}
window.__bcNet=NET;window.__bcNetNames=NAMES;
window.__bcNetSet=function(m){mode=m;L.setItem("alf.net",m);if(!cv)start();else{P.length=0;size()}};
window.__bcNetRefresh=picker;
if(D.readyState==="loading")D.addEventListener("DOMContentLoaded",boot);else boot();
})();
