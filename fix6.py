import pathlib, sys
p = pathlib.Path("static/boost.js"); s = p.read_text(encoding="utf-8")

start = s.index("function acad(){")
i = start + len("function acad(){") - 1
depth = 0; j = i
while j < len(s):
    if s[j] == "{": depth += 1
    elif s[j] == "}":
        depth -= 1
        if depth == 0: break
    j += 1
end = j + 1

new = r'''function acad(){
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
}'''

s = s[:start] + new + s[end:]
p.write_text(s, encoding="utf-8")
print("acad ditulis ulang")
