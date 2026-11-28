import pathlib, sys
p = pathlib.Path("static/boost.js"); s = p.read_text(encoding="utf-8"); n = 0

# 1. Urutan: kalkulator dulu, baru Bukti
old = '  try{ril()}catch(e){}\n  try{calc()}catch(e){}'
new = '  try{calc()}catch(e){}\n  try{ril()}catch(e){}'
if old in s: s = s.replace(old, new); n += 1

# 2. Sertifikat: skor per-soal, bukan penambah tanpa batas
if 'var score=+(L.getItem("alf.quiz")||0);' in s:
    s = s.replace('var score=+(L.getItem("alf.quiz")||0);',
                  'var done=new Set(JSON.parse(L.getItem("alf.quizset")||"[]"));')
    n += 1
s = s.replace("'</b> / 6. Benar semua membuka sertifikat.</p>'",
              "'</b> / 6 soal benar. Semua benar membuka sertifikat.</p>'")
s = s.replace("+score+'</b>", "+done.size+'</b>")
s = s.replace('+score+"</b>"', '+done.size+"</b>"')
oldok = 'if(ok){score=Math.min(6,score+1);L.setItem("alf.quiz",score);$("#bc-sc",ac).textContent=score}'
newok = ('if(ok){var kk=b.parentElement.dataset.q;'
         'if(!done.has(kk)){done.add(kk);L.setItem("alf.quizset",JSON.stringify([].concat(Array.from(done))));'
         '$("#bc-sc",ac).textContent=done.size}}')
if oldok in s: s = s.replace(oldok, newok); n += 1
s = s.replace('if(score<6){$("#bc-cw",ac).innerHTML=\'<p class="bc-note">Masih \'+score+\'/6.',
              'if(done.size<6){$("#bc-cw",ac).innerHTML=\'<p class="bc-note">Masih \'+done.size+\'/6.')
s = s.replace("'<p class=\"bc-note\">Masih '+score+'/6. Selesaikan semua soal dulu.</p>'",
              "'<p class=\"bc-note\">Masih '+done.size+'/6. Selesaikan semua soal dulu.</p>'")

# 3. Tombol ulangi kuis
if 'bc-reset' not in s:
    s = s.replace('<button class="btn solid" id="bc-certb">Buat sertifikat</button>',
      '<button class="btn solid" id="bc-certb">Buat sertifikat</button>'
      ' <button class="btn ghost" id="bc-reset">Ulangi</button>')
    s = s.replace('    $("#bc-certb",ac).onclick=function(){',
      '    $("#bc-reset",ac).onclick=function(){done.clear();L.removeItem("alf.quizset");acad()};\n'
      '    $("#bc-certb",ac).onclick=function(){')
    n += 1

if n < 3: sys.exit("hanya %d/3 perbaikan cocok" % n)
p.write_text(s, encoding="utf-8"); print("boost.js:", n, "perbaikan")
