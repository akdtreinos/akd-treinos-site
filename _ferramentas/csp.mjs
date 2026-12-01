// Gera e confere a Content-Security-Policy de cada página (meta http-equiv, a única forma no
// GitHub Pages, que não deixa mandar cabeçalho). A pasta começa com "_" para o Jekyll não publicar.
//
//   node _ferramentas/csp.mjs            confere: sai com erro se alguma CSP não bate com a página
//   node _ferramentas/csp.mjs --escrever regrava a CSP de todas as páginas
//
// Rodar depois de QUALQUER mudança num <script> inline, inclusive em comentário: o hash cobre o
// texto exato, e um hash velho faz o navegador barrar o script em silêncio.
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..');

const PAGINAS = [
  'index.html',
  'academia/index.html',
  'baixar/index.html',
  'confirmado/index.html',
  'convite/index.html',
  'excluir-conta/index.html',
  'exclusao/index.html',
  'privacidade/index.html',
  'redefinir-senha/index.html',
  'termos/index.html',
];

// Só a página de exclusão fala com o Supabase; as outras não fazem nenhuma requisição por script.
const CONEXOES = {
  'excluir-conta/index.html': 'https://txhwadrowktywbzzhsyl.supabase.co',
};

const META = /<meta http-equiv="Content-Security-Policy" content="[^"]*">/;

function scriptsInline(html) {
  // O navegador troca CRLF por LF antes de calcular o hash; o checkout no Windows pode ter CRLF.
  // Comentários HTML saem antes: um "<script>" escrito dentro de comentário não é script.
  const texto = html.replace(/\r\n?/g, '\n').replace(/<!--[\s\S]*?-->/g, '');
  return [...texto.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
}

const hash = (s) => `'sha256-${createHash('sha256').update(s, 'utf8').digest('base64')}'`;

function politica(pagina, html) {
  const scripts = [];
  if (/<script\s[^>]*src=/.test(html)) scripts.push("'self'");
  scripts.push(...[...new Set(scriptsInline(html).map(hash))]);
  return [
    "default-src 'none'",
    `script-src ${scripts.join(' ')}`,
    // 'unsafe-inline' porque as páginas têm <style> e atributos style=""; CSS não executa código.
    "style-src 'unsafe-inline'",
    "img-src 'self' data:",
    `connect-src ${CONEXOES[pagina] ?? "'none'"}`,
    "form-action 'none'",
    "base-uri 'none'",
    "object-src 'none'",
  ].join('; ');
}

const escrever = process.argv.includes('--escrever');
let falhas = 0;

for (const pagina of PAGINAS) {
  const caminho = join(RAIZ, pagina);
  const html = readFileSync(caminho, 'utf8');
  const esperada = `<meta http-equiv="Content-Security-Policy" content="${politica(pagina, html)}">`;
  const atual = html.match(META)?.[0];

  if (/cdn\.jsdelivr\.net|unpkg\.com|cdnjs\./.test(html)) {
    console.error(`ERRO ${pagina}: referência a CDN`);
    falhas++;
  }
  if (escrever) {
    if (!atual) throw new Error(`${pagina}: sem <meta> de CSP para regravar`);
    writeFileSync(caminho, html.replace(META, esperada));
    console.log(`gravada ${pagina}`);
  } else if (atual !== esperada) {
    console.error(`ERRO ${pagina}: CSP desatualizada\n  atual:    ${atual}\n  esperada: ${esperada}`);
    falhas++;
  } else {
    console.log(`ok ${pagina}: ${esperada.match(/content="([^"]*)"/)[1]}`);
  }
}

process.exit(falhas ? 1 : 0);
