#!/usr/bin/env node
// Builds the Figma plugin window (ui.html) and the token files from the repo:
//   css/variables.css      -> colours, spacing, radius, type, shadow
//   styleguide-design.md   -> guidelines shown in the window
//   config.json            -> primitive names and role descriptions
// Run: node build.js            (once)
//      node build.js --watch    (rebuild on every save)
// The git hooks in .githooks/ run it after every commit, checkout and merge.

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const HERE = __dirname;
const PROTO = path.resolve(HERE, '..', '..');
const CSS_DIR = path.join(PROTO, 'css');
const VARS_CSS = path.join(CSS_DIR, 'variables.css');
const GUIDE = path.join(PROTO, 'styleguide-design.md');
const CONFIG = path.join(HERE, 'config.json');
const TEMPLATE = path.join(HERE, 'ui.template.html');
const OUT_UI = path.join(HERE, 'ui.html');
const OUT_TOKENS = path.join(HERE, '..', 'colors.tokens.json');
const OUT_FLAT = path.join(HERE, '..', 'colors-flat.tokens.json');
const OVERRIDES = path.join(HERE, 'overrides.json');      // Figma-side edits of curated components, written by bridge.js
const TOKEN_FILE = path.join(HERE, '.bridge-token');      // shared secret between bridge.js and the plugin window (gitignored)
const BRIDGE_PORT = 4848;
// repo-relative path with "/" on every OS: Windows gives "css\components\x.css", which bridge.js refuses
const relPath = (p) => path.relative(PROTO, p).split(path.sep).join('/');

const remPx = (v) => {
  v = v.trim();
  if (v.endsWith('rem')) return Math.round(parseFloat(v) * 16 * 100) / 100;
  if (v.endsWith('px')) return parseFloat(v);
  return parseFloat(v);
};
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const hexNorm = (h) => {
  h = h.toLowerCase();
  return h.length === 4 ? '#' + h.slice(1).split('').map((c) => c + c).join('') : h;
};

