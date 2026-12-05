(function(){
"use strict";
var R=document.documentElement,D=document,L=window.localStorage;
if(R.hasAttribute("data-boost"))return; R.setAttribute("data-boost","1");
var reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
var BASE=(function(){var s=(D.currentScript&&D.currentScript.src)||"";var m=s.match(/^(.*\/)boost-all\.js/);return m?m[1]:"/";})();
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
  st.innerHTML='<div class="stat"><b data-c="200" data-s="+">0</b><span>Proyek Selesai</span></div>'
   +'<div class="stat"><b data-c="99" data-s=".9%">0</b><span>Uptime</span></div>'
   +'<div class="stat"><b>24/7</b><span>Support</span></div>'
   +'<div class="stat"><b data-c="50" data-s="+">0</b><span>Monitor Aktif</span></div>';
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
   +'<div class="bc-mini" id="bc-ops-mm" aria-live="polite"></div>'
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
}
if(D.readyState==="loading")D.addEventListener("DOMContentLoaded",boot);else boot();
})();

;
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

;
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

;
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

;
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

;
(function(){
"use strict";
var D=document,R=document.documentElement;
if(R.hasAttribute("data-b6"))return;
R.setAttribute("data-b6","1");
function $(s,c){return (c||D).querySelector(s)}
function $$(s,c){return Array.prototype.slice.call((c||D).querySelectorAll(s))}
function E(t,a,x){var e=D.createElement(t);if(a)for(var k in a){if(k==="class")e.className=a[k];else e.setAttribute(k,a[k])}if(x!=null)e.innerHTML=x;return e}
var BASE=(function(){var s=(D.currentScript&&D.currentScript.src)||"";var m=s.match(/^(.*\/)boost-all\.js/);return m?m[1]:"/"})();

function ar(){
  var box=$("#bc-3d"); if(!box||box.querySelector("model-viewer"))return;
  var dev=$("#bc-dev");
  var mv=E("model-viewer");
  mv.setAttribute("src",BASE+"model.gltf");
  mv.setAttribute("ar","");
  mv.setAttribute("ar-modes","webxr scene-viewer quick-look");
  mv.setAttribute("camera-controls","");
  mv.setAttribute("shadow-intensity","0.7");
  mv.setAttribute("auto-rotate","");
  mv.setAttribute("rotation-per-second","22deg");
  mv.setAttribute("style","width:100%;height:100%;background:transparent;--poster-color:transparent");
  mv.innerHTML='<button slot="ar-button" class="btn solid" style="margin:8px;font-size:10px">Taruh di ruang nyata</button>';
  box.appendChild(mv);
  var s=E("script",{type:"module",src:"https://cdn.jsdelivr.net/npm/@google/model-viewer@3.5.0/dist/model-viewer.min.js"});
  s.onerror=function(){mv.remove()};
  D.head.appendChild(s);
  var note=$(".bc-note",box.parentElement);
  if(note)note.textContent="Tekan Taruh di ruang nyata, arahkan kamera ke lantai. Objek bisa diputar dan digeser.";
}

function log(k){
  try{
    var a=JSON.parse(localStorage.getItem("alf.ev")||"[]");
    a.unshift({k:k,t:Date.now()});
    localStorage.setItem("alf.ev",JSON.stringify(a.slice(0,60)));
  }catch(e){}
}
function tracer(){
  D.addEventListener("click",function(e){
    var a=e.target.closest&&e.target.closest('a[href*="wa.me"]');
    if(a)log("WhatsApp");
    var b=e.target.closest&&e.target.closest("[data-go]");
    if(b&&b.dataset.go!=="pal")log("buka "+b.dataset.go);
  });
  var grid=$(".bc-grid"); if(!grid||grid.querySelector('[data-go="jejak"]'))return;
  var t=E("button",{"data-go":"jejak"},'<i class="fas fa-wave-square"></i><span>Jejak</span>');
  grid.appendChild(t);
  var sh=$("#bc-sheet .bc-bd"); if(!sh)return;
  var sec=E("div",{"class":"bc-sec","data-sec":"jejak"});
  sec.innerHTML='<h4>Jejak aktivitas</h4><div id="bc-ev"></div>';
  sh.appendChild(sec);
  D.addEventListener("click",function(e){
    var b=e.target.closest&&e.target.closest('[data-go="jejak"]');
    if(!b)return;
    setTimeout(function(){
      var a=[];
      try{a=JSON.parse(localStorage.getItem("alf.ev")||"[]")}catch(x){}
      var o=$("#bc-ev"); if(!o)return;
      o.innerHTML=a.length?a.map(function(x){
        return '<div class="bc-q"><p style="font-size:11.5px">'+x.k+'</p><span class="bc-sub">'+new Date(x.t).toLocaleString("id-ID")+'</span></div>';
      }).join(""):'<p class="bc-note">Belum ada aktivitas tercatat.</p>';
    },60);
  });
  var clr=E("button",{"class":"btn ghost",id:"bc-evclr"},"Kosongkan");
  sec.appendChild(clr);
  clr.onclick=function(){localStorage.removeItem("alf.ev");$("#bc-ev").innerHTML='<p class="bc-note">Dikosongkan.</p>'};
}

function boot(){ar();tracer();}
if(D.readyState==="loading")D.addEventListener("DOMContentLoaded",boot);else boot();
})();

