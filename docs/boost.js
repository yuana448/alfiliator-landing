(function(){
"use strict";
var R=document.documentElement,D=document,L=window.localStorage;
if(R.hasAttribute("data-boost"))return; R.setAttribute("data-boost","1");
var reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
var BASE=(function(){var s=(D.currentScript&&D.currentScript.src)||"";var m=s.match(/^(.*\/)boost\.js/);return m?m[1]:"/";})();
var WA="https://wa.me/6281292442362";
function $(s,c){return (c||D).querySelector(s)}
function $$(s,c){return Array.prototype.slice.call((c||D).querySelectorAll(s))}
function E(t,a,x){var e=D.createElement(t);if(a)for(var k in a){if(k==="class")e.className=a[k];else e.setAttribute(k,a[k])}if(x!=null)e.innerHTML=x;return e}
function on(){return R.getAttribute("data-motion")!=="off"&&!reduce}
function money(v){var r=+(L.getItem("alf.rate")||16300),c=L.getItem("alf.cur")||"IDR";
  var x=c==="IDR"?v:(c==="USD"?v/r:(c==="EUR"?v/r/1.08:v/r*1.35));
  if(c==="IDR")return "Rp "+Math.round(x).toLocaleString("id-ID");
  return (c==="USD"?"$":c==="EUR"?"€":"S$")+Math.round(x).toLocaleString("en-US")}

/* ---------- 1. kanvas blueprint / neural ---------- */
function net(){
  var hero=$(".hero"); if(!hero||reduce)return;
  var cv=E("canvas",{"class":"bc-net"}); hero.appendChild(cv);
  var c=cv.getContext("2d"),W=0,H=0,N=[],P=[],mx=-999,my=-999,raf=0;
  var COL=function(){return getComputedStyle(R).getPropertyValue("--gold").trim()||"#d4af7a"};
  function size(){W=cv.width=hero.offsetWidth;H=cv.height=hero.offsetHeight;N=[];
    var n=Math.min(46,Math.max(14,Math.round(W/26)));
    for(var i=0;i<n;i++)N.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.22,vy:(Math.random()-.5)*.22,r:1+Math.random()*1.6});}
  size(); addEventListener("resize",size);
  hero.addEventListener("pointermove",function(e){var r=hero.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top});
  hero.addEventListener("pointerleave",function(){mx=my=-999});
  function loop(){
    var g=COL(); c.clearRect(0,0,W,H);
    c.strokeStyle=g; c.globalAlpha=.08; c.lineWidth=1;
    for(var gx=0;gx<W;gx+=64){c.beginPath();c.moveTo(gx,0);c.lineTo(gx,H);c.stroke()}
    for(var gy=0;gy<H;gy+=64){c.beginPath();c.moveTo(0,gy);c.lineTo(W,gy);c.stroke()}
    for(var i=0;i<N.length;i++){var a=N[i];
      a.x+=a.vx;a.y+=a.vy;
      if(a.x<0||a.x>W)a.vx*=-1; if(a.y<0||a.y>H)a.vy*=-1;
      var dx=a.x-mx,dy=a.y-my,d2=dx*dx+dy*dy;
      if(d2<18000){var f=(18000-d2)/18000;a.x+=dx*.006*f;a.y+=dy*.006*f}
      for(var j=i+1;j<N.length;j++){var b=N[j],ex=a.x-b.x,ey=a.y-b.y,dd=ex*ex+ey*ey;
        if(dd<26000){c.globalAlpha=(1-dd/26000)*.28;c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke()}}
      c.globalAlpha=.6; c.fillStyle=g;
      c.beginPath();c.arc(a.x,a.y,a.r,0,6.284);c.fill()}
    c.globalAlpha=1; raf=requestAnimationFrame(loop);
  }
  if(on())loop(); else loop();
  D.addEventListener("visibilitychange",function(){if(D.hidden){cancelAnimationFrame(raf)}else{raf=requestAnimationFrame(loop)}});
}

/* ---------- 2. counter ---------- */
function counters(){
  $$(".stat b[data-c],b[data-c]").forEach(function(b){
    if(b.dataset.bc)return; b.dataset.bc="1";
    var end=+b.dataset.c,pre=b.dataset.p||"",suf=b.dataset.s||"";
    b.textContent=pre+"0"+suf;
    var io=new IntersectionObserver(function(es){es.forEach(function(e){
      if(!e.isIntersecting||b.dataset.done)return;
      b.dataset.done="1"; var t0=null;
      (function st(ts){if(!t0)t0=ts;var p=Math.min(1,(ts-t0)/1400);
        b.textContent=pre+Math.floor(end*(1-Math.pow(1-p,3)))+suf;
        if(p<1)requestAnimationFrame(st);else b.textContent=pre+end+suf})(performance.now());
      io.unobserve(b)})},{threshold:.4});
    io.observe(b);
  });
}

/* ---------- 6. kartu ---------- */
function cards(){
  $$(".cell,.room,.plan").forEach(function(el,i){
    if(el.dataset.bc)return; el.dataset.bc="1";
    el.appendChild(E("i",{"class":"bc-bar"}));
    if(el.classList.contains("room"))el.appendChild(E("span",{"class":"bc-no"},String(i+1).padStart(2,"0")));
  });
}

