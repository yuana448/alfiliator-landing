import pathlib, sys
p = pathlib.Path("static/boost.js"); s = p.read_text(encoding="utf-8"); n = 0

# 1. Di dalam iframe: jangan pasang dock/palette, cukup tema
old = 'function boot(){\n'
new = 'function boot(){\n  var inFrame=window.self!==window.top;\n  if(inFrame)R.classList.add("bc-frame");\n'
if old in s: s = s.replace(old, new, 1); n += 1
if '  try{dock()}catch(e){}\n' in s:
    s = s.replace('  try{dock()}catch(e){}\n', '  if(!inFrame){try{dock()}catch(e){}}\n'); n += 1
if '  try{pwa()}catch(e){}\n' in s:
    s = s.replace('  try{pwa()}catch(e){}\n', '  if(!inFrame){try{pwa()}catch(e){}}\n'); n += 1

# 2. Sheet tertutup masih bisa dijangkau Tab -> sembunyikan
if '#bc-sheet{visibility:hidden}' not in s:
    pass  # ditangani di CSS

# 3. Kuis: acak opsi, tahan koreksi sampai semua soal terjawab
oldr = '        q[1].forEach(function(o,oi){h+=\'<button data-ok="\'+(oi===q[2])+\'">\'+o+\'</button>\'})});'
newr = ('        var oo=q[1].map(function(o,i){return{o:o,ok:i===q[2]}});\n'
        '        for(var z=oo.length-1;z>0;z--){var y=Math.floor(Math.random()*(z+1)),t2=oo[z];oo[z]=oo[y];oo[y]=t2}\n'
        '        oo.forEach(function(op){h+=\'<button data-ok="\'+op.ok+\'">\'+op.o+\'</button>\'})});')
if oldr in s: s = s.replace(oldr, newr); n += 1

oldh = ('      if(b.parentElement.dataset.done)return; b.parentElement.dataset.done="1";\n'
        '      var ok=b.dataset.ok==="true"; b.classList.add(ok?"ok":"no");\n'
        '      if(ok){var kk=b.parentElement.dataset.q;if(!done.has(kk)){done.add(kk);'
        'L.setItem("alf.quizset",JSON.stringify([].concat(Array.from(done))));$("#bc-sc",ac).textContent=done.size}}});')
newh = ('      var dv=b.parentElement;\n'
        '      if(dv.dataset.ans)return; dv.dataset.ans=b.dataset.ok;\n'
        '      $$("button",dv).forEach(function(x){x.style.opacity=x===b?"1":".45"});\n'
        '      if(!$$(".bc-q",ac).every(function(x){return x.dataset.ans}))return;\n'
        '      $$(".bc-q",ac).forEach(function(x){\n'
        '        $$("button",x).forEach(function(x2){x2.style.opacity="1";\n'
        '          if(x2.dataset.ok==="true")x2.classList.add("ok");\n'
        '          else if(x2.dataset.ans==="true")x2.classList.add("no")});\n'
        '        if(x.dataset.ans==="true"){var kk=x.dataset.q;\n'
        '          if(!done.has(kk)){done.add(kk);L.setItem("alf.quizset",JSON.stringify(Array.from(done)));'
        '$("#bc-sc",ac).textContent=done.size}}\n'
        '      });\n'
        '    }});')
if oldh in s: s = s.replace(oldh, newh); n += 1

# 4. Hentikan interval PWA setelah terpasang
if 'clearInterval' not in s:
    s = s.replace('  setInterval(function(){', '  var iv=setInterval(function(){')
    s = s.replace('def.prompt();def=null;x.remove()', 'def.prompt();def=null;x.remove();clearInterval(iv)')
    n += 1

if n < 5: sys.exit("hanya %d/5 perbaikan cocok" % n)
p.write_text(s, encoding="utf-8"); print("boost.js:", n, "perbaikan")
