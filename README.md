# akd-treinos-site

Site estático do aKd Treinos (GitHub Pages): termos, privacidade, exclusão de conta e as páginas
de passagem para o app (`confirmado/`, `redefinir-senha/`, `convite/`, `academia/`).

## Segurança das páginas

- Nada de CDN: código de terceiros fica em `vendor/` (ver `vendor/README.md`).
- Cada página tem uma Content-Security-Policy em `<meta http-equiv>`, com o hash de cada
  `<script>` inline. Depois de mudar qualquer script inline (até um comentário dentro dele), rodar
  `node _ferramentas/csp.mjs --escrever`; sem isso o navegador barra o script. `node
  _ferramentas/csp.mjs` só confere.
- O GitHub Pages não deixa mandar cabeçalhos, então `frame-ancestors` e `X-Frame-Options` não
  existem aqui: cada página tem um script que a esconde quando aberta dentro de um frame.