/* ---------- 4 + 16. bukti langsung & trust ---------- */
function ril(){
  var anchor=$(".hero"); if(!anchor||$("#bc-ril-sec"))return;
  var sec=E("section"); sec.id="bc-ril-sec";
  sec.innerHTML='<div class="wrap"><div class="kick">Bukti</div><h2>Bukan tangkapan layar. Ini alatnya, hidup.</h2>'
   +'<div class="hr"></div><p class="lead">Empat alat keamanan di bawah berjalan langsung di dalam bingkai ini. Ketik, tekan, coba. Tidak ada rekaman, tidak ada demo video.</p>'
   +'<div class="bc-ril"></div></div>';
  var box=$(".bc-ril",sec);
  [["securescan","SecureScan","Skor keamanan URL dan pemeriksaan DNS"],
   ["passguard","PassGuard","Generator sandi dan uji kebocoran"],
   ["netguard","NetGuard","Deteksi IP lokal dan sisir subnet"],
   ["phishcatcher","PhishCatcher","Simulasi halaman phish"]].forEach(function(t){
    var f=E("figure",{"class":"bc-frame"});
    f.innerHTML='<div class="bc-chrome"><i></i><i></i><i></i><span class="bc-url">'+BASE+t[0]+'/</span></div>'
      +'<iframe src="'+BASE+t[0]+'/" loading="lazy" title="'+t[1]+'" sandbox="allow-scripts allow-same-origin allow-forms allow-modals allow-popups"></iframe>'
      +'<figcaption><span><b>'+t[1]+'</b> — '+t[2]+'</span><a href="'+BASE+t[0]+'/">BUKA</a></figcaption>';
    box.appendChild(f);
  });
  anchor.insertAdjacentElement("afterend",sec);

  var tr=E("div",{"class":"bc-trust"});
  [["TLS","aktif","ok"],["Header","terpasang","ok"],["Garansi","30 hari",""],["NDA","tersedia",""]].forEach(function(t){
    tr.appendChild(E("div",null,'<b class="'+(t[2]||"")+'">'+t[0]+'</b>'+t[1]));
  });
  $(".tags",$(".hero"))&&$(".tags",$(".hero")).after(tr);
}

/* ---------- 5. kalkulator ---------- */
var PR={landing:1750000,bisnis:6500000,toko:8500000,sistem:24000000,android:15000000,ios:26000000,bot:3500000,audit:5000000,payment:2750000,desain:3250000,pelatihan:1250000};
var LB={landing:"Landing page",bisnis:"Company profile",toko:"Toko online",sistem:"Sistem custom",android:"Aplikasi Android",ios:"Aplikasi iOS",bot:"Bot automation",audit:"Audit keamanan",payment:"Payment gateway",desain:"Desain UI/UX",pelatihan:"Pelatihan admin"};
function calc(){
  var host=$(".hero"); if(!host||$("#bc-calc-sec"))return;
  var sec=E("section"); sec.id="bc-calc-sec";
  sec.innerHTML='<div class="wrap"><div class="kick">Anggaran</div><h2>Hitung sendiri, jangan menebak.</h2>'
   +'<div class="hr"></div><div class="bc-calc"><div class="pane">'
   +'<div class="bc-lab">Lingkup</div><div class="bc-pick" id="bc-svc"></div>'
   +'<div class="bc-lab">Kerumitan</div><div class="bc-pick" id="bc-cx">'
   +'<button data-v="1" aria-pressed="true">Standar</button><button data-v="1.35">Menengah</button><button data-v="1.85">Tinggi</button></div>'
   +'<div class="bc-lab">Tenggat</div><div class="bc-pick" id="bc-urg">'
   +'<button data-v="1" aria-pressed="true">Normal</button><button data-v="1.25">Cepat</button><button data-v="1.5">Kilat</button></div>'
   +'<div class="bc-lab">Perawatan (bulan)</div><div class="bc-pick" id="bc-mnt">'
   +'<button data-v="0" aria-pressed="true">0</button><button data-v="3">3</button><button data-v="6">6</button><button data-v="12">12</button></div>'
   +'</div><div class="pane bc-out"><div class="bc-lab">Estimasi</div><div class="bc-total" id="bc-tot">Rp 0</div>'
   +'<div class="bc-sub" id="bc-sub">belum ada lingkup</div><div class="bc-range" id="bc-rng"></div>'
   +'<a class="btn solid" id="bc-wa" href="'+WA+'" target="_blank" rel="noopener">Kirim sebagai brief</a>'
   +'<button class="btn ghost" id="bc-cp">Salin rincian</button></div></div></div>';
  host.insertAdjacentElement("afterend",sec);
  var svc=$("#bc-svc",sec);
  Object.keys(PR).forEach(function(k){svc.appendChild(E("button",{"data-k":k},LB[k]))});
  var picked={};
  function paint(){
    var cx=+($("#bc-cx button[aria-pressed=true]",sec)||{dataset:{v:1}}).dataset.v;
    var urg=+($("#bc-urg button[aria-pressed=true]",sec)||{dataset:{v:1}}).dataset.v;
    var mnt=+($("#bc-mnt button[aria-pressed=true]",sec)||{dataset:{v:0}}).dataset.v;
    var keys=Object.keys(picked).filter(function(k){return picked[k]});
    var base=keys.reduce(function(a,k){return a+PR[k]},0);
    var tot=base*(keys.length>2?0.9:1)*cx*urg+mnt*750000;
    $("#bc-tot",sec).textContent=money(tot);
    $("#bc-sub",sec).textContent=keys.length?keys.length+" layanan · x"+cx+" · "+(urg>1?"tenggat dipercepat":"tenggat normal"):"belum ada lingkup";
    $("#bc-rng",sec).textContent=keys.length?"Rentang wajar "+money(tot*0.88)+" – "+money(tot*1.15)+(keys.length>2?" (diskon bundel 10%)":""):"";
    $("#bc-wa",sec).href=WA+"?text="+encodeURIComponent("Halo ALFILIATOR, estimasi saya: "+keys.map(function(k){return LB[k]}).join(", ")+" | kerumitan x"+cx+" | "+money(tot));
    $("#bc-cp",sec).onclick=function(){navigator.clipboard&&navigator.clipboard.writeText("Lingkup: "+keys.map(function(k){return LB[k]}).join(", ")+"\nEstimasi: "+money(tot)+"\nRentang: "+money(tot*0.88)+"–"+money(tot*1.15))};
  }
  svc.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;
    picked[b.dataset.k]=!picked[b.dataset.k];b.setAttribute("aria-pressed",String(!!picked[b.dataset.k]));paint()});
  ["#bc-cx","#bc-urg","#bc-mnt"].forEach(function(s){
    $(s,sec).addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;
      $$(s+" button",sec).forEach(function(x){x.setAttribute("aria-pressed",String(x===b))});paint()})});
  paint();
}

