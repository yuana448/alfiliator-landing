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
