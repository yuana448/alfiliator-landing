(function(){
"use strict";
var D=document,R=document.documentElement,L=localStorage;
if(R.hasAttribute("data-b11"))return;
R.setAttribute("data-b11","1");
function $(s,c){return (c||D).querySelector(s)}
function $$(s,c){return Array.prototype.slice.call((c||D).querySelectorAll(s))}
function E(t,a,x){var e=D.createElement(t);if(a)for(var k in a){if(k==="class")e.className=a[k];else e.setAttribute(k,a[k])}if(x!=null)e.innerHTML=x;return e}

/* ---------- 8 jaring cyber ---------- */
function web(c,cx,cy,g,n,a0,alpha){
  c.strokeStyle=g;c.lineWidth=1;
  for(var i=0;i<n;i++){var an=a0+i/n*6.283;c.globalAlpha=alpha;
    c.beginPath();c.moveTo(cx,cy);
    c.lineTo(cx+Math.cos(an)*Math.max(c.canvas.width,600),cy+Math.sin(an)*Math.max(c.canvas.height,600));
    c.stroke()}
  for(var r=34;r<700;r+=44){c.globalAlpha=alpha*.8;c.beginPath();c.arc(cx,cy,r,0,6.283);c.stroke()}
}
var CY={
  sarangCyber:function(g,A){A.t+=.012;var c=A.ctx;web(c,A.W/2,A.H*.4,g,16,A.t*.2,.045);
    c.fillStyle=g;
    for(var i=0;i<10;i++){var an=A.t*(1+i*.3)+i,r=(A.t*60+i*40)%600;
      c.globalAlpha=.45;c.beginPath();c.arc(A.W/2+Math.cos(an)*r,A.H*.4+Math.sin(an)*r,2,0,6.283);c.fill()}},
  sarangGanda:function(g,A){A.t+=.01;var c=A.ctx;
    web(c,A.W*.3,A.H*.4,g,12,A.t*.15,.03);
    web(c,A.W*.7,A.H*.6,g,12,-A.t*.22,.03)},
  sarangSarang:function(g,A){A.t+=.008;var c=A.ctx,cx=A.W/2,cy=A.H/2;c.strokeStyle=g;
    for(var k=0;k<4;k++){var s=1-k*.18,al=A.t*.3+k;
      c.globalAlpha=.05-k*.008;
      for(var i=0;i<12;i++){var an=al+i/12*6.283;
        c.beginPath();c.moveTo(cx,cy);
        c.lineTo(cx+Math.cos(an)*300*s,cy+Math.sin(an)*300*s);c.stroke()}
      for(var r=30*s;r<300*s;r+=30*s){c.beginPath();c.arc(cx,cy,r,0,6.283);c.stroke()}}},
  jaringData:function(g,A){A.t+=.014;var c=A.ctx,cx=A.W/2,cy=A.H*.4;
    web(c,cx,cy,g,14,A.t*.18,.035);c.fillStyle=g;
    A.P.slice(0,12).forEach(function(a,i){var an=i/12*6.283+A.t*.18,r=(A.t*90+i*30)%520;
      c.globalAlpha=.5;c.fillRect(cx+Math.cos(an)*r,cy+Math.sin(an)*r,3,3)})},
  sarangGlitch:function(g,A){var c=A.ctx;web(c,A.W/2,A.H*.4,g,14,.3,.04);
    for(var i=0;i<5;i++){var y=Math.random()*A.H;c.fillStyle=g;c.globalAlpha=.12;
      c.fillRect(0,y,A.W,3)}},
  sarangNeon:function(g,A){A.t+=.009;var c=A.ctx,cx=A.W/2,cy=A.H*.4;
    c.shadowColor=g;c.shadowBlur=14;web(c,cx,cy,g,18,A.t*.16,.07);c.shadowBlur=0;
    c.fillStyle=g;
    A.P.slice(0,10).forEach(function(a,i){var an=i/10*6.283+A.t,r=(A.t*70+i*45)%540;
      c.globalAlpha=.6;c.beginPath();c.arc(cx+Math.cos(an)*r,cy+Math.sin(an)*r,2.4,0,6.283);c.fill()})},
  kristalJaring:function(g,A){A.t+=.011;var c=A.ctx,cx=A.W/2,cy=A.H*.4;
    web(c,cx,cy,g,12,A.t*.2,.04);c.fillStyle=g;
    A.P.slice(0,9).forEach(function(a,i){var an=i/9*6.283+A.t*.2,r=120+(i%5)*70;
      var x=cx+Math.cos(an)*r,y=cy+Math.sin(an)*r;
      c.globalAlpha=.3;c.beginPath();
      c.moveTo(x,y-8);c.lineTo(x+6,y);c.lineTo(x,y+8);c.lineTo(x-6,y);c.closePath();c.fill()})},
  sarangPutar:function(g,A){A.t+=.016;var c=A.ctx,cx=A.W/2,cy=A.H*.42;
    for(var l=0;l<2;l++){c.globalAlpha=.04;
      web(c,cx+Math.sin(A.t+l)*40,cy+Math.cos(A.t+l)*20,g,12,A.t*(l?-1:1)*.4,.03)}}};

/* ---------- pembayaran kripto ---------- */
var DEF={BTC:"bc1qhlvg8j80vp74lda6e8guch20v4jqs9jmccskg7"};
var KOIN=[["BTC","Bitcoin","bc1q..."],["ETH","Ethereum","0x..."],["USDT","USDT TRC20","T..."],["SOL","Solana","..."],["IDR","Transfer bank","Nomor rekening"]];
function rp(v){return "Rp "+Math.round(v).toLocaleString("id-ID")}
function kurs(){return +(L.getItem("alf.rate")||16300)}
function btcRate(){return +(L.getItem("alf.btc")||1600000000)}
function rp(v){return "Rp "+Math.round(v).toLocaleString("id-ID")}
function us(v){return "$"+Math.round(v/kurs()).toLocaleString("en-US")}
function bayar(){
  var host=$(".hero"); if(!host||$("#bc-pay"))return;
  var sec=E("section");sec.id="bc-pay";
  sec.innerHTML='<div class="wrap"><div class="kick">Pembayaran</div>'
   +'<h2>Bayar dengan kripto atau bank.</h2><div class="hr"></div>'
   +'<div class="bc-pay"><div class="bc-card">'
   +'<div class="bc-live"><i></i>TUJUAN BAYAR</div>'
   +'<div class="bc-pick" id="bc-coin"></div>'
   +'<div class="bc-lab" style="margin-top:14px"><span>Alamat tujuan</span></div>'
   +'<input class="bc-inp" id="bc-addr" placeholder="Isi alamat" autocomplete="off" spellcheck="false" maxlength="64">'
   +'<div class="bc-lab"><span>Nominal cepat</span></div>'
   +'<div class="bc-pick" id="bc-pre"></div>'
   +'<div class="bc-row"><input class="bc-inp" id="bc-idr" placeholder="Rp">'
   +'<input class="bc-inp" id="bc-usd" placeholder="$"></div>'
   +'<div class="bc-lab"><span>Kurs BTC (Rp per BTC)</span></div>'
   +'<input class="bc-inp" id="bc-br" inputmode="numeric">'
   +'<button class="btn solid" id="bc-qr">Buat kode bayar</button>'
   +'<a class="btn ghost" id="bc-konf" href="#" target="_blank" rel="noopener">Konfirmasi via WhatsApp</a>'
   +'</div><div class="bc-card"><div class="bc-live"><i></i>KODE</div>'
   +'<div id="bc-qrbox"><p class="bc-note">Pilih koin, isi alamat, lalu buat kode.</p></div>'
   +'</div></div></div>';
  host.insertAdjacentElement("afterend",sec);
  var coin="BTC",chip=$("#bc-coin",sec);
  KOIN.forEach(function(k){var b=E("button",{"data-k":k[0]},k[1]);
    b.onclick=function(){coin=k[0];$$("#bc-coin button",sec).forEach(function(x){
      x.setAttribute("aria-pressed",String(x===b))});load()};chip.appendChild(b)});
  [["Landing",1750000],["Profil",6500000],["Toko",8500000]].forEach(function(x){
    var b=E("button",null,x[0]+"<br><small>"+rp(x[1])+" · "+us(x[1])+"</small>");
    b.onclick=function(){$("#bc-idr",sec).value=x[1];sync("idr")};$("#bc-pre",sec).appendChild(b)});
  function amt(){
    var idr=+($("#bc-idr",sec).value.replace(/\D/g,""))||0;
    if(!idr)return 0;
    if(coin==="BTC")return idr/btcRate();
    if(coin==="ETH")return idr/(btcRate()/12);
    if(coin==="SOL")return idr/(btcRate()/130);
    return idr/kurs();
  }
  function fmt(v){return v?v.toFixed(coin==="USDT"?2:8):""}
  function sync(from){
    var idr=+($("#bc-idr",sec).value.replace(/\D/g,""))||0;
    var dol=+($("#bc-usd",sec).value.replace(/[^\d.]/g,""))||0;
    if(from==="idr")$("#bc-usd",sec).value=idr?Math.round(idr/kurs()):"";
    if(from==="usd"){$("#bc-idr",sec).value=dol?Math.round(dol*kurs()):"";idr=dol*kurs()}
    var t=$("#bc-tot2",sec);
    if(!t){t=E("div",{"class":"bc-sub",id:"bc-tot2"});$("#bc-qr",sec).before(t)}
    t.textContent=idr?("≈ "+fmt(amt())+" "+coin):"";
    $("#bc-konf",sec).href="https://wa.me/6281292442362?text="+encodeURIComponent(
      "Halo ALFILIATOR, saya bayar "+rp(idr)+" ("+us(idr)+") pakai "+coin);
  }
  function load(){
    $("#bc-addr",sec).value=L.getItem("alf.wallet."+coin)||DEF[coin]||"";
    $("#bc-addr",sec).placeholder=(KOIN.filter(function(k){return k[0]===coin})[0]||[0,0,"Alamat"])[2];
    $("#bc-qrbox",sec).innerHTML='<p class="bc-note">Alamat tersimpan per koin.</p>';
    sync("idr");
  }
  $("#bc-addr",sec).addEventListener("input",function(){L.setItem("alf.wallet."+coin,this.value.trim())});
  $("#bc-idr",sec).addEventListener("input",function(){sync("idr")});
  $("#bc-usd",sec).addEventListener("input",function(){sync("usd")});
  var br=$("#bc-br",sec);br.value=btcRate();
  br.addEventListener("input",function(){var v=+br.value.replace(/\D/g,"");
    if(v>0){L.setItem("alf.btc",v);sync("idr")}});
  $("#bc-qr",sec).onclick=function(){
    var ad=$("#bc-addr",sec).value.trim(),a2=amt();
    if(!ad){$("#bc-qrbox",sec).innerHTML='<p class="bc-note">Alamat masih kosong.</p>';return}
    var v=fmt(a2);
    var uri=coin==="BTC"?("bitcoin:"+ad+(v?"?amount="+v:""))
      :coin==="ETH"?("ethereum:"+ad+(v?"?value="+Math.round(a2*1e18):""))
      :coin==="SOL"?("solana:"+ad+(v?"?amount="+v:"")):ad;
    $("#bc-qrbox",sec).innerHTML='<img class="bc-qrimg" alt="QR bayar" src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data='
      +encodeURIComponent(uri)+'"><div class="bc-code">'+ad
      +(v?'\n'+v+' '+coin:'')+'</div><button class="btn ghost" id="bc-copy">Salin alamat</button>';
    $("#bc-copy",sec).onclick=function(){navigator.clipboard&&navigator.clipboard.writeText(ad)};
  };
  fetch(location.pathname.replace(/[^/]*$/,"")+"wallet.json")
    .then(function(r){return r.json()}).then(function(w){
      Object.keys(w).forEach(function(k){if(w[k]&&!L.getItem("alf.wallet."+k))DEF[k]=w[k]});
      load();
    }).catch(function(){});
  load();
}

/* ---------- panel keamanan ---------- */
function keamanan(){
  var grid=$(".bc-grid"); if(!grid||grid.querySelector('[data-go="aman"]'))return;
  grid.appendChild(E("button",{"data-go":"aman"},'<i class="fas fa-shield-halved"></i><span>Keamanan</span>'));
  var sh=$("#bc-sheet .bc-bd"); if(!sh)return;
  var sec=E("div",{"class":"bc-sec","data-sec":"aman"});
  sec.innerHTML='<h4>Keamanan</h4><div id="bc-sec-l"></div>';
  sh.appendChild(sec);
  D.addEventListener("click",function(e){
    if(!e.target.closest||!e.target.closest('[data-go="aman"]'))return;
    setTimeout(function(){
      var o=$("#bc-sec-l"); if(!o)return;
      var u=[];
      u.push(["HTTPS",location.protocol==="https:"]);
      u.push(["Konteks aman",window.isSecureContext===true]);
      u.push(["WebCrypto",!!(window.crypto&&crypto.subtle)]);
      u.push(["Service worker",!!navigator.serviceWorker]);
      u.push(["Tanpa cookie",document.cookie===""]);
      u.push(["Ed25519",!!(window.crypto&&crypto.subtle)]);
      o.innerHTML=u.map(function(x){
        return '<div class="bc-q"><p style="font-size:12px">'+x[0]+'</p>'
          +'<span class="bc-sub" style="color:'+(x[1]?"#00FF88":"#FF6B5F")+'">'
          +(x[1]?"OK":"TIDAK")+'</span></div>';}).join("");
      if(navigator.storage&&navigator.storage.estimate){
        navigator.storage.estimate().then(function(e2){
          o.appendChild(E("p",{"class":"bc-note"},"Penyimpanan terpakai: "
            +Math.round((e2.usage||0)/1024)+" KB dari "+Math.round((e2.quota||0)/1048576)+" MB"));
        });
      }
    },60);
  });
}

function boot(){
  if(window.__bcNet){
    Object.assign(window.__bcNet,CY);
    window.__bcNetNames.push.apply(window.__bcNetNames,
      [["sarangCyber","Sarang Cyber"],["sarangGanda","Jaring Ganda"],["sarangSarang","Jaring Bersarang"],
       ["jaringData","Paket Data"],["sarangGlitch","Jaring Glitch"],["sarangNeon","Jaring Neon"],
       ["kristalJaring","Kristal"],["sarangPutar","Jaring Putar"]]);
    setTimeout(function(){
      var o=document.querySelector(".bc-net-pick");
      if(o&&o.parentElement)o.parentElement.remove();
      window.__bcNetRefresh&&window.__bcNetRefresh();
    },1300);
  }
  bayar();keamanan();
}
if(D.readyState==="loading")D.addEventListener("DOMContentLoaded",boot);else boot();
})();
