(function(){
"use strict";
var D=document,R=document.documentElement;
if(R.hasAttribute("data-b7"))return;
R.setAttribute("data-b7","1");
function $(s,c){return (c||D).querySelector(s)}
var SALT="ALFILIATOR-ACADEMY-v1",KURSUS="Dasar Pengadaan Perangkat Lunak";
function hex(b){return Array.prototype.map.call(new Uint8Array(b),function(x){
  return ("0"+x.toString(16)).slice(-2)}).join("").toUpperCase()}
function sidik(n,d){
  return crypto.subtle.digest("SHA-256",new TextEncoder().encode(n+"|"+KURSUS+"|"+d+"|"+SALT))
    .then(function(h){return "ALF-"+hex(h).slice(0,10)});
}
function base(){
  var s=(D.currentScript&&D.currentScript.src)||"";
  var m=s.match(/^(.*\/)boost7\.js/);
  return m?m[1]:"/";
}
D.addEventListener("click",function(e){
  var b=e.target.closest&&e.target.closest("#bc-certb");
  if(!b)return;
  var ac=$(".bc-sec[data-sec=\"acad\"]"); if(!ac)return;
  var sc=+($("#bc-sc",ac)||{textContent:0}).textContent;
  if(sc<6)return;
  e.stopPropagation();
  var nm=($("#bc-nm",ac)||{value:""}).value.trim()||"Peserta";
  var d=new Date().toISOString().slice(0,10);
  sidik(nm,d).then(function(ser){
    var cv=D.createElement("canvas");cv.width=1000;cv.height=680;
    var c=cv.getContext("2d");
    c.fillStyle="#050807";c.fillRect(0,0,1000,680);
    c.strokeStyle="#00FF88";c.lineWidth=4;c.strokeRect(30,30,940,620);
    c.fillStyle="#00FF88";c.font="600 20px monospace";c.fillText("ALFILIATOR ACADEMY",70,110);
    c.fillStyle="#FFFFFF";c.font="600 62px Georgia";c.fillText("Sertifikat",70,200);
    c.font="300 26px sans-serif";c.fillStyle="#9AA5A0";c.fillText("diberikan kepada",70,258);
    c.fillStyle="#7CFFC0";c.font="600 54px Georgia";c.fillText(nm.slice(0,28),70,330);
    c.fillStyle="#9AA5A0";c.font="300 22px sans-serif";
    c.fillText("telah lulus "+KURSUS+", 6 dari 6 soal.",70,395);
    c.fillStyle="#00FF88";c.font="400 17px monospace";
    c.fillText(ser,70,505);
    c.fillStyle="#9AA5A0";c.font="400 13px monospace";
    c.fillText("Terbit "+d,70,532);
    c.fillText(location.host+"/verifikasi.html",70,556);
    var box=$("#bc-cw",ac);
    box.innerHTML="";
    box.appendChild(cv);
    cv.className="bc-cert";
    var dl=D.createElement("a");
    dl.href=cv.toDataURL("image/png");dl.download="sertifikat-"+ser+".png";
    dl.className="btn ghost";dl.textContent="Unduh PNG";box.appendChild(dl);
    var url=base()+"verifikasi.html?s="+ser+"&n="+encodeURIComponent(nm)+"&d="+d;
    var vv=D.createElement("a");
    vv.href=url;vv.target="_blank";vv.rel="noopener";
    vv.className="btn ghost";vv.textContent="Buka halaman verifikasi";box.appendChild(vv);
    var cp=D.createElement("button");
    cp.className="btn ghost";cp.textContent="Salin tautan verifikasi";
    cp.onclick=function(){navigator.clipboard&&navigator.clipboard.writeText(url);
      cp.textContent="Tersalin";setTimeout(function(){cp.textContent="Salin tautan verifikasi"},1400)};
    box.appendChild(cp);
  });
},true);
})();