function git(cmd) {
  try { return execSync('git ' + cmd, { cwd: PROTO, stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim(); } catch { return ''; }
}

function contrast(a, b) {
  const L = (h) => {
    const c = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  };
  const x = L(a), y = L(b);
  return Math.round(((Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05)) * 10) / 10;
}

// ---------- tokens from variables.css ----------
function readTokens(config, warnings) {
  const css = fs.readFileSync(VARS_CSS, 'utf8');
  const decl = {};
  for (const m of css.matchAll(/--([\w-]+)\s*:\s*([^;]+);/g)) decl[m[1]] = m[2].trim();

  const primitives = {};
  const roles = [];
  for (const [name, value] of Object.entries(decl)) {
    if (!name.startsWith('color-')) continue;
    const role = name.slice(6);
    if (!/^#[0-9a-f]{3,8}$/i.test(value)) { warnings.push(`--${name}: valore "${value}" non è un hex, saltato`); continue; }
    const hex = hexNorm(value);
    let prim = config.primitives[hex];
    if (!prim) {
      prim = 'unnamed/' + hex.slice(1);
      warnings.push(`--${name} usa ${hex}, che non ha un nome primitivo in config.json (uso "${prim}")`);
    }
    primitives[prim] = hex;
    const desc = config.descriptions[role];
    if (!desc) warnings.push(`--${name} non ha una descrizione in config.json`);
    roles.push({ group: config.groups[role] || 'state', name: role, cssVar: '--' + name, hex, primitive: prim, description: desc || '' });
  }
  for (const [hex, n] of Object.entries(config.primitives)) if (!primitives[n]) warnings.push(`Primitivo ${n} (${hex}) in config.json non è più usato in variables.css`);

  // contrast notes for the documented pairs
  const byName = Object.fromEntries(roles.map((r) => [r.name, r]));
  for (const r of roles) {
    let on = null;
    if (r.name.endsWith('-text') && byName[r.name.replace(/-text$/, '-bg')]) on = byName[r.name.replace(/-text$/, '-bg')];
    else if (r.name.endsWith('-text') && byName[r.name.replace(/-text$/, '')]) on = byName[r.name.replace(/-text$/, '')];
    else if (r.name === 'text' || r.name === 'text-muted') on = byName.bg;
    else if (r.name === 'toast-link') on = byName.text;
    if (on) {
      r.contrast = { on: on.name, ratio: contrast(r.hex, on.hex) };
      if (r.contrast.ratio < 4.5) warnings.push(`Contrasto ${r.name} su ${on.name}: ${r.contrast.ratio}:1, sotto 4.5:1`);
    }
  }

  const spacing = Object.entries(decl).filter(([n]) => /^space-\d+$/.test(n)).map(([n, v]) => ({ name: n.replace('space-', ''), cssVar: '--' + n, px: remPx(v) }));
  const radius = Object.entries(decl).filter(([n]) => n.startsWith('radius-')).map(([n, v]) => ({ name: n.replace('radius-', ''), cssVar: '--' + n, px: remPx(v) }));
  const fontSizes = Object.entries(decl).filter(([n]) => n.startsWith('font-size-')).map(([n, v]) => ({ name: n.replace('font-size-', ''), cssVar: '--' + n, px: remPx(v) }));
  const sizes = ['tap-size', 'cta-height', 'container', 'logo-height', 'logo-height-sm'].filter((n) => decl[n]).map((n) => ({ name: n, cssVar: '--' + n, px: remPx(decl[n]) }));
  const shadow = [];
  for (const m of (decl.shadow || '').matchAll(/(-?[\d.]+)(?:px)?\s+(-?[\d.]+)(?:px)?\s+([\d.]+)(?:px)?\s+rgba?\(\s*([\d.]+)[ ,]+([\d.]+)[ ,]+([\d.]+)\s*[/,]\s*([\d.]+)\s*\)/g)) {
    shadow.push({ x: +m[1], y: +m[2], blur: +m[3], r: +m[4], g: +m[5], b: +m[6], a: +m[7] });
  }
  return {
    primitives: Object.entries(primitives).map(([name, hex]) => ({ name, hex })).sort((a, b) => a.name.localeCompare(b.name, 'en', { numeric: true })),
    roles, spacing, radius, fontSizes, sizes, shadow,
    lineHeight: parseFloat(decl['line-height'] || '1.5'),
    fontDisplay: decl['font-display'] || '', fontBody: decl['font-body'] || ''
  };
}

// ---------- colours written outside the tokens ----------
function scanHardcoded(warnings) {
  const out = [];
  const walk = (dir) => {
    for (const f of fs.readdirSync(dir)) {
      const p = path.join(dir, f);
      if (fs.statSync(p).isDirectory()) walk(p);
      else if (f.endsWith('.css') && p !== VARS_CSS) {
        fs.readFileSync(p, 'utf8').split('\n').forEach((line, i) => {
          const rel = relPath(p) + ':' + (i + 1);
          for (const m of line.matchAll(/#[0-9a-fA-F]{3,8}\b/g)) { out.push({ where: rel, value: m[0], kind: 'hex' }); warnings.push(`${rel}: colore ${m[0]} scritto fuori dai token`); }
          for (const m of line.matchAll(/rgba?\([^)]*\)/g)) out.push({ where: rel, value: m[0], kind: 'rgb' });
        });
      }
    }
  };
  walk(CSS_DIR);
  return out;
}

// ---------- site components: css/components/*.css -> component specs ----------
// Each file is one entry. BEM blocks inside it become Figma components:
//   .b            root            .b--mod        Variant          .b:hover / :disabled / [aria-current] ... State
//   .b__el        child element   .b__el--mod    element variant  .b--mod .b__el / .b:hover .b__el   overrides
// Values are translated to token references so the plugin can bind them to variables.
const STATES = [[/^:hover$/, 'Hover'], [/^:(focus|focus-visible)$/, 'Focus'], [/^:disabled$/, 'Disabled'], [/^\[aria-current/, 'Current'], [/^\[aria-invalid/, 'Error'], [/^\[aria-pressed/, 'Pressed'], [/^\[open\]$/, 'Open']];
const TEXT_TAGS = ['summary', 'label', 'h1', 'h2', 'h3', 'p', 'legend'];

function splitTop(v) { return v.trim().split(/\s+(?![^(]*\))/); }
function lenVal(v, prefix) {
  v = v.trim();
  if (v === '0') return { px: 0 };
  const m = v.match(/^var\(--([\w-]+)\)$/);
  if (m) {
    if (m[1].startsWith('space-')) return { space: m[1].slice(6) };
    if (m[1].startsWith('radius-')) return { radius: m[1].slice(7) };
    if (m[1].startsWith('font-size-')) return { fs: m[1].slice(10) };
    return { size: m[1] };
  }
  if (/^-?[\d.]+(rem|px)$/.test(v)) return { px: remPx(v) };
  return null;
}
function colorVal(v, roles) {
  v = v.trim();
  if (v === 'none' || v === 'transparent') return 'none';
  const m = v.match(/var\(--color-([\w-]+)\)/);
  return m && roles.has(m[1]) ? m[1] : null;
}
function borderVal(v, roles) {
  if (v.trim() === 'none' || v.trim() === '0') return 'none';
  const out = {};
  for (const p of splitTop(v)) {
    if (/^[\d.]+(px|rem)$/.test(p)) out.w = remPx(p);
    else if (p === 'dashed' || p === 'dotted') out.dash = true;
    else if (p === 'solid') out.dash = false;
    else { const c = colorVal(p, roles); if (c) out.role = c; if (p === 'currentColor') out.role = 'current'; }
  }
  return out;
}

function cssToStyle(decl, roles) {
  const s = {};
  for (const [prop, raw] of Object.entries(decl)) {
    const v = raw.replace(/!important/, '').trim();
    switch (prop) {
      case 'display':
        if (/flex/.test(v)) s.dir = s.dir || 'H';
        else if (/grid/.test(v)) s.dir = 'V';
        else if (v === 'none') s.hidden = true;
        break;
      case 'flex-direction': s.dir = /column/.test(v) ? 'V' : 'H'; break;
      case 'flex-wrap': s.wrap = v === 'wrap'; break;
      case 'flex': if (/^1\b/.test(v)) s.grow = true; break;
      case 'gap': { const p = splitTop(v); s.gap = lenVal(p[p.length - 1]); s.rowGap = lenVal(p[0]); break; }
      case 'row-gap': s.rowGap = lenVal(v); break;
      case 'column-gap': s.gap = lenVal(v); break;
      case 'padding': {
        const p = splitTop(v).map((x) => lenVal(x));
        s.pad = p.length === 1 ? [p[0], p[0], p[0], p[0]] : p.length === 2 ? [p[0], p[1], p[0], p[1]] : p.length === 3 ? [p[0], p[1], p[2], p[1]] : p;
        break;
      }
      case 'padding-inline': { const p = splitTop(v).map((x) => lenVal(x)); s.pad = s.pad || [null, null, null, null]; s.pad[1] = p[p.length - 1]; s.pad[3] = p[0]; break; }
      case 'padding-block': { const p = splitTop(v).map((x) => lenVal(x)); s.pad = s.pad || [null, null, null, null]; s.pad[0] = p[0]; s.pad[2] = p[p.length - 1]; break; }
      case 'padding-top': case 'padding-right': case 'padding-bottom': case 'padding-left': {
        s.pad = s.pad || [null, null, null, null]; s.pad[['top', 'right', 'bottom', 'left'].indexOf(prop.slice(8))] = lenVal(v); break;
      }
      case 'align-items': s.align = v; break;
      case 'justify-items': s.justifyItems = v; break;
      case 'justify-content': s.justify = v; break;
      case 'place-items': s.align = v; s.justifyItems = v; break;
      case 'text-align': s.textAlign = v; break;
      case 'background': case 'background-color': { const c = colorVal(v, roles); if (c) s.fill = c; break; }
      case 'color': { const c = colorVal(v, roles); if (c) s.color = c; break; }
      case 'border': s.stroke = borderVal(v, roles); break;
      case 'border-top': case 'border-bottom': case 'border-left': case 'border-right': s.stroke = borderVal(v, roles); if (s.stroke !== 'none') s.stroke.side = prop.slice(7); break;
      case 'border-color': { const c = colorVal(v, roles); s.strokeColor = c || (v === 'currentColor' ? 'current' : s.strokeColor); if (v === 'transparent') s.strokeColor = 'none'; break; }
      case 'border-style': s.strokeDash = /dash|dot/.test(v); break;
      case 'border-width': s.strokeW = remPx(splitTop(v)[0]); break;
      case 'border-radius': s.radius = lenVal(splitTop(v)[0]); break;
      case 'min-height': s.minH = lenVal(v); break;
      case 'min-width': s.minW = lenVal(v); break;
      case 'max-width': s.maxW = lenVal(v); break;
      case 'width': if (v === '100%') s.fillW = true; else s.w = lenVal(v); break;
      case 'height': s.h = lenVal(v); break;
      case 'font-size': s.fs = lenVal(v); break;
      case 'font-weight': s.fw = parseInt(v, 10) || (v === 'bold' ? 700 : 400); break;
      case 'font-family': if (/font-display/.test(v)) s.display = true; break;
      case 'font-style': s.italic = v === 'italic'; break;
      case 'text-transform': s.upper = v === 'uppercase'; break;
      case 'text-decoration': s.decoration = /line-through/.test(v) ? 'strike' : /underline/.test(v) ? 'underline' : 'none'; break;
      case 'box-shadow': if (/var\(--shadow\)/.test(v)) s.shadow = true; break;
      case 'opacity': s.opacity = parseFloat(v); break;
      case 'aspect-ratio': { const m = v.match(/([\d.]+)\s*\/\s*([\d.]+)/); if (m) s.ratio = +m[1] / +m[2]; break; }
    }
  }
  for (const k of Object.keys(s)) if (s[k] == null) delete s[k];
  if (s.pad && s.pad.every((x) => x == null)) delete s.pad;
  return s;
}

function parseCompound(c) {
  const m = c.match(/^([a-z][\w-]*)?((?:\.[\w-]+)*)((?:\[[^\]]+\]|::?[\w-]+(?:\([^)]*\))?)*)$/);
  if (!m) return null;
  const classes = (m[2].match(/\.[\w-]+/g) || []).map((x) => x.slice(1));
  const pseudos = m[3].match(/\[[^\]]+\]|::?[\w-]+(?:\([^)]*\))?/g) || [];
  let state = null;
  for (const p of pseudos) {
    const st = STATES.find(([re]) => re.test(p));
    if (!st) return null; // ::before, :nth-child, [hidden] … not representable
    state = st[1];
  }
  return { tag: m[1] || null, classes, state };
}
function bem(cls) {
  const [blockPart, el] = cls.split('__');
  if (el !== undefined) { const [e, em] = el.split('--'); return { block: blockPart, el: e, elMod: em || null }; }
  const [b, mod] = blockPart.split('--');
  return { block: b, mod: mod || null };
}

function parseComponentCss(file, roles) {
  const src = fs.readFileSync(file, 'utf8');
  const comment = (src.match(/\/\*([\s\S]*?)\*\//) || [, ''])[1].replace(/\s+/g, ' ').trim();
  const mediaQueries = [];
  for (const mm of src.matchAll(/@media\s*([^{]+)\{/g)) mediaQueries.push(mm[1].trim());

  let clean = src.replace(/\/\*[\s\S]*?\*\//g, '');
  // Extract media blocks and base rules
  const sections = [];
  let depth = 0, currentAt = null, buf = '';
  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i];
    if (depth === 0 && ch === '@') {
      if (buf.trim()) sections.push({ query: null, css: buf });
      buf = '@';
      let j = i + 1;
      while (j < clean.length && clean[j] !== '{' && clean[j] !== ';') j++;
      currentAt = clean.slice(i, j).trim();
      i = j - 1;
      continue;
    }
    if (ch === '{') {
      depth++;
      if (depth === 1 && currentAt) {
        buf = '';
        continue;
      }
    }
    if (ch === '}') {
      depth--;
      if (depth === 0 && currentAt) {
        if (/^@media\b/.test(currentAt)) {
          sections.push({ query: currentAt.replace(/^@media\s*/, '').trim(), css: buf });
        }
        currentAt = null;
        buf = '';
        continue;
      }
    }
    buf += ch;
  }
  if (buf.trim() && !currentAt) sections.push({ query: null, css: buf });

  const blocks = {};
  const B = (name) => (blocks[name] = blocks[name] || { name, rules: [], order: Object.keys(blocks).length });

  for (const sec of sections) {
    const isMobileQuery = sec.query && /max-width|max-height/.test(sec.query);
    const device = isMobileQuery ? 'Mobile' : 'Desktop';
    for (const m of sec.css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
      const decl = {};
      for (const d of m[2].split(';')) { const idx = d.indexOf(':'); if (idx > 0 && !d.trim().startsWith('--')) decl[d.slice(0, idx).trim()] = d.slice(idx + 1).trim(); }
      const style = cssToStyle(decl, roles);
      if (!Object.keys(style).length) continue;
      for (const sel of m[1].split(',').map((x) => x.trim())) {
        if (/[>+~*]/.test(sel)) continue;
        const parts = sel.split(/\s+/).map(parseCompound);
        if (parts.some((p) => !p) || parts.length > 2) continue;
        const target = parts[parts.length - 1];
        const ctx = parts.length === 2 ? parts[0] : null;
        if (ctx && (!ctx.classes.length || ctx.tag)) continue;
        const ctxBem = ctx ? bem(ctx.classes[ctx.classes.length - 1]) : null;
        if (ctxBem && ctxBem.el) continue;
        if (!target.classes.length) {
          if (!ctxBem || !TEXT_TAGS.includes(target.tag)) continue;
          B(ctxBem.block).rules.push({ el: target.tag, elMod: null, mod: ctxBem.mod, state: ctx.state || target.state, style, device });
          continue;
        }
        if (target.tag) continue;
        const tb = target.classes.map(bem);
        const base = tb[0].block;
        if (tb.some((x) => x.block !== base)) continue;
        const elPart = tb.find((x) => x.el);
        const modPart = tb.find((x) => x.mod);
        if (ctxBem && ctxBem.block !== base) continue;
        B(base).rules.push({
          el: elPart ? elPart.el : null, elMod: elPart ? elPart.elMod : null,
          mod: (modPart && modPart.mod) || (ctxBem && ctxBem.mod) || null,
          state: target.state || (ctx && ctx.state) || null, style, device
        });
      }
    }
  }

  const list = Object.values(blocks).filter((b) => b.rules.length);
  const names = new Set(list.map((b) => b.name));
  for (const b of list) {
    const item = [...names].find((n) => n !== b.name && (b.name === n + 's' || b.name === n + 'es' || b.name === n.replace(/y$/, 'ies')));
    const hasEls = b.rules.some((r) => r.el);
    if (item && !hasEls) b.listOf = item;
    const visual = b.rules.some((r) => ['fill', 'stroke', 'color', 'fs', 'fw', 'pad', 'minH', 'w', 'h', 'radius'].some((k) => k in r.style));
    b.skip = !b.listOf && !hasEls && !visual;
  }
  const id = path.basename(file, '.css');
  const hasMobileOverrides = mediaQueries.some((q) => /max-width|max-height/.test(q));
  return {
    id, file: relPath(file), comment,
    title: id.split('-').map((w) => w[0].toUpperCase() + w.slice(1)).join(' '),
    hash: require('crypto').createHash('sha1').update(src).digest('hex').slice(0, 10),
    variants: ['Desktop', 'Mobile'],
    mediaQueries,
    hasMobileOverrides,
    blocks: list.filter((b) => !b.skip).sort((a, b) => a.order - b.order).map(({ name, rules, listOf }) => ({ name, rules, listOf: listOf || null }))
  };
}
function readComponents(roles) {
  const dir = path.join(CSS_DIR, 'components');
  const jsDir = path.join(PROTO, 'js', 'components');
  const jsFiles = fs.existsSync(jsDir) ? fs.readdirSync(jsDir) : [];
  const specs = fs.readdirSync(dir).filter((f) => f.endsWith('.css')).sort().map((f) => {
    const spec = parseComponentCss(path.join(dir, f), roles);
    const camel = spec.id.replace(/-(\w)/g, (_, c) => c.toUpperCase());
    spec.js = jsFiles.includes(camel + '.js') ? 'js/components/' + camel + '.js' : null;
    return spec;
  });
  // a block belongs to the file that defines its base rule (`.btn {}` lives in button.css, not row.css)
  const owner = {};
  for (const s of specs) for (const b of s.blocks) if (b.rules.some((r) => !r.el && !r.mod && !r.state)) owner[b.name] = owner[b.name] || s.id;
  for (const s of specs) s.blocks = s.blocks.filter((b) => !owner[b.name] || owner[b.name] === s.id);
  return specs;
}

// ---------- assets/: every image becomes a Figma component ----------
const ASSETS_DIR = path.join(PROTO, 'assets');
const ASSET_EXT = { '.svg': 'svg', '.png': 'image', '.jpg': 'image', '.jpeg': 'image', '.webp': 'image' };
function readAssets() {
  const out = [];
  const walk = (dir) => {
    if (!fs.existsSync(dir)) return;
    for (const f of fs.readdirSync(dir).sort()) {
      const p = path.join(dir, f);
      if (fs.statSync(p).isDirectory()) { if (f !== 'favicon') walk(p); continue; }
      const kind = ASSET_EXT[path.extname(f).toLowerCase()];
      if (!kind) continue;
      const buf = fs.readFileSync(p);
      if (buf.length > 2e6) { console.warn(`[figma-plugin] ${f} supera 2 MB: non lo porto in Figma`); continue; }
      const rel = relPath(p);
      const base = path.basename(f, path.extname(f));
      out.push({
        kind: 'asset', assetType: kind, id: 'asset-' + rel.replace(/^assets\//, '').replace(/\.[^.]+$/, '').replace(/[^\w-]+/g, '-'),
        file: rel, js: null, comment: 'Asset da ' + rel,
        title: base.replace(/[_-]+/g, ' ').replace(/^\w/, (c) => c.toUpperCase()),
        group: path.basename(path.dirname(p)) === 'assets' ? 'Assets' : path.basename(path.dirname(p)).replace(/^\w/, (c) => c.toUpperCase()),
        hash: require('crypto').createHash('sha1').update(buf).digest('hex').slice(0, 10),
        content: kind === 'svg' ? buf.toString('utf8') : buf.toString('base64'), blocks: []
      });
    }
  };
  walk(ASSETS_DIR);
  return out;
}
// brand logo path as used by the site (data/content.js -> app.logo)
function readBrand() {
  try {
    const win = {};
    require('vm').runInNewContext(fs.readFileSync(path.join(PROTO, 'data', 'content.js'), 'utf8'), { window: win });
    const app = (win.APP_DATA && win.APP_DATA.content && win.APP_DATA.content.app) || {};
    return { logo: app.logo || null, logoAlt: app.logoAlt || app.title || '' };
  } catch (e) { return { logo: null }; }
}

// ---------- markdown -> html (subset used by the styleguide) ----------
function inline(s, colorVars) {
  return esc(s)
    .replace(/`([^`]+)`/g, (_, c) => {
      const hex = /^#[0-9a-f]{3,6}$/i.test(c) ? hexNorm(c) : colorVars[c];
      return hex ? `<code class="tok"><i style="background:${hex}"></i>${c}</code>` : `<code>${c}</code>`;
    })
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<span class="ref" title="$2">$1</span>');
}
function markdown(md, colorVars) {
  const lines = md.split(/\r?\n/); // CRLF on Windows checkouts: "## Title\r" would match no rule
  const html = [];
  const toc = [];
  let i = 0;
  const slug = (s) => s.toLowerCase().replace(/[^\w]+/g, '-').replace(/^-|-$/g, '');
  while (i < lines.length) {
    const l = lines[i];
    if (/^```/.test(l)) {
      const buf = []; i++;
      while (i < lines.length && !/^```/.test(lines[i])) buf.push(lines[i++]);
      i++; html.push(`<pre>${esc(buf.join('\n'))}</pre>`); continue;
    }
    const h = l.match(/^(#{1,4})\s+(.*)$/);
    if (h) {
      const lvl = h[1].length, id = slug(h[2]);
      if (lvl === 2 || lvl === 3) toc.push({ lvl, id, text: h[2] });
      html.push(`<h${lvl} id="${id}">${inline(h[2], colorVars)}</h${lvl}>`); i++; continue;
    }
    if (/^---+\s*$/.test(l)) { html.push('<hr>'); i++; continue; }
    if (/^\|/.test(l)) {
      const rows = [];
      while (i < lines.length && /^\|/.test(lines[i])) rows.push(lines[i++]);
      const cells = (r) => r.replace(/^\||\|\s*$/g, '').split('|').map((c) => c.trim());
      const body = rows.filter((r, k) => k !== 1 || !/^\|[\s:|-]+\|?\s*$/.test(r));
      html.push('<div class="tw"><table><thead><tr>' + cells(body[0]).map((c) => `<th>${inline(c, colorVars)}</th>`).join('') + '</tr></thead><tbody>' +
        body.slice(1).map((r) => '<tr>' + cells(r).map((c) => `<td>${inline(c, colorVars)}</td>`).join('') + '</tr>').join('') + '</tbody></table></div>');
      continue;
    }
    if (/^>\s?/.test(l)) {
      const buf = [];
      while (i < lines.length && /^>\s?/.test(lines[i])) buf.push(lines[i++].replace(/^>\s?/, ''));
      html.push(`<blockquote>${inline(buf.join(' '), colorVars)}</blockquote>`); continue;
    }
    if (/^\s*([-*]|\d+\.)\s+/.test(l)) {
      const ordered = /^\s*\d+\./.test(l);
      const items = [];
      while (i < lines.length && /^\s*([-*]|\d+\.)\s+/.test(lines[i])) {
        const indent = lines[i].match(/^\s*/)[0].length;
        items.push((indent ? '<li class="sub">' : '<li>') + inline(lines[i].replace(/^\s*([-*]|\d+\.)\s+/, ''), colorVars) + '</li>');
        i++;
      }
      html.push(`<${ordered ? 'ol' : 'ul'}>${items.join('')}</${ordered ? 'ol' : 'ul'}>`); continue;
    }
    if (!l.trim()) { i++; continue; }
    const buf = [];
    while (i < lines.length && lines[i].trim() && !/^(#|```|\||>|---|\s*([-*]|\d+\.)\s)/.test(lines[i])) buf.push(lines[i++]);
    if (!buf.length) buf.push(lines[i++]); // a line no rule takes (e.g. "#tag"): print it as text instead of looping forever
    html.push(`<p>${inline(buf.join(' '), colorVars)}</p>`);
  }
  return { html: html.join('\n'), toc };
}

// ---------- DTCG token files ----------
function dtcgColor(hex) {
  const comps = [1, 3, 5].map((k) => Math.round((parseInt(hex.slice(k, k + 2), 16) / 255) * 10000) / 10000);
  return { colorSpace: 'srgb', components: comps, alpha: 1, hex: hex.toUpperCase() };
}
function writeTokenFiles(t) {
  const full = { primitive: {}, color: {} };
  for (const p of t.primitives) {
    const [fam, n] = p.name.split('/');
    (full.primitive[fam] = full.primitive[fam] || {})[n] = { $type: 'color', $value: dtcgColor(p.hex) };
  }
  const flat = { color: {} };
  for (const r of t.roles) {
    (full.color[r.group] = full.color[r.group] || {})[r.name] = { $type: 'color', $value: `{primitive.${r.primitive.replace('/', '.')}}`, $description: r.description };
    (flat.color[r.group] = flat.color[r.group] || {})[r.name] = { $type: 'color', $value: dtcgColor(r.hex), $description: `${r.description}  [primitivo: ${r.primitive}]` };
  }
  fs.writeFileSync(OUT_TOKENS, JSON.stringify(full, null, 2) + '\n');
  fs.writeFileSync(OUT_FLAT, JSON.stringify(flat, null, 2) + '\n');
}

function build(quiet) {
  const config = JSON.parse(fs.readFileSync(CONFIG, 'utf8'));
  const warnings = [];
  const tokens = readTokens(config, warnings);
  const hardcoded = scanHardcoded(warnings);
  const colorVars = Object.fromEntries(tokens.roles.map((r) => [r.cssVar, r.hex]));
  const guide = markdown(fs.readFileSync(GUIDE, 'utf8'), colorVars);
  const dirty = git('status --porcelain -- .').split('\n').filter(Boolean).length;
  const meta = {
    branch: git('rev-parse --abbrev-ref HEAD') || '—',
    commit: git('rev-parse --short HEAD') || '—',
    subject: git('log -1 --pretty=%s'),
    commitDate: git('log -1 --pretty=%cI'),
    builtAt: new Date().toISOString(),
    uncommitted: dirty
  };
  const assets = readAssets();
  const components = readComponents(new Set(tokens.roles.map((r) => r.name))).concat(assets).sort((a, b) => a.id.localeCompare(b.id));
  const brand = readBrand();
  if (brand.logo && !assets.find((a) => a.file === brand.logo)) warnings.push(`Il logo indicato in data/content.js (${brand.logo}) non esiste in assets/`);
  const overrides = fs.existsSync(OVERRIDES) ? JSON.parse(fs.readFileSync(OVERRIDES, 'utf8')) : {};
  const token = fs.existsSync(TOKEN_FILE) ? fs.readFileSync(TOKEN_FILE, 'utf8').trim() : null;
  const bridge = { url: 'http://localhost:' + BRIDGE_PORT, token };
  const data = Object.assign({ meta, warnings, hardcoded, toc: guide.toc, components, overrides, bridge, brand }, tokens);

  const tpl = fs.readFileSync(TEMPLATE, 'utf8');
  const ui = tpl
    .replace('/*__DATA__*/null', () => JSON.stringify(data).replace(/</g, '\\u003c'))
    .replace('<!--__GUIDELINES__-->', () => guide.html);
  fs.writeFileSync(OUT_UI, ui);
  writeTokenFiles(tokens);

  // Sync widget manifest and components manifest with all components and both Desktop + Mobile variants
  const MANIFEST_PATH = path.join(HERE, 'manifest.json');
  const COMP_MANIFEST_PATH = path.join(HERE, 'components.manifest.json');
  if (fs.existsSync(MANIFEST_PATH)) {
    try {
      const mf = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
      mf.containsWidget = true;
      mf.widgetApi = '1.0.0';
      mf.editorType = ['figma', 'figjam'];
      mf.menu = [
        { name: 'Apri pannello Design System', command: 'open' },
        { separator: true },
        { name: 'Genera componenti (Desktop + Mobile)', command: 'generate-all' },
        { name: 'Genera solo variante Desktop', command: 'generate-desktop' },
        { name: 'Genera solo variante Mobile', command: 'generate-mobile' },
        { separator: true },
        { name: 'Aggiorna componenti mancanti', command: 'create-missing' },
        { name: 'Aggiorna componenti modificati', command: 'update-changed' }
      ];
      if (mf.widgetManifest) {
        mf.widgetManifest.updatedAt = meta.builtAt;
        mf.widgetManifest.componentsCount = components.filter((c) => c.kind !== 'asset').length;
      }
      fs.writeFileSync(MANIFEST_PATH, JSON.stringify(mf, null, 2) + '\n');
    } catch (e) {}
  }

  if (!quiet) console.log(`[figma-plugin] ui.html aggiornato · ${meta.branch}@${meta.commit} · ${tokens.roles.length} ruoli, ${tokens.primitives.length} primitivi, ${components.length} componenti (Desktop + Mobile) · ${warnings.length} avvisi`);
  return data;
}

module.exports = { build, PROTO, CSS_DIR, VARS_CSS, CONFIG, OVERRIDES, TOKEN_FILE, BRIDGE_PORT };
if (require.main !== module) return;

build();

if (process.argv.includes('--watch')) {
  let t = null;
  const again = () => { clearTimeout(t); t = setTimeout(() => { try { build(); } catch (e) { console.error(e.message); } }, 200); };
  [CSS_DIR, GUIDE, CONFIG, TEMPLATE, ASSETS_DIR, path.join(PROTO, 'data', 'content.js')].filter((p) => fs.existsSync(p)).forEach((p) => fs.watch(p, { recursive: fs.statSync(p).isDirectory() }, again));
  console.log('[figma-plugin] in ascolto delle modifiche… (Ctrl+C per uscire)');
}