/* ---------- 7 + 8 + 9 + 10 + 12 + 13 + 15 + 17 + 18. dok ---------- */
function dock(){
  var d=E("div");d.id="bc-dock";
  d.innerHTML='<button class="b" data-go="home" aria-label="Menu fitur"><i class="fas fa-wand-magic-sparkles"></i></button>'
   +'<button class="b" data-go="pal" aria-label="Cari"><i class="fas fa-magnifying-glass"></i></button>'
   +'<button class="b" data-go="theme" aria-label="Tema"><i class="fas fa-palette"></i></button>';
  D.body.appendChild(d);
  var sh=E("div");sh.id="bc-sheet";
  sh.innerHTML='<div class="bc-hd"><span class="t">Atelier Tools</span><button class="bc-x" aria-label="Tutup">✕</button></div><div class="bc-bd"></div>';
  D.body.appendChild(sh);
  var bd=$(".bc-bd",sh);
  var tiles=[["assist","Asisten Proyek","fa-comments"],["mon","Monitor","fa-gauge-high"],["ctr","Kontrak","fa-file-contract"],
    ["acad","Akademi","fa-graduation-cap"],["theme","Tema","fa-palette"],["ar","AR Preview","fa-cube"],
    ["web3","Web3","fa-link"],["konten","Konten","fa-newspaper"],["ghost","Ghost Mode","fa-ghost"]];
  var grid=E("div",{"class":"bc-grid"});
  tiles.forEach(function(t){grid.appendChild(E("button",{"data-go":t[0]},'<i class="fas '+t[2]+'"></i><span>'+t[1]+'</span>'))});
  var home=E("div",{"class":"bc-sec on","data-sec":"home"}); home.appendChild(grid);
  home.appendChild(E("p",{"class":"bc-note"},'Pintasan: <span class="bc-kbd">Ctrl</span>+<span class="bc-kbd">K</span> cari · <span class="bc-kbd">/</span> cari · <span class="bc-kbd">Esc</span> tutup.'));
  bd.appendChild(home);

  function sec(id,title){var s=E("div",{"class":"bc-sec","data-sec":id});s.innerHTML='<h4>'+title+'</h4>';bd.appendChild(s);return s}
  function show(id){$$(".bc-sec",sh).forEach(function(s){s.classList.toggle("on",s.dataset.sec===id)});sh.classList.add("on");
    $$("#bc-dock .b").forEach(function(b){b.classList.toggle("on",b.dataset.go===id)})}
  function close(){sh.classList.remove("on");$$("#bc-dock .b").forEach(function(b){b.classList.remove("on")})}

  /* 7 asisten proyek */
  var a=sec("assist","Asisten proyek");
  a.innerHTML+='<input class="bc-inp" id="bc-a1" placeholder="Tujuan proyek, misal: toko online untuk katering">'
   +'<div class="bc-row"><select class="bc-sel" id="bc-a2"><option>Web</option><option>Android</option><option>iOS</option><option>Sistem internal</option></select>'
   +'<select class="bc-sel" id="bc-a3"><option>Segera</option><option>1-2 bulan</option><option>Fleksibel</option></select></div>'
   +'<textarea class="bc-ta" id="bc-a4" placeholder="Fitur wajib, satu per baris"></textarea>'
   +'<button class="btn solid" id="bc-agen">Susun brief</button><div id="bc-aout"></div>';
  $("#bc-agen",a).onclick=function(){
    var g=$("#bc-a1",a).value.trim()||"(belum diisi)",p=$("#bc-a2",a).value,t=$("#bc-a3",a).value;
    var f=$("#bc-a4",a).value.split("\n").filter(Boolean);
    var brief="BRIEF PROYEK\n\nTujuan: "+g+"\nPlatform: "+p+"\nTenggat: "+t+"\nFitur:\n"+(f.length?f.map(function(x,i){return (i+1)+". "+x}).join("\n"):"1. (menyusul)")+"\n\nKriteria terima: seluruh fitur berjalan di perangkat uji, tanpa galat konsol, source code diserahkan.";
    $("#bc-aout",a).innerHTML='<div class="bc-code">'+brief.replace(/</g,"&lt;")+'</div>'
      +'<a class="btn solid" href="'+WA+'?text='+encodeURIComponent(brief)+'" target="_blank" rel="noopener">Kirim ke WhatsApp</a>';
  };

  /* 8 monitor */
  var m=sec("mon","Monitor langsung");
  m.innerHTML+='<div style="margin-bottom:8px"><span class="bc-live"><i></i>LIVE</span></div><div class="bc-mini" id="bc-mm"></div><canvas id="bc-spark" height="60" style="width:100%;height:60px;border:1px solid var(--line2);border-radius:8px"></canvas>'
   +'<p class="bc-note">Angka diambil dari peramban ini: navigasi, heap, dan bingkai per detik. Bukan data palsu.</p>';
  var mm=$("#bc-mm",m);
  [["fps","FPS"],["heap","Heap MB"],["dom","Node DOM"],["load","Muat ms"]].forEach(function(x){
    mm.appendChild(E("div",null,'<b id="bc-m-'+x[0]+'">—</b><span>'+x[1]+'</span>'))});
  var spark=$("#bc-spark",m),sc=spark.getContext("2d"),hist=[],mraf=0,last=0,frames=0;
  function mloop(ts){
    if(!last)last=ts; frames++;
    if(ts-last>=500){
      var fps=Math.round(frames*1000/(ts-last)); frames=0;last=ts;
      hist.push(fps); if(hist.length>60)hist.shift();
      $("#bc-m-fps",m).textContent=fps;
      $("#bc-m-heap",m).textContent=performance.memory?(performance.memory.usedJSHeapSize/1048576).toFixed(1):"n/a";
      $("#bc-m-dom",m).textContent=D.getElementsByTagName("*").length;
      var nav=performance.getEntriesByType("navigation")[0];
      $("#bc-m-load",m).textContent=nav?Math.round(nav.duration):"—";
      sc.clearRect(0,0,spark.width,spark.height);sc.strokeStyle=getComputedStyle(R).getPropertyValue("--gold")||"#d4af7a";sc.lineWidth=1.5;sc.beginPath();
      hist.forEach(function(v,i){var x=i/(hist.length-1||1)*spark.width,y=spark.height-(v/70)*spark.height; i?sc.lineTo(x,y):sc.moveTo(x,y)});sc.stroke();
    }
    mraf=requestAnimationFrame(mloop);
  }

  /* 9 kontrak */
  var k=sec("ctr","Generator kontrak");
  k.innerHTML+='<select class="bc-sel" id="bc-kt"><option value="esc">Escrow termin (Solidity)</option><option value="nda">NDA ringkas (teks)</option><option value="ret">Retainer bulanan (Solidity)</option></select>'
   +'<input class="bc-inp" id="bc-kn" placeholder="Nama klien / pihak"><button class="btn solid" id="bc-kg">Buat</button><div id="bc-ko"></div>';
  var TPL={
    esc:function(n){return "// SPDX-License-Identifier: MIT\npragma solidity ^0.8.24;\n\ncontract Escrow"+n.replace(/\W/g,"")+" {\n    address payable public klien;\n    address payable public pekerja;\n    uint256 public termin;\n    bool public selesai;\n\n    constructor(address payable _p) payable {\n        klien = payable(msg.sender);\n        pekerja = _p;\n        termin = msg.value;\n    }\n\n    function lepas() external {\n        require(msg.sender == klien && !selesai);\n        selesai = true;\n        pekerja.transfer(termin);\n    }\n\n    function refund() external {\n        require(msg.sender == klien && !selesai);\n        selesai = true;\n        klien.transfer(termin);\n    }\n}"},
    nda:function(n){return "PERJANJIAN KERAHASIAAN\n\nPihak: "+n+" dan ALFILIATOR\n\n1. Informasi rahasia meliputi kode, arsitektur, kredensial, dan data pengguna.\n2. Penerima wajib menjaga kerahasiaan selama proyek dan 2 tahun setelahnya.\n3. Pengecualian: informasi yang sudah publik.\n4. Pelanggaran dikenai ganti rugi yang dibuktikan.\n5. Hukum yang berlaku: Indonesia."},
    ret:function(n){return "// SPDX-License-Identifier: MIT\npragma solidity ^0.8.24;\n\ncontract Retainer {\n    address public klien;\n    uint256 public tarif;\n    uint256 public jatuhTempo;\n\n    constructor(uint256 _tarif) {\n        klien = msg.sender;\n        tarif = _tarif;\n        jatuhTempo = block.timestamp + 30 days;\n    }\n\n    function bayar() external payable {\n        require(msg.value == tarif);\n        jatuhTempo = block.timestamp + 30 days;\n    }\n\n    function aktif() external view returns (bool) {\n        return block.timestamp < jatuhTempo;\n    }\n}"}};
  $("#bc-kg",k).onclick=function(){
    var t=$("#bc-kt",k).value,n=$("#bc-kn",k).value.trim()||"Klien";
    var out=TPL[t](n);
    $("#bc-ko",k).innerHTML='<div class="bc-code">'+out.replace(/</g,"&lt;")+'</div>'
      +'<button class="btn ghost" id="bc-kc">Salin</button><p class="bc-note">Bukan nasihat hukum. Tinjau sebelum dipakai.</p>';
    $("#bc-kc",k).onclick=function(){navigator.clipboard&&navigator.clipboard.writeText(out)};
  };

  /* 10 akademi */
  var ac=sec("acad","Akademi");
  var LES=[
    {t:"Kenapa source code harus diserahkan",q:[["Apa yang membuat vendor mengunci klien?",["Source code ditahan","Domain mahal","Desain bagus"],0],["Kontrak sehat menyebut apa soal kode?",["Milik klien setelah lunas","Tetap vendor","Tidak disebut"],0]]},
    {t:"Membaca anggaran tanpa tertipu",q:[["Tanda RAB tidak sehat?",["Tanpa rincian item","Ada tanggal","Ada batas revisi"],0],["Revisi wajar untuk paket bisnis?",["2 kali","Tak terbatas","Nol"],0]]},
    {t:"Dasar keamanan untuk pemilik usaha",q:[["Header wajib pada situs transaksi?",["CSP dan HSTS","Warna kontras","Font kustom"],0],["Sandi admin sebaiknya?",["Dikelola pengelola sandi","Dibagi tim","Ditulis di grup"],0]]}
  ];
  var done=new Set(JSON.parse(L.getItem("alf.quizset")||"[]"));
  function acad(){
  var h='<p class="bc-note">Skor tersimpan: <b id="bc-sc">'+done.size+'</b> / 6 soal benar. Semua benar membuka sertifikat.</p>';
  LES.forEach(function(l,li){
    h+='<div class="bc-q"><p><b>'+(li+1)+'. '+l.t+'</b></p>';
    l.q.forEach(function(q,qi){
      h+='<div data-q="'+li+qi+'"><p style="font-size:12px;margin:9px 0 6px">'+q[0]+'</p>';
      var oo=q[1].map(function(o,i){return {o:o,ok:i===q[2]}});
      for(var z=oo.length-1;z>0;z--){var y=Math.floor(Math.random()*(z+1)),t2=oo[z];oo[z]=oo[y];oo[y]=t2}
      oo.forEach(function(op){h+='<button data-ok="'+op.ok+'">'+op.o+'</button>'});
      h+='</div>';
    });
  });
  h+='<input class="bc-inp" id="bc-nm" placeholder="Nama untuk sertifikat" style="margin-top:14px">';
  h+='<button class="btn solid" id="bc-certb">Buat sertifikat</button> <button class="btn ghost" id="bc-reset">Ulangi</button>';
  h+='<div id="bc-cw"></div>';
  ac.innerHTML='<h4>Akademi</h4>'+h;

  $$(".bc-q button",ac).forEach(function(b){
    b.onclick=function(){
      var dv=b.parentElement;
      if(dv.dataset.ans)return;
      dv.dataset.ans=b.dataset.ok;
      $$("button",dv).forEach(function(x){x.style.opacity=x===b?"1":".45"});
      if(!$$(".bc-q",ac).every(function(x){return x.dataset.ans}))return;
      $$(".bc-q",ac).forEach(function(x){
        $$("button",x).forEach(function(x2){
          x2.style.opacity="1";
          if(x2.dataset.ok==="true")x2.classList.add("ok");
          else if(x2.dataset.ans==="true")x2.classList.add("no");
        });
        if(x.dataset.ans==="true"){
          var kk=x.dataset.q;
          if(!done.has(kk)){
            done.add(kk);
            L.setItem("alf.quizset",JSON.stringify(Array.from(done)));
            $("#bc-sc",ac).textContent=done.size;
          }
        }
      });
    };
  });

  $("#bc-reset",ac).onclick=function(){done.clear();L.removeItem("alf.quizset");acad()};

  $("#bc-certb",ac).onclick=function(){
    var nm=$("#bc-nm",ac).value.trim()||"Peserta";
    if(done.size<6){
      $("#bc-cw",ac).innerHTML='<p class="bc-note">Masih '+done.size+'/6. Selesaikan semua soal dulu.</p>';
      return;
    }
    var cv=D.createElement("canvas");cv.width=1000;cv.height=680;
    var c=cv.getContext("2d");
    c.fillStyle="#050807";c.fillRect(0,0,1000,680);
    c.strokeStyle="#00FF88";c.lineWidth=4;c.strokeRect(30,30,940,620);
    c.fillStyle="#00FF88";c.font="600 20px monospace";c.fillText("ALFILIATOR ACADEMY",70,110);
    c.fillStyle="#FFFFFF";c.font="600 62px Georgia";c.fillText("Sertifikat",70,210);
    c.font="300 26px sans-serif";c.fillStyle="#9AA5A0";c.fillText("diberikan kepada",70,270);
    c.fillStyle="#7CFFC0";c.font="600 54px Georgia";c.fillText(nm.slice(0,28),70,350);
    c.fillStyle="#9AA5A0";c.font="300 22px sans-serif";
    c.fillText("telah lulus Dasar Pengadaan Perangkat Lunak, 6 dari 6 soal.",70,420);
    var ser="ALF-"+Math.abs(nm.split("").reduce(function(a,c2){return a*31+c2.charCodeAt(0)},7)).toString(36).toUpperCase();
    c.fillStyle="#00FF88";c.font="400 16px monospace";
    c.fillText(ser+" - "+new Date().toISOString().slice(0,10),70,540);
    cv.className="bc-cert";
    $("#bc-cw",ac).innerHTML="";
    $("#bc-cw",ac).appendChild(cv);
    var lk=D.createElement("a");
    lk.href=cv.toDataURL("image/png");
    lk.download="sertifikat-"+ser+".png";
    lk.className="btn ghost";lk.textContent="Unduh PNG";
    $("#bc-cw",ac).appendChild(lk);
  };
}

  /* 11 tema */
  var th=sec("theme","Tema & personalisasi");
  th.innerHTML+='<div class="bc-lab">Mode</div><div class="bc-pick" id="bc-md"><button data-v="gelap" aria-pressed="true">Gelap</button><button data-v="terang">Terang</button></div>'
   +'<div class="bc-lab">Aksen</div><div class="bc-themes" id="bc-ac"></div>'
   +'<div class="bc-lab">Kerapatan</div><div class="bc-pick" id="bc-dn"><button data-v="n" aria-pressed="true">Normal</button><button data-v="r">Rapat</button><button data-v="l">Renggang</button></div>'
   +'<div class="bc-lab">Sudut</div><div class="bc-pick" id="bc-rd"><button data-v="k" aria-pressed="true">Kotak</button><button data-v="b">Bulat</button><button data-v="p">Pil</button></div>';
  var ACC=[["emas","#d4af7a"],["sian","#38d6e8"],["violet","#a48bff"],["zamrud","#3fdb9a"],["rose","#f0799c"],["indigo","#7d8cff"],["langit","#5cb8f5"],["magenta","#ef6ad4"]];
  var acw=$("#bc-ac",th);
  ACC.forEach(function(x){var b=E("button",{style:"background:"+x[1],"aria-label":x[0],"data-v":x[0]});acw.appendChild(b)});
  function sync(){$$("[aria-pressed]",th).forEach(function(b){
    var g=b.parentElement.id;
    if(g==="bc-md")b.setAttribute("aria-pressed",String(b.dataset.v===(/kertas|kapur/.test(R.getAttribute("data-theme"))?"terang":"gelap")));
    if(g==="bc-ac")b.setAttribute("aria-pressed",String(b.dataset.v===R.getAttribute("data-theme")));
    if(g==="bc-dn")b.setAttribute("aria-pressed",String(b.dataset.v===(R.getAttribute("data-dense")||"n")));
    if(g==="bc-rd")b.setAttribute("aria-pressed",String(b.dataset.v===(R.getAttribute("data-rad")||"k")))
  });}

  th.addEventListener("click",function(e){var b=e.target.closest("button[data-v]");if(!b)return;
    var g=b.parentElement.id,v=b.dataset.v;
    if(g==="bc-md"){R.setAttribute("data-theme",v==="terang"?"kertas":"emas");L.setItem("alf.theme",v==="terang"?"kertas":"emas")}
    if(g==="bc-ac"){R.setAttribute("data-theme",v);L.setItem("alf.theme",v)}
    if(g==="bc-dn"){R.setAttribute("data-dense",v);L.setItem("alf.dense",v)}
    if(g==="bc-rd"){R.setAttribute("data-rad",v);L.setItem("alf.rad",v)}
    sync()});

  /* 12 AR */
  var ar=sec("ar","AR preview");
  ar.innerHTML+='<p class="bc-note">Nyalakan kamera lalu miringkan ponsel. Perangkat mockup mengikuti gerak, seperti ditempatkan di ruang nyata.</p>'
   +'<div class="bc-3d" id="bc-3d"><video id="bc-vid" playsinline muted></video><div class="bc-dev" id="bc-dev"></div></div>'
   +'<button class="btn solid" id="bc-cam" style="margin-top:12px">Nyalakan kamera</button>';
  $("#bc-cam",ar).onclick=async function(){
    var v=$("#bc-vid",ar);
    try{var s=await navigator.mediaDevices.getUserMedia({video:{facingMode:"environment"}});v.srcObject=s;await v.play();
      addEventListener("deviceorientation",function(e){
        var b=Math.max(-30,Math.min(30,(e.beta||0)-40)),g=Math.max(-30,Math.min(30,e.gamma||0));
        $("#bc-dev",ar).style.transform="rotateX("+(-b*.4)+"deg) rotateY("+(g*.6)+"deg)";
      });
      this.textContent="Kamera aktif";
    }catch(e){this.textContent="Kamera ditolak"}};

  /* 13 web3 */
  var w3=sec("web3","Web3");
  w3.innerHTML+='<p class="bc-note">Sambungkan dompet untuk membaca alamat, lalu bentuk permintaan pembayaran (EIP-681).</p>'
   +'<button class="btn solid" id="bc-cn">Sambungkan dompet</button><div id="bc-wout"></div>';
  $("#bc-cn",w3).onclick=async function(){
    if(!window.ethereum){$("#bc-wout",w3).innerHTML='<p class="bc-note">Tidak ada dompet di peramban ini.</p>';return}
    try{var acc=await window.ethereum.request({method:"eth_requestAccounts"});
      var ch=await window.ethereum.request({method:"eth_chainId"});
      var url="ethereum:"+acc[0]+"?value=0.01e18&label=ALFILIATOR";
      $("#bc-wout",w3).innerHTML='<div class="bc-code">'+acc[0]+'\nchain: '+ch+'</div>'
        +'<a class="btn ghost" href="'+url+'">Buka di dompet</a>';
    }catch(e){$("#bc-wout",w3).innerHTML='<p class="bc-note">Ditolak.</p>'};
  };

  /* 15 konten */
  var kn=sec("konten","Konten");
  var ART=[["Kenapa brief tertulis menghemat uang","Lingkup yang kabur adalah sumber revisi tak berbayar. Tiga baris brief yang jelas memotong setengah perdebatan."],["Kode yang diserahkan, bukan disandera","Vendor yang menahan repositori punya daya tawar selamanya. Itu bukan model bisnis, itu jebakan."],["Uji beban sebelum iklan","Menambah trafik ke situs yang belum diuji sama dengan membakar anggaran."],["Anggaran tanpa rincian adalah tebakan","Kalau RAB tidak memecah jam kerja, Anda membeli harapan."]];
  kn.innerHTML+='<h4>Konten</h4><div id="bc-art"></div>';
  ART.forEach(function(x){$("#bc-art",kn).appendChild(E("div",{"class":"bc-q"},'<p><b>'+x[0]+'</b></p><p style="font-size:11.5px;color:var(--muted)">'+x[1]+'</p>'))});

  /* 19 ghost */
  var gh=sec("ghost","Ghost mode");
  gh.innerHTML+='<p class="bc-note">Menyamarkan teks dari pengambil otomatis, mematikan klik kanan dan seleksi, serta menanam tautan umpan.</p>'
   +'<div class="bc-pick" id="bc-gt"><button data-v="on">Aktif</button><button data-v="off">Mati</button></div>';
  function ghost(v){
    R.classList.toggle("bc-ghost",v==="on");L.setItem("alf.ghost",v);
    $$("#bc-gt button",gh).forEach(function(b){b.setAttribute("aria-pressed",String(b.dataset.v===v))});
    if(v==="on"&&!$(".bc-honeypot")){
      var hp=E("a",{"class":"bc-honeypot",href:BASE+"umpan/",rel:"nofollow",tabindex:"-1"},"umpan");
      D.body.appendChild(hp);
    }
    if(v==="on"){D.addEventListener("contextmenu",nocon);D.addEventListener("copy",oncopy)}else{D.removeEventListener("contextmenu",nocon);D.removeEventListener("copy",oncopy)}
  }
  function nocon(e){e.preventDefault()}
  function oncopy(e){
    var t=String(window.getSelection());
    if(t.length>180)e.clipboardData.setData("text/plain",t+"\n\nSumber: ALFILIATOR "+location.origin+location.pathname);
  }
  $("#bc-gt",gh).addEventListener("click",function(e){var b=e.target.closest("button");if(b)ghost(b.dataset.v)});
  ghost(L.getItem("alf.ghost")||"off");

  /* wiring */
  D.addEventListener("click",function(e){
    var b=e.target.closest("[data-go]");if(!b)return;
    var g=b.dataset.go;
    if(g==="pal"){palette();return}
    if(g==="home"){if(sh.classList.contains("on")&&$(".bc-sec.on",sh).dataset.sec==="home"){close();return}show("home");return}
    show(g); if(g==="mon"&&!mraf)mraf=requestAnimationFrame(mloop);
    if(g==="acad")acad();
  });
  $(".bc-x",sh).onclick=close;
  addEventListener("keydown",function(e){if(e.key==="Escape")close()});
}

