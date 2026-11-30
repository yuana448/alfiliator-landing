(function(){
"use strict";
var D=document,L=localStorage;
if(D.documentElement.hasAttribute("data-b3"))return;
D.documentElement.setAttribute("data-b3","1");
function $(s,c){return (c||D).querySelector(s)}
function $$(s,c){return Array.prototype.slice.call((c||D).querySelectorAll(s))}
function E(t,a,x){var e=D.createElement(t);if(a)for(var k in a){if(k==="class")e.className=a[k];else e.setAttribute(k,a[k])}if(x!=null)e.innerHTML=x;return e}

var EXTRA={
  sarang:function(g,A){A.t+=.01;var c=A.ctx,cx=A.W/2,cy=A.H*.4;c.strokeStyle=g;c.lineWidth=.8;
    for(var i=0;i<12;i++){var an=i/12*6.283+A.t*.2;c.globalAlpha=.05;
      c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+Math.cos(an)*A.W,cy+Math.sin(an)*A.W);c.stroke()}
    for(var r=40;r<A.W;r+=46){c.globalAlpha=.045;c.beginPath();c.arc(cx,cy,r,0,6.283);c.stroke()}
    c.fillStyle=g;A.P.forEach(function(a){c.globalAlpha=.3;c.beginPath();c.arc(a.x,a.y,a.r*.8,0,6.283);c.fill()})},
  pulsa:function(g,A){A.t+=.02;var c=A.ctx;c.strokeStyle=g;c.lineWidth=1;
    A.P.slice(0,18).forEach(function(a,i){var r=(A.t*40+i*30)%320;
      c.globalAlpha=Math.max(0,.28-r/1200);c.beginPath();c.arc(a.x,a.y,r,0,6.283);c.stroke()})},
  bintang:function(g,A){var c=A.ctx;c.fillStyle=g;
    A.P.forEach(function(a){var dx=a.x-A.W/2,dy=a.y-A.H/2,d=Math.sqrt(dx*dx+dy*dy)||1;
      a.x+=dx/d*1.7;a.y+=dy/d*1.7;
      if(a.x<0||a.x>A.W||a.y<0||a.y>A.H){a.x=Math.random()*A.W;a.y=Math.random()*A.H}
      c.globalAlpha=.45;c.fillRect(a.x,a.y,1.6,1.6)})},
  kisi3d:function(g,A){A.t+=.012;var c=A.ctx,cx=A.W/2,cy=A.H*.55;c.strokeStyle=g;
    for(var i=-10;i<=10;i++){c.globalAlpha=.07;c.beginPath();c.moveTo(cx+i*16,cy);
      c.lineTo(cx+i*170,A.H);c.stroke()}
    for(var k=0;k<14;k++){var z=(k+A.t*3)%14,y=cy+Math.pow(z/14,2)*(A.H-cy);
      c.globalAlpha=.05+.1*(1-z/14);c.beginPath();c.moveTo(0,y);c.lineTo(A.W,y);c.stroke()}},
  kabel:function(g,A){A.t+=.016;var c=A.ctx;c.strokeStyle=g;c.lineWidth=1.2;
    A.P.slice(0,14).forEach(function(a,i){var off=Math.sin(A.t+i)*80;
      c.globalAlpha=.1;c.beginPath();c.moveTo(0,a.y);
      c.bezierCurveTo(A.W*.33,a.y+off,A.W*.66,a.y-off,A.W,a.y);c.stroke();
      var px=(A.t*70+i*45)%A.W;c.globalAlpha=.5;c.fillStyle=g;
      c.fillRect(px,a.y+Math.sin(A.t+i)*8,2,2)})},
  partikelorbit:function(g,A){A.t+=.02;var c=A.ctx;c.fillStyle=g;var cx=A.W/2,cy=A.H/2;
    A.P.forEach(function(a,i){var r=40+(i%7)*36,an=A.t*(1+i%3)+a.a;
      c.globalAlpha=.32;c.beginPath();
      c.arc(cx+Math.cos(an)*r,cy+Math.sin(an)*r*.72,1.3,0,6.283);c.fill()})},
  glyphwall:function(g,A){var c=A.ctx;c.fillStyle=g;c.font="12px monospace";
    A.P.forEach(function(a){a.y+=a.r*3.2;if(a.y>A.H){a.y=-10;a.x=Math.round(Math.random()*A.W/20)*20}
      c.globalAlpha=.24;c.fillText(a.c,a.x,a.y)})},
  medan:function(g,A){A.t+=.008;var c=A.ctx;c.fillStyle=g;
    A.P.forEach(function(a){var an=Math.sin(a.y*.01+A.t)*2+Math.cos(a.x*.008-A.t)*1.5;
      a.x+=Math.cos(an)*2;a.y+=Math.sin(an)*2;
      if(a.x<0||a.x>A.W||a.y<0||a.y>A.H){a.x=Math.random()*A.W;a.y=Math.random()*A.H}
      c.globalAlpha=.28;c.fillRect(a.x,a.y,1.5,1.5)})},
  saraf:function(g,A){A.t+=.011;var c=A.ctx;c.strokeStyle=g;c.lineWidth=1;
    A.P.slice(0,10).forEach(function(a,i){var an=Math.sin(A.t*.7+i)*1.2;
      c.globalAlpha=.09;c.beginPath();c.moveTo(a.x,a.y);
      for(var k=1;k<7;k++)c.lineTo(a.x+Math.cos(an+k*.4)*k*15,a.y+Math.sin(an+k*.4)*k*15);
      c.stroke()})},
  aurora:function(g,A){A.t+=.006;var c=A.ctx;c.fillStyle=g;
    for(var b=0;b<5;b++){c.globalAlpha=.045;c.beginPath();c.moveTo(0,A.H);
      for(var x=0;x<=A.W;x+=20)c.lineTo(x,A.H*.34+Math.sin(x*.006+A.t+b)*70+b*44);
      c.lineTo(A.W,A.H);c.closePath();c.fill()}}
};
var NAMES2=[["sarang","Sarang"],["pulsa","Pulsa"],["bintang","Bintang"],["kisi3d","Kisi 3D"],
  ["kabel","Kabel"],["partikelorbit","Orbit Kursor"],["glyphwall","Dinding Glyph"],
  ["medan","Medan"],["saraf","Saraf"],["aurora","Aurora"]];

function fixText(){
  $$(".kick").forEach(function(k){if(/Tiga Puluh/i.test(k.textContent))k.textContent="Semua Ruang · 121 Ruang"});
  $$(".dhead").forEach(function(d){if(/Ruang/i.test(d.textContent))d.textContent="121 Ruang"});
  $$(".fg .mono").forEach(function(f){f.textContent=f.textContent.replace(/114/,"121")});
}
function dropTile(){var b=$('.bc-grid button[data-go="theme"]');if(b)b.remove()}

function walletTab(){
  var tabs=$("#panel .ptabs"); if(!tabs||tabs.querySelector('[data-tab="wallet"]'))return;
  var b=E("button",{"data-tab":"wallet"},"Wallet");
  b.onclick=function(){
    $$("#panel .ptabs button").forEach(function(x){x.setAttribute("aria-pressed",String(x===b))});
    $$("#panel .pgrp").forEach(function(x){x.classList.remove("on")});
    var g=$('#panel .pgrp[data-g="wallet"]'); if(g)g.classList.add("on");
  };
  tabs.appendChild(b);
  var grp=E("section",{"class":"pgrp","data-g":"wallet"});
  grp.innerHTML='<div class="prow"><h3>Alamat wallet / rekening</h3>'
    +'<input class="inp" id="bc-wallet" placeholder="0x... atau nomor rekening" autocomplete="off"></div>'
    +'<p class="note">Dipakai di panel Web3 dan saat mengirim permintaan bayar. Bisa diganti per klien.</p>';
  $("#pbody").appendChild(grp);
  var inp=$("#bc-wallet",grp);
  inp.value=L.getItem("alf.wallet")||"";
  inp.addEventListener("input",function(){L.setItem("alf.wallet",inp.value.trim())});
}

function web3Wallet(){
  var s=$('.bc-sec[data-sec="web3"]'); if(!s||s.querySelector("#bc-wm"))return;
  var box=E("div");box.id="bc-wm";
  box.innerHTML='<div class="bc-lab" style="margin-top:14px">Alamat tujuan</div>'
   +'<input class="bc-inp" id="bc-wa2" placeholder="0x... atau rekening">'
   +'<div class="bc-row"><input class="bc-inp" id="bc-wamt" placeholder="Jumlah (ETH)">'
   +'<button class="btn ghost" id="bc-wgen">Buat</button></div><div id="bc-wres"></div>';
  s.appendChild(box);
  var a=$("#bc-wa2",box);
  a.value=L.getItem("alf.wallet")||"";
  a.addEventListener("input",function(){L.setItem("alf.wallet",a.value.trim())});
  $("#bc-wgen",box).onclick=function(){
    var ad=a.value.trim(), am=$("#bc-wamt",box).value.trim()||"0.01";
    if(!ad){$("#bc-wres",box).innerHTML='<p class="bc-note">Isi alamat dulu.</p>';return}
    var evm=/^0x/i.test(ad);
    $("#bc-wres",box).innerHTML='<div class="bc-code">'+ad+'\n'+am+' ETH</div>'
      +(evm?'<a class="btn ghost" href="ethereum:'+ad+'?value='+Math.round(+am*1e18)+'&label=ALFILIATOR">Buka di dompet</a>'
           :'<button class="btn ghost" id="bc-wcopy">Salin</button>');
    var c=$("#bc-wcopy",box); if(c)c.onclick=function(){navigator.clipboard&&navigator.clipboard.writeText(ad)};
  };
}

function cameraFix(){
  var s=$('.bc-sec[data-sec="ar"]'); if(!s||s.querySelector("#bc-devtoggle"))return;
  var b=E("button",{"class":"btn ghost",id:"bc-devtoggle"},"Sembunyikan mockup");
  b.onclick=function(){
    var d=$("#bc-3d"); if(!d)return;
    var h=d.classList.toggle("hide-dev");
    b.textContent=h?"Tampilkan mockup":"Sembunyikan mockup";
  };
  s.appendChild(b);
}

function boot(){
  if(window.__bcNet){
    Object.assign(window.__bcNet,EXTRA);
    window.__bcNetNames.push.apply(window.__bcNetNames,NAMES2);
  }
  fixText();dropTile();walletTab();web3Wallet();cameraFix();
  setTimeout(function(){
    var old=$(".bc-net-pick");
    if(old&&old.parentElement)old.parentElement.remove();
    window.__bcNetRefresh&&window.__bcNetRefresh();
  },500);
}
if(D.readyState==="loading")D.addEventListener("DOMContentLoaded",boot);else boot();
})();
