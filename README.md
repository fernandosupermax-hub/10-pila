# 10 Pila: controle financeiro (site)

Versão do app fora do Claude, com login por e-mail e senha (Firebase Authentication) e dados por usuário (Cloud Firestore).

- `index.html`: gerado por `python3 build.py <app/index.html>` a partir do mesmo arquivo do app usado no Claude.
- `site.js`: tela de login e ligação com o Firebase.
- `config.js`: configuração pública do projeto Firebase.
- `fb.js`: Firebase JS SDK 13.5.1 empacotado (esbuild).
- `firestore.rules`: regras do banco (cada pessoa só lê e grava os próprios dados).
- `sw.js` e `manifest.webmanifest`: instalação como aplicativo (PWA).