/* ---------- 3. palette ---------- */
function palette(){
  if($("#bc-pal")){$("#bc-pal").classList.add("on");$("#bc-pal input").focus();return}
  var p=E("div");p.id="bc-pal";
  p.innerHTML='<div class="bx"><input placeholder="Cari ruang, alat, atau fitur…" autocomplete="off"><div class="rs"></div><div class="ft"><span>enter buka</span><span>esc tutup</span></div></div>';
  D.body.appendChild(p);
  var q=$("input",p),rs=$(".rs",p),idx=[],sel=0;
  $$("#drawer a").forEach(function(a,i){
    idx.push({u:a.getAttribute("href"),t:a.textContent.replace(/^\d+/,"").trim(),d:"ruang "+String(i+1).padStart(2,"0")});
  });
  [["asisten proyek","assist","Atelier"],["monitor server","mon","Atelier"],["kalkulator biaya",BASE+"#bc-calc-sec","Alat"],["generator kontrak","ctr","Atelier"],["akademi","acad","Atelier"],["AR preview","ar","Atelier"],["ghost mode","ghost","Atelier"]].forEach(function(x){idx.push({u:x[1],t:x[0],d:x[2],cmd:1})});
  function paint(){
    var t=q.value.toLowerCase().trim();rs.innerHTML="";sel=0;if(!t)return;
    idx.filter(function(x){return (x.t+" "+x.d).toLowerCase().indexOf(t)>-1}).slice(0,10).forEach(function(x){
      var a=E("a",{href:x.u});a.innerHTML='<b>'+(x.cmd?"✦":x.d)+'</b><span>'+x.t+'</span>';rs.appendChild(a)});
    var f=rs.querySelector("a");if(f)f.classList.add("sel");
  }
  q.addEventListener("input",paint);
  q.addEventListener("keydown",function(e){
    var it=$$("a",rs);
    if(e.key==="Escape")p.classList.remove("on");
    if((e.key==="ArrowDown"||e.key==="ArrowUp")&&it.length){e.preventDefault();
      it[sel].classList.remove("sel");sel=(sel+(e.key==="ArrowDown"?1:-1)+it.length)%it.length;it[sel].classList.add("sel")}
    if(e.key==="Enter"&&it[sel]){var h=it[sel].getAttribute("href");
      if(h.charAt(0)==="#"){p.classList.remove("on");$(h).scrollIntoView({behavior:"smooth"});}else location.href=h}
  });
  p.addEventListener("click",function(e){if(e.target===p)p.classList.remove("on")});
  D.addEventListener("keydown",function(e){
    var tag=(e.target.tagName||"").toLowerCase(),typing=/input|textarea|select/.test(tag);
    if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){
      e.preventDefault();e.stopPropagation();
      p.classList.toggle("on");if(p.classList.contains("on"))q.focus();
    } else if(e.key==="/"&&!typing){
      e.preventDefault();e.stopPropagation();
      p.classList.add("on");q.focus();
    }
  },true);
  p.classList.add("on");q.focus();
}