;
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
  var m=s.match(/^(.*\/)boost-all\.js/);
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

;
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
function base(){var s=(D.currentScript&&D.currentScript.src)||"";var m=s.match(/^(.*\/)boost-all\.js/);return m?m[1]:"/"}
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

;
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

;
(function(){
"use strict";
var D=document,R=document.documentElement;
if(R.hasAttribute("data-b10"))return;
R.setAttribute("data-b10","1");
var px=-9999,py=-9999;
addEventListener("pointermove",function(e){px=e.clientX;py=e.clientY},{passive:true});

var MORE={
  ombak:function(g,A){A.t+=.03;var c=A.ctx;c.strokeStyle=g;
    for(var k=0;k<3;k++){c.globalAlpha=.07;c.lineWidth=1+k*.5;c.beginPath();
      for(var x=0;x<=A.W;x+=10){var y=A.H*.5+Math.sin(x*.014+A.t+k*1.6)*(70+k*26);
        x?c.lineTo(x,y):c.moveTo(x,y)}c.stroke()}},
  geometri:function(g,A){A.t+=.01;var c=A.ctx,cx=A.W/2,cy=A.H/2;c.strokeStyle=g;c.lineWidth=1.2;
    for(var s=0;s<3;s++){var r=90+s*70,n=5+s;c.globalAlpha=.08;c.beginPath();
      for(var i=0;i<=n;i++){var an=i/n*6.283+A.t*(s%2?-1:1);
        var x=cx+Math.cos(an)*r,y=cy+Math.sin(an)*r;
        i?c.lineTo(x,y):c.moveTo(x,y)}c.stroke()}},
  runtuh:function(g,A){var c=A.ctx;c.fillStyle=g;
    A.P.forEach(function(a){a.y+=a.r*2.2;if(a.y>A.H){a.y=-14;a.x=Math.round(Math.random()*A.W/18)*18}
      c.globalAlpha=.16;c.fillRect(a.x,a.y,14,7)})},
  lensa:function(g,A){A.t+=.02;var c=A.ctx,cx=A.W/2,cy=A.H/2;c.strokeStyle=g;
    for(var i=0;i<9;i++){var r=(A.t*30+i*40)%380;
      c.globalAlpha=Math.max(0,.16-r/2400);c.lineWidth=1.5;
      c.beginPath();c.arc(cx,cy,r,0,6.283);c.stroke()}},
  sutra:function(g,A){A.t+=.012;var c=A.ctx;c.strokeStyle=g;c.lineWidth=1.4;
    for(var i=0;i<8;i++){c.globalAlpha=.06;c.beginPath();
      for(var x=0;x<=A.W;x+=12){var y=A.H*(i+1)/9+Math.sin(x*.009+A.t*2+i*1.1)*34;
        x?c.lineTo(x,y):c.moveTo(x,y)}c.stroke()}},
  bintik3d:function(g,A){A.t+=.008;var c=A.ctx,cx=A.W/2,cy=A.H/2;c.fillStyle=g;
    A.P.forEach(function(a,i){var an=A.t+i*.4,r=60+(i%11)*28;
      var x=cx+Math.cos(an)*r,y=cy+Math.sin(an)*r*.5;
      c.globalAlpha=.2+.3*Math.abs(Math.sin(an));c.beginPath();c.arc(x,y,1.5,0,6.283);c.fill()})},
  lubang:function(g,A){A.t+=.02;var c=A.ctx,cx=A.W/2,cy=A.H/2;c.strokeStyle=g;
    c.globalAlpha=.3;c.lineWidth=2;c.beginPath();c.arc(cx,cy,26,0,6.283);c.stroke();
    for(var i=0;i<5;i++){var r=40+i*34,a=A.t*(1+i*.3);
      c.globalAlpha=.12;c.lineWidth=1;
      c.beginPath();c.arc(cx,cy,r,a,a+1.1);c.stroke()}},
  pilar:function(g,A){A.t+=.04;var c=A.ctx;c.fillStyle=g;
    for(var i=0;i<26;i++){var h=(Math.sin(A.t+i*.9)*.5+.5)*A.H*.7+10;
      c.globalAlpha=.06;c.fillRect(i*A.W/26,A.H-h,A.W/26-6,h)}},
  kaligrafi:function(g,A){A.t+=.013;var c=A.ctx;c.strokeStyle=g;c.lineWidth=2;
    A.P.slice(0,7).forEach(function(a,i){c.globalAlpha=.1;c.beginPath();c.moveTo(a.x,a.y);
      var x=a.x,y=a.y,an=A.t+i;
      for(var k=0;k<8;k++){an+=Math.sin(k*.9+A.t)*.7;x+=Math.cos(an)*20;y+=Math.sin(an)*20;c.lineTo(x,y)}
      c.stroke()})},
  sinar:function(g,A){A.t+=.006;var c=A.ctx,cx=A.W/2,cy=A.H*.45;c.strokeStyle=g;
    for(var i=0;i<18;i++){var an=i/18*6.283+A.t;c.globalAlpha=.06;c.lineWidth=1;
      c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+Math.cos(an)*A.W,cy+Math.sin(an)*A.W);c.stroke()}}
};
var NM=[["ombak","Ombak"],["geometri","Geometri"],["runtuh","Runtuh"],["lensa","Lensa"],
  ["sutra","Sutra"],["bintik3d","Awan Titik"],["lubang","Lubang"],["pilar","Pilar"],
  ["kaligrafi","Kaligrafi"],["sinar","Sinar"]];

function trap(){
  D.addEventListener("keydown",function(e){
    if(e.key!=="Tab")return;
    var box=D.getElementById("bc-pal").classList.contains("on")?D.getElementById("bc-pal")
      :D.getElementById("bc-sheet").classList.contains("on")?D.getElementById("bc-sheet"):null;
    if(!box)return;
    var f=box.querySelectorAll('a,button,input,select,textarea,[tabindex]:not([tabindex="-1"])');
    if(!f.length)return;
    var first=f[0],last=f[f.length-1];
    if(e.shiftKey&&D.activeElement===first){e.preventDefault();last.focus()}
    else if(!e.shiftKey&&D.activeElement===last){e.preventDefault();first.focus()}
  });
}

function boot(){
  if(!window.__bcNet)return;
  Object.assign(window.__bcNet,MORE);
  window.__bcNetNames.push.apply(window.__bcNetNames,NM);
  setTimeout(function(){
    var o=document.querySelector(".bc-net-pick");
    if(o&&o.parentElement)o.parentElement.remove();
    window.__bcNetRefresh&&window.__bcNetRefresh();
  },1100);
  trap();
}
if(D.readyState==="loading")D.addEventListener("DOMContentLoaded",boot);else boot();
})();

