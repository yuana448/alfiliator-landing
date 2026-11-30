(function(){
"use strict";
var D=document,R=document.documentElement;
if(R.hasAttribute("data-b5"))return;
R.setAttribute("data-b5","1");
var reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
function $(s,c){return (c||D).querySelector(s)}
function E(t,a,x){var e=D.createElement(t);if(a)for(var k in a){if(k==="class")e.className=a[k];else e.setAttribute(k,a[k])}if(x!=null)e.innerHTML=x;return e}

/* matrix rain: dpr, resize, reset kolom, warna palet, sekali jalan */
var mxBusy=false;
function matrix(){
  if(reduce||mxBusy)return; mxBusy=true;
  var c=E("canvas",{id:"bc-mx"});D.body.appendChild(c);
  var x=c.getContext("2d"),fs=16,dpr=Math.min(2,devicePixelRatio||1),cols=[],iv;
  var col=getComputedStyle(R).getPropertyValue("--gold").trim()||"#00FF88";
  function size(){
    c.width=innerWidth*dpr;c.height=innerHeight*dpr;
    c.style.width=innerWidth+"px";c.style.height=innerHeight+"px";
    cols=[];var n=Math.floor(innerWidth/fs);
    for(var i=0;i<n;i++)cols.push(Math.random()*-50);
  }
  size();addEventListener("resize",size);
  iv=setInterval(function(){
    x.fillStyle="rgba(5,8,7,.16)";x.fillRect(0,0,c.width,c.height);
    x.font=(fs*dpr)+"px monospace";x.fillStyle=col;
    for(var i=0;i<cols.length;i++){
      x.globalAlpha=.4+Math.random()*.6;
      x.fillText(Math.random()>.5?"1":"0",i*fs*dpr,cols[i]*fs*dpr);
      if(cols[i]*fs>innerHeight&&Math.random()>.94)cols[i]=Math.random()*-10;
      cols[i]++;
    }
  },33);
  setTimeout(function(){
    clearInterval(iv);removeEventListener("resize",size);
    c.style.opacity="0";
    setTimeout(function(){c.remove();mxBusy=false},320);
  },1250);
}
window.__bcMatrix=matrix;

/* PDF kontrak */
var jsBusy=false;
function loadPdf(cb){
  if(window.jspdf)return cb();
  if(jsBusy)return setTimeout(function(){loadPdf(cb)},300);
  jsBusy=true;
  var s=E("script",{src:"https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"});
  s.onload=function(){jsBusy=false;cb()};
  s.onerror=function(){jsBusy=false};
  D.head.appendChild(s);
}
function pdfBtn(){
  var s=$('.bc-sec[data-sec="ctr"]'); if(!s||s.querySelector("#bc-pdf"))return;
  var b=E("button",{"class":"btn ghost",id:"bc-pdf"},"Unduh PDF resmi");
  s.appendChild(b);
  b.onclick=function(){
    var n=$("#bc-kn",s).value.trim()||"Klien";
    var j=($("#bc-kt",s).value==="nda")?"Perjanjian Kerahasiaan":"Perjanjian Kerja Sama";
    b.textContent="Menyiapkan…";
    loadPdf(function(){
      if(!window.jspdf){b.textContent="PDF gagal dimuat";return}
      var doc=new window.jspdf.jsPDF({unit:"mm",format:"a4"});
      doc.setFont("courier","bold");doc.setFontSize(15);
      doc.text("SURAT "+j.toUpperCase(),20,24);
      doc.setFont("courier","normal");doc.setFontSize(10);
      doc.text("ALFILIATOR ATELIER DIGITAL",20,31);
      doc.line(20,35,190,35);
      var tgl=new Date().toLocaleDateString("id-ID",{day:"numeric",month:"long",year:"numeric"});
      var isi="Pihak Pertama: ALFILIATOR Atelier Digital\nPihak Kedua: "+n+
        "\nTanggal: "+tgl+
        "\n\n1. Lingkup kerja, tenggat, dan batas revisi ditetapkan tertulis sebelum pekerjaan dimulai."+
        "\n2. Pembayaran 50 persen sebagai tanda jadi, 50 persen sebelum serah terima."+
        "\n3. Garansi bug 30 hari sejak serah terima, di luar penambahan fitur baru."+
        "\n4. Source code dan kredensial diserahkan penuh setelah pelunasan."+
        "\n5. Kerahasiaan data dan kode dijaga kedua pihak selama proyek dan dua tahun setelahnya."+
        "\n6. Sengketa diselesaikan secara musyawarah, hukum yang berlaku di Indonesia."+
        "\n\n\nPihak Pertama                    Pihak Kedua\n\n\n\n____________________        ____________________";
      doc.text(doc.splitTextToSize(isi,170),20,45);
      doc.setFontSize(8);
      doc.text("Dokumen dibuat otomatis. Tinjau sebelum ditandatangani.",20,285);
      doc.save("Kontrak_"+n.replace(/\W/g,"_")+".pdf");
      b.textContent="Unduh PDF resmi";
      matrix();
    });
  };
}

/* banner pasang aplikasi, diingat 7 hari */
function pwaBar(){
  if($("#bc-pwa"))return;
  var bar=E("div",{id:"bc-pwa"});
  bar.innerHTML='<span>Pasang ALFILIATOR untuk akses cepat?</span>'
    +'<button id="bc-pwa-y">Install</button><button id="bc-pwa-n">Nanti</button>';
  D.body.appendChild(bar);
  addEventListener("beforeinstallprompt",function(e){
    e.preventDefault();window.__bip=e;bar.classList.add("on");
  });
  $("#bc-pwa-y",bar).onclick=function(){
    if(window.__bip){window.__bip.prompt();window.__bip=null}
    bar.classList.remove("on");
  };
  $("#bc-pwa-n",bar).onclick=function(){
    localStorage.setItem("alf.pwa",Date.now());bar.classList.remove("on");
  };
  var last=+(localStorage.getItem("alf.pwa")||0);
  if(Date.now()-last>604800000&&matchMedia("(display-mode:standalone)").matches===false){
    setTimeout(function(){if(window.__bip)bar.classList.add("on")},2500);
  }
}

/* seleksi: izinkan di input dan blok kode */
function ghostSel(){
  D.addEventListener("selectstart",function(e){
    if(!R.classList.contains("bc-ghost"))return;
    var t=e.target;
    if(t.tagName==="INPUT"||t.tagName==="TEXTAREA")return;
    if(t.closest&&t.closest(".bc-code,.bc-inp,.bc-ta"))return;
    e.preventDefault();
  });
}

function watchdog(){
  setTimeout(function(){
    if(!window.__bcNet||!document.getElementById("bc-dock")){
      document.documentElement.classList.remove("bc-anim");
    }
  },4000);
}
function boot(){
  watchdog();
  pdfBtn();pwaBar();ghostSel();
  D.addEventListener("click",function(e){
    var t=e.target;
    if(t.closest&&t.closest("#bc-certb,#bc-kgen,#bc-oagen"))matrix();
  });
}
if(D.readyState==="loading")D.addEventListener("DOMContentLoaded",boot);else boot();
})();