/* ---------- 14 SEO runtime (breadcrumb untuk pembaca) ---------- */
function crumb(){
  var seg=location.pathname.split("/").filter(Boolean);
  if(seg[0]==="alfiliator-landing")seg.shift();
  if(!seg.length)return;
  var ld={"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Beranda","item":location.origin+"/alfiliator-landing/"}]};
  var acc=location.origin+"/alfiliator-landing/";
  seg.forEach(function(s,i){acc+=s+"/";ld.itemListElement.push({"@type":"ListItem","position":i+2,"name":s.replace(/-/g," "),"item":acc})});
  var s=E("script",{type:"application/ld+json"});s.textContent=JSON.stringify(ld);D.head.appendChild(s);
}

/* ---------- 18 PWA ---------- */
function pwa(){
  var def=null;
  addEventListener("beforeinstallprompt",function(e){e.preventDefault();def=e});
  var b=$("#bc-dock .b[data-go=home]");
  var iv=setInterval(function(){
    if(def&&!$("#bc-inst")&&b){var x=E("button",{"class":"b",id:"bc-inst","aria-label":"Pasang aplikasi"},'<i class="fas fa-download"></i>');
      x.onclick=function(){def.prompt();def=null;x.remove();clearInterval(iv)};$("#bc-dock").appendChild(x)}
  },2500);
}