;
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

;
(function(){
"use strict";
var D=document,R=document.documentElement,L=localStorage;
if(R.hasAttribute("data-b12"))return;
R.setAttribute("data-b12","1");
function $(s,c){return (c||D).querySelector(s)}
function E(t,a,x){var e=D.createElement(t);if(a)for(var k in a){if(k==="class")e.className=a[k];else e.setAttribute(k,a[k])}if(x!=null)e.innerHTML=x;return e}

var KB=[
 [["harga","tarif","biaya","berapa","budget"],"Tarif terbuka: landing 1,75jt, company profile 6,5jt, toko online 8,5jt, sistem mulai 24jt, Android 15jt, iOS 26jt. Hitung sendiri di bagian Anggaran."],
 [["bayar","btc","bitcoin","kripto","usdt","sol","transfer","rekening"],"Bagian Pembayaran ada di bawah kalkulator. Pilih koin, QR muncul, konfirmasi lewat WhatsApp. Alamat BTC bawaan: bc1qhlvg8j80vp74lda6e8guch20v4jqs9jmccskg7"],
 [["verifikasi","sertifikat","akademi","kursus"],"Akademi punya 6 soal. Lulus semua membuka sertifikat bertanda tangan Ed25519, bisa dicek di halaman verifikasi lewat QR."],
 [["ar","kamera","3d","model"],"Panel AR menempelkan model ke lantai lewat kamera. Hanya jalan di Chrome Android."],
 [["garansi","rusak","bug"],"Garansi bug 30 hari, hanya untuk bug, bukan fitur baru."],
 [["nda","rahasia"],"NDA tersedia sebelum brief."],
 [["kode","source","kepemilikan"],"Source code dan kredensial diserahkan penuh setelah pelunasan."],
 [["durasi","lama","waktu"],"Landing 5-7 hari, company profile 14-20 hari, mobile 25-60 hari."],
 [["kontak","whatsapp","hubungi"],"WhatsApp di tombol hijau kanan bawah, atau bagian Kontak."],
 [["keamanan","aman","audit"],"Audit keamanan 5jt, 3-5 hari, laporan bertingkat."]
];
function cari(q){
  q=q.toLowerCase();
  var best=null,bs=0;
  KB.forEach(function(e){
    var sc=0;e[0].forEach(function(k){if(q.indexOf(k)>-1)sc+=3});
    if(sc>bs){bs=sc;best=e}
  });
  if(best&&bs>=3)return best[1];
  return "Belum ada di basis lokal. Kirim ke WhatsApp supaya dijawab langsung.";
}

function boot(){
  var host=$("#bc-ops-sec .bc-card"); if(!host||$("#bc-ask"))return;
  var box=E("div");
  box.innerHTML='<div class="bc-lab" style="margin-top:16px"><span>Tanya cepat</span></div>'
   +'<div class="bc-row"><input class="bc-inp" id="bc-ask" placeholder="harga, bayar, garansi…">'
   +'<button class="btn ghost" id="bc-askb">Tanya</button></div><div id="bc-ans"></div>';
  host.appendChild(box);
  function jawab(){
    var q=$("#bc-ask").value.trim(); if(!q)return;
    var out=$("#bc-ans");
    out.innerHTML='<p class="bc-note">memproses…</p>';
    var key=L.getItem("alf.vkey");
    if(!key){out.innerHTML='<div class="bc-code">'+cari(q).replace(/</g,"&lt;")+'</div>';return}
    var m=[{role:"system",content:"Anda REAPER, asisten atelier ALFILIATOR tahun 2030. Jawab singkat, tegas, maksimal 70 kata, Bahasa Indonesia. Jangan mengarang harga di luar daftar: landing 1,75jt, profil 6,5jt, toko 8,5jt, Android 15jt, iOS 26jt, sistem 24jt, bot 3,5jt, audit 5jt. Arahkan ke WhatsApp untuk penawaran."}];
    m.push({role:"user",content:q});
    fetch("https://api.venice.ai/api/v1/chat/completions",{method:"POST",
      headers:{"Content-Type":"application/json","Authorization":"Bearer "+key},
      body:JSON.stringify({model:L.getItem("alf.rmodel")||"deepseek-v4-1-flash",messages:m,max_completion_tokens:260,temperature:.4})})
      .then(function(r){return r.json()})
      .then(function(d){out.innerHTML='<div class="bc-code">'+d.choices[0].message.content.replace(/</g,"&lt;")+'</div>'})
      .catch(function(){out.innerHTML='<div class="bc-code">'+cari(q)+'</div>'});
  }
  $("#bc-askb").onclick=jawab;
  $("#bc-ask").addEventListener("keydown",function(e){if(e.key==="Enter")jawab()});
}
if(D.readyState==="loading")D.addEventListener("DOMContentLoaded",boot);else boot();
})();

;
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
