import pathlib, re, sys
p = pathlib.Path("static/boost.js"); s = p.read_text(encoding="utf-8")
new = '''var dv=b.parentElement;
      if(dv.dataset.ans)return; dv.dataset.ans=b.dataset.ok;
      $$("button",dv).forEach(function(x){x.style.opacity=x===b?"1":".45"});
      if(!$$(".bc-q",ac).every(function(x){return x.dataset.ans}))return;
      $$(".bc-q",ac).forEach(function(x){
        $$("button",x).forEach(function(x2){x2.style.opacity="1";
          if(x2.dataset.ok==="true")x2.classList.add("ok");
          else if(x2.dataset.ans==="true")x2.classList.add("no")});
        if(x.dataset.ans==="true"){var kk=x.dataset.q;
          if(!done.has(kk)){done.add(kk);L.setItem("alf.quizset",JSON.stringify(Array.from(done)));$("#bc-sc",ac).textContent=done.size}}
      }}'''
pat = re.compile(r"if\(b\.parentElement\.dataset\.done\)return;.*?textContent=done\.size\}\}", re.S)
s2, n = pat.subn(new, s, count=1)
if n != 1: sys.exit("pola handler tidak cocok")
p.write_text(s2, encoding="utf-8"); print("handler kuis: koreksi tertunda dipasang")
