import pathlib, sys, py_compile
p = pathlib.Path("static/boost.js")
s = p.read_text(encoding="utf-8")
n = 0

# 1. closest("section") -> null. Sisipkan langsung setelah hero.
old = 'anchor.closest("section").insertAdjacentElement("afterend",sec);'
new = 'anchor.insertAdjacentElement("afterend",sec);'
if old in s:
    s = s.replace(old, new); n += 1
old2 = 'host.closest("section").insertAdjacentElement("afterend",sec);'
new2 = 'host.insertAdjacentElement("afterend",sec);'
if old2 in s:
    s = s.replace(old2, new2); n += 1

# 2. Ctrl+K: rebut di fase capture supaya handler situs tidak ikut jalan.
oldk = '''  D.addEventListener("keydown",function(e){
    var tag=(e.target.tagName||"").toLowerCase(),typing=/input|textarea|select/.test(tag);
    if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();p.classList.toggle("on");if(p.classList.contains("on"))q.focus()}
    else if(e.key==="/"&&!typing){e.preventDefault();p.classList.add("on");q.focus()}
  });'''
newk = '''  D.addEventListener("keydown",function(e){
    var tag=(e.target.tagName||"").toLowerCase(),typing=/input|textarea|select/.test(tag);
    if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){
      e.preventDefault();e.stopPropagation();
      p.classList.toggle("on");if(p.classList.contains("on"))q.focus();
    } else if(e.key==="/"&&!typing){
      e.preventDefault();e.stopPropagation();
      p.classList.add("on");q.focus();
    }
  },true);'''
if oldk in s:
    s = s.replace(oldk, newk); n += 1

# 3. iframe alat butuh allow-modals untuk alert()
if 'allow-popups allow-popups-to-escape-sandbox' not in s:
    s = s.replace('allow-forms allow-popups"', 'allow-forms allow-modals allow-popups"'); n += 1

if n < 3:
    sys.exit("hanya %d dari 3 perbaikan cocok — hentikan" % n)

p.write_text(s, encoding="utf-8")
print("boost.js diperbaiki:", n, "titik")
