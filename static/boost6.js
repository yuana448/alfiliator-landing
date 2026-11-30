(function(){
"use strict";
var D=document,R=document.documentElement;
if(R.hasAttribute("data-b6"))return;
R.setAttribute("data-b6","1");
function $(s,c){return (c||D).querySelector(s)}
function $$(s,c){return Array.prototype.slice.call((c||D).querySelectorAll(s))}
function E(t,a,x){var e=D.createElement(t);if(a)for(var k in a){if(k==="class")e.className=a[k];else e.setAttribute(k,a[k])}if(x!=null)e.innerHTML=x;return e}
var BASE=(function(){var s=(D.currentScript&&D.currentScript.src)||"";var m=s.match(/^(.*\/)boost6\.js/);return m?m[1]:"/"})();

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