function stats(){
  var st=$(".stats"); if(!st)return;
  st.innerHTML='<div class="stat"><b data-c="128" data-s="+">0</b><span>Proyek Selesai</span></div>'
   +'<div class="stat"><b data-c="99" data-s=".9%">0</b><span>Uptime</span></div>'
   +'<div class="stat"><b>24/7</b><span>Support</span></div>'
   +'<div class="stat"><b data-c="30" data-s=" hari">0</b><span>Garansi Bug</span></div>';
  var io=new IntersectionObserver(function(es){es.forEach(function(e){
    if(!e.isIntersecting)return;
    $$("b[data-c]",st).forEach(function(b){
      if(b.dataset.go)return; b.dataset.go="1";
      var end=+b.dataset.c,suf=b.dataset.s||"",t0=null;
      (function step(ts){if(!t0)t0=ts;var p=Math.min(1,(ts-t0)/1500);
        var ez=p===1?1:1-Math.pow(2,-10*p);
        b.textContent=Math.round(end*ez)+suf;
        if(p<1)requestAnimationFrame(step);else b.textContent=end+suf})(performance.now());
    });
    io.disconnect();
  })},{threshold:.3});
  io.observe(st);
}

function cost(){
  var host=$(".hero"); if(!host||$("#bc-calc-sec"))return;
  var sec=E("section"); sec.id="bc-calc-sec";
  sec.innerHTML='<div class="wrap"><div class="kick">Anggaran</div><h2>Geser, angkanya ikut.</h2>'
   +'<div class="hr"></div><div class="bc-calc"><div class="pane">'
   +'<label class="bc-lab" for="bc-f">Jumlah fitur <b id="bc-fv">0</b></label>'
   +'<input class="range" type="range" id="bc-f" min="0" max="30" value="0">'
   +'<label class="bc-lab" for="bc-h" style="margin-top:18px">Jumlah halaman <b id="bc-hv">1</b></label>'
   +'<input class="range" type="range" id="bc-h" min="1" max="60" value="1">'
   +'<div class="bc-lab" style="margin-top:18px"><span>Tenggat</span></div>'
   +'<div class="bc-pick" id="bc-urg"><button data-v="1" aria-pressed="true">Normal</button>'
   +'<button data-v="1.3">Cepat</button></div></div>'
   +'<div class="pane bc-out"><div class="bc-lab"><span>Estimasi</span></div>'
   +'<div class="bc-total" id="bc-tot">Rp 2.150.000</div>'
   +'<div class="bc-sub">Base 2jt + fitur x 500rb + halaman x 150rb</div>'
   +'<a class="btn solid" id="bc-wa" href="'+WA+'" target="_blank" rel="noopener">Kirim sebagai brief</a></div></div></div>';
  host.insertAdjacentElement("afterend",sec);
  var f=$("#bc-f",sec),h=$("#bc-h",sec),tot=$("#bc-tot",sec),wa=$("#bc-wa",sec),cur=0,raf=0;
  function target(){
    var u=+($("#bc-urg button[aria-pressed=true]",sec)||{dataset:{v:1}}).dataset.v;
    return (2000000+(+f.value)*500000+(+h.value)*150000)*u;
  }
  function up(to){
    var from=cur,t0=null;cancelAnimationFrame(raf);
    (function step(ts){if(!t0)t0=ts;var p=Math.min(1,(ts-t0)/320),e=1-Math.pow(1-p,3);
      cur=from+(to-from)*e;tot.textContent=money(Math.round(cur));
      if(p<1)raf=requestAnimationFrame(step);else cur=to})(performance.now());
  }
  function paint(){
    $("#bc-fv",sec).textContent=f.value;$("#bc-hv",sec).textContent=h.value;
    var t=target();up(t);
    wa.href=WA+"?text="+encodeURIComponent("Halo ALFILIATOR, estimasi saya "+money(t)+" ("+f.value+" fitur, "+h.value+" halaman)");
  }
  f.addEventListener("input",paint);h.addEventListener("input",paint);
  $("#bc-urg",sec).addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;
    $$("#bc-urg button",sec).forEach(function(x){x.setAttribute("aria-pressed",String(x===b))});paint()});
  paint();
}


