// Production build step: src-v2/index.template.html -> index.html
//
// The template carries the app as <script type="text/babel"> JSX blocks, which
// browsers used to compile at runtime with babel-standalone (~3 MB download and
// several seconds of main-thread work on every visit). This compiles each block
// ahead of time with esbuild and emits plain <script> tags in the SAME order and
// position, one per block, so execution order and per-block error isolation are
// unchanged. It also:
//   - drops babel-standalone and the always-loaded mammoth (now lazy-loaded),
//   - moves React/ReactDOM from render-blocking <head> to the end of <body>
//     (with <link rel=preload> so they still start downloading immediately).
import { readFileSync, writeFileSync } from 'fs';
import { createHash } from 'crypto';
import { transformSync } from 'esbuild';

const SRC = 'src-v2/index.template.html';
const OUT = 'index.html';
let html = readFileSync(SRC, 'utf8');

// 1. Pull the CDN script tags we manage out of <head>.
const tagRe = (name) => new RegExp(`\\s*<script src="https://cdnjs\\.cloudflare\\.com/ajax/libs/${name}[^"]*"[^>]*></script>`);
const take = (name) => { const m = html.match(tagRe(name)); if (!m) return null; html = html.replace(m[0], ''); return m[0].trim(); };
const react = take('react/'), reactDom = take('react-dom/');
take('babel-standalone/'); take('mammoth/');
if (!react || !reactDom) throw new Error('React script tags not found in template');

// 2. Compile every text/babel block in place.
let n = 0, inBytes = 0, outBytes = 0;
html = html.replace(/<script type="text\/babel"[^>]*>([\s\S]*?)<\/script>/g, (_, code) => {
  const name = (code.match(/\/\* ===== ([a-z0-9-]+\.jsx) ===== \*\//) || [])[1] || `block-${n}`;
  let out;
  try {
    out = transformSync(code, {
      loader: 'jsx', jsxFactory: 'React.createElement', jsxFragment: 'React.Fragment',
      minify: true, legalComments: 'none', charset: 'utf8', sourcefile: name,
    }).code;
  } catch (e) { throw new Error(`compile failed in ${name}: ${e.message}`); }
  out = out.replace(/<\/script/gi, '<\\/script');
  n++; inBytes += code.length; outBytes += out.length;
  return `<script data-src="${name}">${out}</script>`;
});
if (!n) throw new Error('no text/babel blocks found');

// 3. React at the end of <body>, before the first app block; preload in <head>.
const attr = (tag, a) => (tag.match(new RegExp(`${a}="([^"]*)"`)) || [])[1] || '';
const preload = (tag) => `<link rel="preload" as="script" href="${attr(tag, 'src')}" integrity="${attr(tag, 'integrity')}" crossorigin="anonymous">`;
html = html.replace('</head>', `  ${preload(react)}\n  ${preload(reactDom)}\n</head>`);
const first = html.indexOf('<script data-src=');
html = html.slice(0, first) + `${react}\n${reactDom}\n` + html.slice(first);

// 4. Build stamp (lets you confirm which build is live: view-source, search ci-build).
const stamp = createHash('sha256').update(html).digest('hex').slice(0, 10);
html = html.replace('<head>', `<head>\n  <meta name="ci-build" content="${stamp}">`);

writeFileSync(OUT, html);
console.log(`index.html: ${html.length.toLocaleString()} bytes | ${n} blocks precompiled | JSX ${Math.round(inBytes / 1024)} KB -> ${Math.round(outBytes / 1024)} KB | build ${stamp}`);
