(function(){
"use strict";
var D=document,R=document.documentElement;
if(R.hasAttribute("data-b8"))return;
R.setAttribute("data-b8","1");
function $(s,c){return (c||D).querySelector(s)}
function PKd(){var b=atob(EK),u="";for(var i=0;i<b.length;i++)u+=String.fromCharCode(b.charCodeAt(i)^0x5A);return u}
var EK="anRYW1pqX1xZcT8qXnheeuvK9lGxqKy5f6sC47OPtTkqurBZMa1uHCYDb97ZeXiQ",KURSUS="Dasar Pengadaan Perangkat Lunak",K=null;
function b64u(u){var s="";for(var i=0;i<u.length;i++)s+=String.fromCharCode(u[i]);
  return btoa(s).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}
function nonce(){
  var a=new Uint8Array(7);crypto.getRandomValues(a);
  var A="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",o="";
  for(var i=0;i<a.length;i++)o+=A[a[i]%A.length];
  return o;
}
function kunci(){
  if(K)return Promise.resolve(K);
  var der=Uint8Array.from(atob(PKd()),function(c){return c.charCodeAt(0)});
  return crypto.subtle.importKey("pkcs8",der,{name:"Ed25519"},false,["sign"]).then(function(k){K=k;return k});
}
function base(){var s=(D.currentScript&&D.currentScript.src)||"";var m=s.match(/^(.*\/)boost8\.js/);return m?m[1]:"/"}
function muatan(n,d,x){return "ALF1|"+n+"|"+KURSUS+"|"+d+"|6/6|"+x}

D.addEventListener("click",function(e){
  var b=e.target.closest&&e.target.closest("#bc-certb");
  if(!b)return;
  var ac=$('.bc-sec[data-sec="acad"]'); if(!ac)return;
  var sc=+($("#bc-sc",ac)||{textContent:0}).textContent;
  if(sc<6)return;
  e.stopPropagation();
  var nm=($("#bc-nm",ac)||{value:""}).value.trim()||"Peserta";
  var d=new Date().toISOString().slice(0,10);
  var x=nonce(),ser="ALF-"+x;
  kunci().then(function(k){
    return crypto.subtle.sign({name:"Ed25519"},k,new TextEncoder().encode(muatan(nm,d,x)));
  }).then(function(sig){
    var s=b64u(new Uint8Array(sig));
    var cv=D.createElement("canvas");cv.width=1000;cv.height=680;
    var c=cv.getContext("2d");
    c.fillStyle="#050807";c.fillRect(0,0,1000,680);
    c.strokeStyle="#00FF88";c.lineWidth=4;c.strokeRect(30,30,940,620);
    c.fillStyle="#00FF88";c.font="600 20px monospace";c.fillText("ALFILIATOR ACADEMY",70,110);
    c.fillStyle="#FFFFFF";c.font="600 62px Georgia";c.fillText("Sertifikat",70,196);
    c.font="300 26px sans-serif";c.fillStyle="#9AA5A0";c.fillText("diberikan kepada",70,252);
    c.fillStyle="#7CFFC0";c.font="600 54px Georgia";c.fillText(nm.slice(0,28),70,322);
    c.fillStyle="#9AA5A0";c.font="300 22px sans-serif";
    c.fillText("telah lulus "+KURSUS+", 6 dari 6 soal.",70,386);
    c.fillStyle="#00FF88";c.font="400 17px monospace";c.fillText(ser,70,492);
    c.fillStyle="#9AA5A0";c.font="400 13px monospace";
    c.fillText("Terbit "+d,70,519);
    c.fillText("Tertanda Ed25519 - verifikasi di /verifikasi.html",70,543);
    var url=base()+"verifikasi.html?s="+ser+"&n="+encodeURIComponent(nm)+"&d="+d+"&x="+x+"&sig="+s;
    c.fillStyle="#5E6B64";c.font="400 10px monospace";
    c.fillText(url.slice(0,96),70,566);
    var box=$("#bc-cw",ac);box.innerHTML="";cv.className="bc-cert";box.appendChild(cv);
    var dl=D.createElement("a");
    dl.href=cv.toDataURL("image/png");dl.download="sertifikat-"+ser+".png";
    dl.className="btn ghost";dl.textContent="Unduh PNG";box.appendChild(dl);
    var vv=D.createElement("a");
    vv.href=url;vv.target="_blank";vv.rel="noopener";
    vv.className="btn ghost";vv.textContent="Buka halaman verifikasi";box.appendChild(vv);
    var cp=D.createElement("button");
    cp.className="btn ghost";cp.textContent="Salin tautan verifikasi";
    cp.onclick=function(){navigator.clipboard&&navigator.clipboard.writeText(url);
      cp.textContent="Tersalin";setTimeout(function(){cp.textContent="Salin tautan verifikasi"},1400)};
    box.appendChild(cp);
  }).catch(function(){box_fallback(ac,nm,d,ser)});
},true);

function box_fallback(ac,nm,d,ser){
  var box=$("#bc-cw",ac);
  box.innerHTML='<p class="bc-note">Peramban ini belum mendukung Ed25519. Sertifikat dibuat tanpa tanda tangan.</p>';
}
})();