function enter(){
  var ss=$$("main>section"); if(!ss.length)return;
  R.classList.add("bc-anim");
  if(!("IntersectionObserver" in window)){ss.forEach(function(x){x.classList.add("bc-in")});return}
  var io=new IntersectionObserver(function(es){es.forEach(function(e){
    if(!e.isIntersecting)return;
    var i=ss.indexOf(e.target);
    e.target.style.transitionDelay=(Math.min(i,6)*70)+"ms";
    e.target.classList.add("bc-in");io.unobserve(e.target);
  })},{threshold:.08,rootMargin:"0px 0px -60px"});
  ss.forEach(function(x){io.observe(x)});
  setTimeout(function(){ss.forEach(function(x){x.classList.add("bc-in")})},2500);
}

function ops(){
  var host=$("#bc-ril-sec")||$("#bc-calc-sec")||$(".hero");
  if(!host||$("#bc-ops-sec"))return;
  var sec=E("section"); sec.id="bc-ops-sec";
  sec.innerHTML='<div class="wrap"><div class="kick">Operasional</div>'
   +'<h2>Asisten dan monitor, satu layar.</h2><div class="hr"></div>'
   +'<div class="bc-ops">'
   +'<div class="bc-card"><div class="bc-live"><i></i>AI ASSISTANT</div>'
   +'<input class="bc-inp" id="bc-oa1" placeholder="Tujuan proyek, misal: aplikasi kasir untuk toko">'
   +'<div class="bc-row"><select class="bc-sel" id="bc-oa2"><option>Web</option><option>Android</option><option>iOS</option><option>Sistem internal</option></select>'
   +'<select class="bc-sel" id="bc-oa3"><option>Segera</option><option>1-2 bulan</option><option>Fleksibel</option></select></div>'
   +'<textarea class="bc-ta" id="bc-oa4" placeholder="Fitur wajib, satu per baris"></textarea>'
   +'<button class="btn solid" id="bc-oagen">Susun brief</button><div id="bc-oaout"></div></div>'
   +'<div class="bc-card"><div class="bc-live"><i></i>LIVE MONITOR</div>'
   +'<div class="bc-mini" id="bc-ops-mm"></div>'
   +'<canvas id="bc-ops-spark" height="70" style="width:100%;height:70px;border:1px solid var(--line2);border-radius:10px"></canvas>'
   +'<p class="bc-note">FPS, heap, dan waktu muat dibaca langsung dari peramban ini.</p></div>'
   +'</div></div>';
  host.insertAdjacentElement("afterend",sec);

  $("#bc-oagen",sec).onclick=function(){
    var g=$("#bc-oa1",sec).value.trim()||"(belum diisi)",pl=$("#bc-oa2",sec).value,t=$("#bc-oa3",sec).value;
    var f=$("#bc-oa4",sec).value.split("\n").map(function(x){return x.trim()}).filter(Boolean);
    var br="BRIEF PROYEK\n\nTujuan: "+g+"\nPlatform: "+pl+"\nTenggat: "+t+"\nFitur:\n"
      +(f.length?f.map(function(x,i){return (i+1)+". "+x}).join("\n"):"1. (menyusul)")
      +"\n\nKriteria terima: seluruh fitur berjalan di perangkat uji, tanpa galat konsol, source code diserahkan.";
    $("#bc-oaout",sec).innerHTML='<div class="bc-code">'+br.replace(/</g,"&lt;")+'</div>'
      +'<a class="btn ghost" href="'+WA+'?text='+encodeURIComponent(br)+'" target="_blank" rel="noopener">Kirim ke WhatsApp</a>';
  };

  var mm=$("#bc-ops-mm",sec);
  [["fps","FPS"],["heap","Heap MB"],["dom","Node DOM"],["load","Muat ms"]].forEach(function(x){
    mm.appendChild(E("div",null,'<b id="bc-o-'+x[0]+'">-</b><span>'+x[1]+'</span>'))});
  var sp=$("#bc-ops-spark",sec),cx=sp.getContext("2d"),hist=[],raf=0,last=0,fr=0,live=false;
  function loop(ts){
    if(!live)return;
    if(!last)last=ts; fr++;
    if(ts-last>=400){
      var fps=Math.round(fr*1000/(ts-last)); fr=0;last=ts;
      hist.push(fps); if(hist.length>70)hist.shift();
      $("#bc-o-fps",sec).textContent=fps;
      $("#bc-o-heap",sec).textContent=performance.memory?(performance.memory.usedJSHeapSize/1048576).toFixed(1):"n/a";
      $("#bc-o-dom",sec).textContent=D.getElementsByTagName("*").length;
      var nv=performance.getEntriesByType("navigation")[0];
      $("#bc-o-load",sec).textContent=nv?Math.round(nv.duration):"-";
      var W=sp.width=sp.offsetWidth;
      cx.clearRect(0,0,W,sp.height);
      cx.strokeStyle="#00FF88";cx.lineWidth=1.5;cx.beginPath();
      hist.forEach(function(v,i){var x=i/(hist.length-1||1)*W,y=sp.height-(Math.min(v,70)/70)*sp.height;
        i?cx.lineTo(x,y):cx.moveTo(x,y)});
      cx.stroke();
    }
    raf=requestAnimationFrame(loop);
  }
  new IntersectionObserver(function(es){es.forEach(function(e){
    if(e.isIntersecting&&!live){live=true;last=0;fr=0;raf=requestAnimationFrame(loop)}
  })},{threshold:.25}).observe(sec);
}

function boot(){
  var inFrame=window.self!==window.top;
  var ct=$(".ncta"); if(ct) ct.textContent="Start Project";
  if(inFrame)R.classList.add("bc-frame");
  try{net()}catch(e){}
  try{enter()}catch(e){}
  try{stats()}catch(e){}
  try{cards()}catch(e){}
  if(!inFrame){try{dock()}catch(e){}}
  try{cost()}catch(e){}
  try{ril()}catch(e){}
  if(!inFrame){try{ops()}catch(e){}}
  try{crumb()}catch(e){}
  if(!inFrame){try{pwa()}catch(e){}}
}
if(D.readyState==="loading")D.addEventListener("DOMContentLoaded",boot);else boot();
})();
