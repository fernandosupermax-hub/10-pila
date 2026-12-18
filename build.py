"""Gera o index.html do site a partir do app (mesmo arquivo usado no Claude)."""
import sys
src = open(sys.argv[1], encoding="utf-8").read()
head = (
        '<link rel="manifest" href="manifest.webmanifest"><meta name="theme-color" content="#0A1512">'
        '<link rel="icon" type="image/png" href="favicon.png"><link rel="apple-touch-icon" href="apple-touch-icon.png">'
        '<script src="fb.js"></script><script src="config.js"></script><script src="site.js"></script>')
i = src.index("</head>")
out = src[:i] + head + src[i:]
out = out.replace("<title>Meu controle financeiro</title>", "<title>10 Pila</title>", 1)
open(sys.argv[2] if len(sys.argv) > 2 else "index.html", "w", encoding="utf-8").write(out)
