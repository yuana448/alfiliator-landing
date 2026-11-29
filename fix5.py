import pathlib, sys
p = pathlib.Path("app.py"); s = p.read_text(encoding="utf-8")

a = '\n#neural{position:absolute'
if a not in s: sys.exit("anchor #neural tidak ada")
s = s.replace(a, '\nCSS += r"""\n#neural{position:absolute', 1)

b = 'html[data-efek="mati"] #neural{opacity:.35}\n\'\'\'\nJS += r"""'
if b not in s: sys.exit("anchor penutup tidak ada")
s = s.replace(b, 'html[data-efek="mati"] #neural{opacity:.35}\n"""\nJS += r"""', 1)

p.write_text(s, encoding="utf-8")
print("app.py ditambal")
