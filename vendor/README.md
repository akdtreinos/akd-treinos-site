# vendor/

Código de terceiros servido pelo próprio site, sem CDN: a página `excluir-conta/` recebe e-mail e
senha, e um script vindo de outro servidor rodaria com acesso a eles.

## supabase-js-2.109.0.umd.js

- Pacote npm `@supabase/supabase-js` **2.109.0**, arquivo `dist/umd/supabase.js`, copiado sem
  nenhuma alteração do `node_modules` do aplicativo (academia-app) em 01/12/2026.
- Bundle UMD autocontido: expõe `window.supabase` (`window.supabase.createClient`), sem
  dependências externas.
- SHA-256 do arquivo: `9ccb70b99860bb81593bd808708f6e1ed86146ef138f1942a37eeb38519d5a81`
- Integridade usada no `<script integrity>` de `excluir-conta/index.html`:
  `sha384-QBRYTjAPttRJE6VS+3BZ2pbh2K1WYNBwquAji9CwlJx1Uwk9QxbOQ5GpBhBoj1xg`
- Licença MIT: `supabase-js-LICENSE`.

Para atualizar: copiar o `dist/umd/supabase.js` da nova versão com o número no nome do arquivo,
trocar o `src` e o `integrity` em `excluir-conta/index.html`, atualizar este README e apagar o
arquivo antigo.
