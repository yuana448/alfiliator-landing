import pathlib
p = pathlib.Path("static/boost.js"); s = p.read_text(encoding="utf-8")

a = s.index("function sync(){")
b = s.index('th.addEventListener("click"')

new = r'''function sync(){$$("[aria-pressed]",th).forEach(function(b){
    var g=b.parentElement.id;
    if(g==="bc-md")b.setAttribute("aria-pressed",String(b.dataset.v===(/kertas|kapur/.test(R.getAttribute("data-theme"))?"terang":"gelap")));
    if(g==="bc-ac")b.setAttribute("aria-pressed",String(b.dataset.v===R.getAttribute("data-theme")));
    if(g==="bc-dn")b.setAttribute("aria-pressed",String(b.dataset.v===(R.getAttribute("data-dense")||"n")));
    if(g==="bc-rd")b.setAttribute("aria-pressed",String(b.dataset.v===(R.getAttribute("data-rad")||"k")))
  });}

  '''

s = s[:a] + new + s[b:]
p.write_text(s, encoding="utf-8")
print("sync ditulis ulang dengan penutup lengkap")
