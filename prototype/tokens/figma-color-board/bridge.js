#!/usr/bin/env node
// Local bridge between the Figma plugin and this repo ("Aggiorna nel prototipo").
// Run while you work:   node prototype/tokens/figma-color-board/bridge.js
// - listens on 127.0.0.1 only
// - every request must carry the secret token written to .bridge-token (embedded in the plugin window by build.js)
// - writes only token-based values to css/components/*.css, css/variables.css and the plugin's config/overrides
// Git is the undo: check `git diff` after each update.

const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const B = require('./build.js');

let token = null;

// ---------------------------------------------------------------- validation
const PROPS = new Set(['background', 'color', 'border', 'border-top', 'border-right', 'border-bottom', 'border-left', 'border-radius', 'padding', 'gap', 'min-height', 'font-size', 'font-weight', 'text-decoration', 'text-transform', 'flex-direction', 'opacity']);
const LONGHANDS = {
  padding: ['padding-top', 'padding-right', 'padding-bottom', 'padding-left', 'padding-inline', 'padding-block'],
  border: ['border-color', 'border-style', 'border-width'],
  background: ['background-color'],
  gap: ['row-gap', 'column-gap']
};
const WORD = /^(var\(--[a-z0-9-]+\)|-?\d+(\.\d+)?(px|rem)?|none|transparent|solid|dashed|underline|line-through|uppercase|row|column)$/;
const validFile = (f) => /^css\/components\/[\w-]+\.css$/.test(f) && fs.existsSync(path.join(B.PROTO, f));
const validSelector = (s) => typeof s === 'string' && s.length < 200 && /^[\w\s.\-:\[\]="',>()]+$/.test(s) && !/[{}]/.test(s);
const validValue = (v) => typeof v === 'string' && v.trim().split(/\s+/).every((w) => WORD.test(w));

function checkCss(c) {
  if (!validFile(c.file)) return `file non consentito: ${c.file}`;
  if (!validSelector(c.selector)) return `selettore non valido: ${c.selector}`;
  if (!PROPS.has(c.prop)) return `proprietà non consentita: ${c.prop}`;
  if (!validValue(c.value)) return `valore non consentito: ${c.value}`;
  return null;
}
function checkToken(t) {
  if (!/^--(color|space|radius|font-size)-[\w-]+$/.test(t.token)) return `token non consentito: ${t.token}`;
  if (!/^(#[0-9a-f]{6}|\d+(\.\d+)?(rem|px))$/i.test(t.value)) return `valore non consentito: ${t.value}`;
  return null;
}

// ---------------------------------------------------------------- css patching
// Top-level rules only (rules inside @media keep their phone overrides untouched).
function topRules(css) {
  const rules = [];
  let depth = 0, start = 0, inAt = false, selStart = 0, i = 0;
  while (i < css.length) {
    if (css.startsWith('/*', i)) { const e = css.indexOf('*/', i + 2); i = e < 0 ? css.length : e + 2; if (depth === 0) selStart = i; continue; }
    const ch = css[i];
    if (depth === 0 && ch === '@') inAt = true;
    if (ch === '{') { if (depth === 0) start = i; depth++; }
    else if (ch === '}') {
      depth--;
      if (depth === 0) {
        if (!inAt) rules.push({ selStart, open: start, close: i, selector: css.slice(selStart, start).replace(/\/\*[\s\S]*?\*\//g, '').trim() });
        inAt = false; selStart = i + 1;
      }
    } else if (depth === 0 && ch === ';' && inAt) { inAt = false; selStart = i + 1; }
    i++;
  }
  return rules;
}
const norm = (s) => s.replace(/\s+/g, ' ').replace(/\s*([>,])\s*/g, '$1').replace(/"/g, "'").trim();
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

function patch(css, selector, prop, value) {
  const rule = topRules(css).find((r) => r.selector.split(',').some((s) => norm(s) === norm(selector)));
  if (!rule) {
    // new selector (e.g. a new variant): before the first @media so phone rules still win
    const firstAt = css.search(/^@media/m);
    const block = `${selector} { ${prop}: ${value}; }\n`;
    const at = firstAt >= 0 ? firstAt : css.length;
    const pre = css.slice(0, at);
    return { css: pre + (pre.endsWith('\n\n') || !pre ? '' : pre.endsWith('\n') ? '\n' : '\n\n') + block + (firstAt >= 0 ? '\n' : '') + css.slice(at), from: null, created: true };
  }
  let body = css.slice(rule.open + 1, rule.close);
  let from = null;
  for (const lh of LONGHANDS[prop] || []) body = body.replace(new RegExp(`(^|;|\\s)\\s*${esc(lh)}\\s*:[^;]*;?`, 'g'), (m, p1) => (p1 === ';' ? ';' : p1));
  const re = new RegExp(`((?:^|;|\\{|\\s)\\s*)${esc(prop)}(\\s*:\\s*)([^;]*)`);
  const m = body.match(re);
  if (m) { from = m[3].trim(); body = body.replace(re, `$1${prop}$2${value}`); }
  else {
    const multiline = body.includes('\n');
    const trimmed = body.replace(/\s*$/, '');
    body = multiline
      ? trimmed + (trimmed.endsWith(';') ? '' : ';') + `\n  ${prop}: ${value};\n`
      : trimmed + (trimmed.endsWith(';') || !trimmed.trim() ? '' : ';') + ` ${prop}: ${value}; `;
  }
  return { css: css.slice(0, rule.open + 1) + body + css.slice(rule.close), from, created: false };
}

// ---------------------------------------------------------------- operations
function plan(req, write) {
  const results = [];
  const files = {};
  const read = (f) => (files[f] = files[f] !== undefined ? files[f] : fs.readFileSync(path.join(B.PROTO, f), 'utf8'));
  for (const c of req.changes || []) {
    // nodes drawn before the build fix still carry Windows paths ("css\components\x.css")
    if (typeof c.file === 'string') c.file = c.file.replace(/\\/g, '/');
    const err = checkCss(c);
    if (err) { results.push(Object.assign({}, c, { ok: false, error: err })); continue; }
    const r = patch(read(c.file), c.selector, c.prop, c.value);
    files[c.file] = r.css;
    results.push(Object.assign({}, c, { ok: true, codeFrom: r.from, created: r.created }));
  }
  for (const t of req.tokens || []) {
    const err = checkToken(t);
    if (err) { results.push(Object.assign({}, t, { ok: false, error: err })); continue; }
    const f = 'css/variables.css';
    const css = read(f);
    const re = new RegExp(`(${esc(t.token)}\\s*:\\s*)([^;]+)`);
    const m = css.match(re);
    if (!m) { results.push(Object.assign({}, t, { ok: false, error: `${t.token} non esiste in variables.css` })); continue; }
    files[f] = css.replace(re, `$1${t.value}`);
    results.push(Object.assign({}, t, { ok: true, codeFrom: m[2].trim() }));
  }
  if (write) {
    const written = [];
    for (const [f, content] of Object.entries(files)) {
      const p = path.join(B.PROTO, f);
      if (fs.readFileSync(p, 'utf8') !== content) { fs.writeFileSync(p, content); written.push(f); }
    }
    // primitive renamed in Figma (value changed): keep its name for the new hex
    if ((req.primitives || []).length) {
      const cfg = JSON.parse(fs.readFileSync(B.CONFIG, 'utf8'));
      for (const p of req.primitives) {
        if (!/^#[0-9a-f]{6}$/i.test(p.to) || !/^[\w-]+\/[\w-]+$/.test(p.name)) continue;
        for (const [hex, n] of Object.entries(cfg.primitives)) if (n === p.name) delete cfg.primitives[hex];
        cfg.primitives[p.to.toLowerCase()] = p.name;
      }
      fs.writeFileSync(B.CONFIG, JSON.stringify(cfg, null, 2) + '\n');
      written.push(path.relative(B.PROTO, B.CONFIG));
    }
    if (req.overrides && Object.keys(req.overrides).length) {
      const cur = fs.existsSync(B.OVERRIDES) ? JSON.parse(fs.readFileSync(B.OVERRIDES, 'utf8')) : {};
      for (const [k, v] of Object.entries(req.overrides)) if (typeof k === 'string' && k.length < 300 && v && typeof v === 'object') cur[k] = Object.assign(cur[k] || {}, v);
      fs.writeFileSync(B.OVERRIDES, JSON.stringify(cur, null, 2) + '\n');
      written.push(path.relative(B.PROTO, B.OVERRIDES));
    }
    return { results, written };
  }
  return { results };
}

function git(cmd) { try { return require('child_process').execSync('git ' + cmd, { cwd: B.PROTO, stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim(); } catch { return ''; } }

module.exports = { patch, plan, topRules };
if (require.main !== module) return;

token = crypto.randomBytes(18).toString('hex');
fs.writeFileSync(B.TOKEN_FILE, token + '\n');
B.build(true); // embed the new token in ui.html

// ---------------------------------------------------------------- server
const send = (res, code, obj) => {
  res.writeHead(code, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'Content-Type, X-Bridge-Token', 'Access-Control-Allow-Methods': 'GET, POST, OPTIONS' });
  res.end(JSON.stringify(obj));
};
const server = http.createServer((req, res) => {
  if (req.method === 'OPTIONS') return send(res, 204, {});
  // the plugin window is a sandboxed iframe (Origin "null"); refuse real web pages
  const origin = req.headers.origin;
  if (origin && origin !== 'null') return send(res, 403, { error: 'origine non consentita' });
  if (req.headers['x-bridge-token'] !== token) return send(res, 401, { error: 'token non valido: riapri il plugin dopo aver avviato il ponte' });
  if (req.method === 'GET' && req.url === '/ping') return send(res, 200, { ok: true, branch: git('rev-parse --abbrev-ref HEAD'), dirty: git('status --porcelain -- .').split('\n').filter(Boolean).length });
  if (req.method !== 'POST' || !['/preview', '/apply'].includes(req.url)) return send(res, 404, { error: 'non trovato' });
  let body = '';
  req.on('data', (d) => { body += d; if (body.length > 1e6) req.destroy(); });
  req.on('end', () => {
    try {
      const data = JSON.parse(body || '{}');
      if (req.url === '/preview') return send(res, 200, plan(data, false));
      const out = plan(data, true);
      const fresh = B.build(true);
      for (const f of out.written) console.log(`[bridge] scritto ${f}`);
      for (const r of out.results.filter((x) => x.ok)) console.log(`[bridge]   ${r.selector || r.token} { ${r.prop || ''}${r.prop ? ': ' : ''}${r.codeFrom || '—'} → ${r.value} }`);
      send(res, 200, Object.assign(out, { data: fresh, diffStat: git('diff --stat -- ' + out.written.map((f) => JSON.stringify(f)).join(' ')) }));
    } catch (e) {
      send(res, 500, { error: e.message });
    }
  });
});
server.listen(B.BRIDGE_PORT, '127.0.0.1', () => {
  console.log(`[bridge] attivo su http://localhost:${B.BRIDGE_PORT} · repo ${B.PROTO}`);
  console.log('[bridge] Riapri il plugin in Figma (il token nuovo è nella finestra). Ctrl+C per fermare.');
});
