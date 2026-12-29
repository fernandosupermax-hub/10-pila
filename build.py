"""Gera o index.html do site a partir do app (mesmo arquivo usado no Claude)."""
import sys
src = open(sys.argv[1], encoding="utf-8").read()
head = (
        '<link rel="manifest" href="manifest.webmanifest"><meta name="theme-color" content="#0A1512">'
        '<link rel="icon" type="image/png" href="favicon.png"><link rel="apple-touch-icon" href="apple-touch-icon.png">'
        '<script src="fb.js"></script><script src="config.js"></script><script src="site.js"></script>')
# Prévia do link no WhatsApp e nas redes: fica logo no começo, porque o WhatsApp só lê os primeiros 300 KB.
URL = "https://dezpila.web.app/"
og = ('<meta name="description" content="Fala o gasto, confere e salva. O 10 Pila mostra quanto entrou, saiu e sobrou.">'
      '<meta property="og:type" content="website"><meta property="og:locale" content="pt_BR"><meta property="og:site_name" content="10 Pila">'
      '<meta property="og:title" content="Pra onde foi o salário?">'
      '<meta property="og:description" content="Fala o gasto, confere e salva. O 10 Pila mostra quanto entrou, saiu e sobrou.">'
      '<meta property="og:url" content="' + URL + '"><meta property="og:image" content="' + URL + 'img/convite.jpg">'
      '<meta property="og:image:type" content="image/jpeg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">'
      '<meta name="twitter:card" content="summary_large_image">')
src = src.replace('<meta charset="utf-8">', '<meta charset="utf-8">' + og, 1)
i = src.index("</head>")
out = src[:i] + head + src[i:]
out = out.replace("<title>Meu controle financeiro</title>", "<title>10 Pila</title>", 1)
open(sys.argv[2] if len(sys.argv) > 2 else "index.html", "w", encoding="utf-8").write(out)
