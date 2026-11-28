import pathlib, sys, py_compile
p = pathlib.Path("export.py")
s = p.read_text(encoding="utf-8")

if "boost.css" in s:
    print("sudah tertambal, lewati"); sys.exit(0)

anchor = "    h = BUILT[path]\n"
if anchor not in s:
    sys.exit("anchor tidak ketemu — struktur export.py berubah")

inject = (
    '    h = re.sub(r\'<link rel="stylesheet" href="[^"]*boost\\.css">\\n?\', "", h)\n'
    '    h = re.sub(r\'<script src="[^"]*boost\\.js" defer></script>\\n?\', "", h)\n'
    '    h = h.replace("</head>", \'<link rel="stylesheet" href="\' + prefix + \'boost.css">\\n</head>\', 1)\n'
    '    h = h.replace("</body>", \'<script src="\' + prefix + \'boost.js" defer></script>\\n</body>\', 1)\n'
)
s = s.replace(anchor, anchor + inject, 1)
p.write_text(s, encoding="utf-8")

py_compile.compile("export.py", doraise=True)
print("export.py tertambal dan sintaks bersih")
