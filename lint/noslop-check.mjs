// noslopUI page lint: generated from website/src/lib/noslop-check by scripts/build-lint.mjs. Do not edit.
// Use: import { checkHtml } from "./noslop-check.mjs"; checkHtml(html, { css, surface }).

// src/lib/noslop-check/html.ts
var VOID = /* @__PURE__ */ new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"]);
var RAW = /* @__PURE__ */ new Set(["script", "style", "noscript", "template", "svg"]);
function parseAttrs(s) {
  const out = {};
  const re = /([^\s=/"'>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g;
  let m;
  while (m = re.exec(s)) out[m[1].toLowerCase()] = m[2] ?? m[3] ?? m[4] ?? "";
  return out;
}
function decode(t) {
  return t.replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&mdash;/g, "\u2014").replace(/&ndash;/g, "\u2013").replace(/&rsquo;|&#8217;/g, "\u2019").replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n))).replace(/&[a-z]+;/g, " ");
}
function parseHtml(html) {
  const root = { tag: "#root", attrs: {}, cls: [], children: [], parent: null, text: "", index: 0 };
  const all = [];
  const styles = [];
  const scripts = [];
  let title = "";
  const texts = /* @__PURE__ */ new Map();
  let cur = root;
  const re = /<!--[\s\S]*?-->|<(\/?)([a-zA-Z][a-zA-Z0-9-]*)((?:[^>"']|"[^"]*"|'[^']*')*)>|([^<]+)/g;
  let m;
  const push = (el, t) => {
    for (let e = el; e; e = e.parent) {
      const arr = texts.get(e) ?? [];
      arr.push(t);
      texts.set(e, arr);
    }
  };
  while (m = re.exec(html)) {
    if (m[0].startsWith("<!--")) continue;
    if (m[4] !== void 0) {
      const t = decode(m[4]);
      if (t.trim()) push(cur, t);
      continue;
    }
    const closing = m[1] === "/";
    const tag = m[2].toLowerCase();
    if (closing) {
      for (let e = cur; e && e !== root; e = e.parent) {
        if (e.tag === tag) {
          cur = e.parent ?? root;
          break;
        }
      }
      continue;
    }
    const attrs = parseAttrs(m[3] ?? "");
    const el = {
      tag,
      attrs,
      cls: (attrs.class ?? attrs.classname ?? "").split(/\s+/).filter(Boolean),
      children: [],
      parent: cur,
      text: "",
      index: cur.children.length
    };
    cur.children.push(el);
    all.push(el);
    if (attrs.style) styles.push(`[inline]{${attrs.style}}`);
    if (RAW.has(tag) && !(m[3] ?? "").trim().endsWith("/")) {
      const end = html.toLowerCase().indexOf(`</${tag}`, re.lastIndex);
      const body = end < 0 ? html.slice(re.lastIndex) : html.slice(re.lastIndex, end);
      if (tag === "style") styles.push(body);
      if (tag === "script") scripts.push(body);
      re.lastIndex = end < 0 ? html.length : html.indexOf(">", end) + 1;
      continue;
    }
    if (tag === "title") {
      const end = html.toLowerCase().indexOf("</title", re.lastIndex);
      title = decode(html.slice(re.lastIndex, end < 0 ? void 0 : end)).trim();
    }
    if (!VOID.has(tag) && !(m[3] ?? "").trim().endsWith("/")) cur = el;
  }
  for (const [el, arr] of texts) el.text = arr.join(" ").replace(/\s+/g, " ").trim();
  return { root, all, styles: styles.join("\n"), scripts: scripts.join("\n"), title };
}
var HEADING = /^h[1-6]$/;
function prevSibling(el) {
  return el.parent && el.index > 0 ? el.parent.children[el.index - 1] : null;
}
function ancestors(el) {
  const out = [];
  for (let e = el.parent; e && e.tag !== "#root"; e = e.parent) out.push(e);
  return out;
}
function descendants(el) {
  const out = [];
  const walk = (e) => e.children.forEach((c) => (out.push(c), walk(c)));
  walk(el);
  return out;
}

// src/lib/noslop-check/color.ts
var TW = {
  // The Tailwind grounds and accents the experiment's pages leaned on.
  "stone-50": "#fafaf9",
  "stone-100": "#f5f5f4",
  "amber-50": "#fffbeb",
  "orange-50": "#fff7ed",
  "yellow-50": "#fefce8",
  "neutral-50": "#fafafa",
  "zinc-50": "#fafafa",
  "white": "#ffffff",
  "stone-900": "#1c1917",
  "stone-950": "#0c0a09",
  "amber-950": "#451a03",
  "orange-950": "#431407",
  "orange-600": "#ea580c",
  "orange-700": "#c2410c",
  "amber-700": "#b45309",
  "red-700": "#b91c1c"
};
function parseColor(raw) {
  const v = raw.trim().toLowerCase();
  let m = v.match(/^#([0-9a-f]{3,8})$/);
  if (m) {
    let h = m[1];
    if (h.length === 3 || h.length === 4) h = h.slice(0, 3).split("").map((c) => c + c).join("");
    return "#" + h.slice(0, 6);
  }
  m = v.match(/^rgba?\(\s*(\d+)[,\s]+(\d+)[,\s]+(\d+)/);
  if (m) return "#" + [m[1], m[2], m[3]].map((n) => Number(n).toString(16).padStart(2, "0")).join("");
  if (TW[v]) return TW[v];
  return null;
}
function hsl(hex) {
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16 & 255) / 255, g = (n >> 8 & 255) / 255, b = (n & 255) / 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  const l = (max + min) / 2;
  if (max === min) return { h: 0, s: 0, l };
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return { h: h * 60, s, l };
}
function isCream(hex) {
  const { h, s, l } = hsl(hex);
  return l >= 0.88 && l < 0.985 && h >= 20 && h <= 60 && s >= 0.2;
}
function isEspresso(hex) {
  const { h, s, l } = hsl(hex);
  return l < 0.2 && l > 0.02 && h >= 10 && h <= 45 && s >= 0.18;
}
function isTerracotta(hex) {
  const { h, s, l } = hsl(hex);
  return h >= 5 && h <= 32 && s >= 0.35 && l >= 0.32 && l <= 0.62;
}
function luminance(hex) {
  const n = parseInt(hex.slice(1), 16);
  const c = [n >> 16 & 255, n >> 8 & 255, n & 255].map((v) => {
    const x = v / 255;
    return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}
function contrast(a, b) {
  const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
}
function colorsIn(s) {
  const out = [];
  for (const m of s.matchAll(/#[0-9a-fA-F]{3,8}\b|rgba?\([^)]*\)/g)) {
    const c = parseColor(m[0]);
    if (c) out.push(c);
  }
  return out;
}

// src/lib/noslop-check/fonts.ts
var SERIF_FACES = /playfair|fraunces|instrument serif|dm serif|cormorant|lora\b|baskerville|garamond|crimson|merriweather|newsreader|source serif|spectral|young serif|gloock|bodoni|caslon|pt serif|noto serif|literata|roboto serif|petrona|besley|gilda|marcellus|prata|cardo|abril|della respira|zilla slab|rozha|yeseva|italiana|tiempos|sectra|editorial new|canela|recoleta|gambetta|sentient|erode|zodiak|boska|libre bodoni|georgia|times|ibm plex serif|bricolage serif|eb garamond|alegreya(?! sans)|vollkorn|domine|bitter|arvo|rufina|unna|old standard|castoro|brygada|piazzolla|hedvig letters serif|ovo|lustria|cormorant garamond|montaga|marcellus|cinzel|forum|rosarivo|trirong|gelasio|charis|sorts mill|fanwood|linden hill|sedan|mateb|junicode|baskervville|bellefair|cormorant infant|noticia|neuton|frank ruhl|david libre|suranna/;

// src/lib/noslop-check/index.ts
var D = "design";
var C = "copy";
var TELLS = {
  "NS-COLOR-1": { level: "signal", budget: D, tell: "Cream or warm off-white ground", fix: "Fine as a choice; over budget, another ground from the system." },
  "NS-COLOR-3": { level: "signal", budget: D, tell: "Espresso or dark-brown ground", fix: "Fine as a choice; over budget, a different dark or light." },
  "NS-COLOR-4": { level: "signal", budget: D, tell: "Gradient-filled text", fix: "Solid colour; emphasis from size or weight." },
  "NS-COLOR-6": { level: "signal", budget: D, tell: "A framework's default palette (indigo/violet/purple) used heavily", fix: "Colours from the system's tokens." },
  "NS-COLOR-8": { level: "signal", budget: D, tell: "Terracotta, copper or rust accent", fix: "Fine as a choice; over budget, another hue from the system." },
  "NS-COLOR-7": { level: "hard", tell: "Text below WCAG AA contrast", fix: "Fix the pair; check hover fills too." },
  "NS-TYPE-10": { level: "signal", budget: D, tell: "Serif display face", fix: "Fine as a choice; it spends one of the two." },
  "NS-TYPE-1": { level: "signal", budget: D, tell: "Italic word in a headline", fix: "One style per headline; emphasis from the words." },
  "NS-TYPE-2": { level: "signal", budget: D, tell: "Different-colour word in a headline", fix: "One colour per headline." },
  "NS-TYPE-3": { level: "signal", budget: D, tell: "Eyebrow labels above headings", fix: "Keep the ones that carry a fact the heading cannot; drop the decorative ones." },
  "NS-TYPE-4": { level: "signal", budget: D, tell: "Small uppercase tracked labels throughout", fix: "Sentence case, or a weight change." },
  "NS-TYPE-5": { level: "signal", budget: D, tell: "Monospace as costume", fix: "Mono for code, or when the system is mono-led." },
  "NS-TYPE-6": { level: "warning", tell: "Thin type scale for a marketing page", fix: "At 1440: hero 72\u201396px, section heads 44\u201360px, body 17\u201319px." },
  "NS-TYPE-7": { level: "signal", budget: C, tell: "Headline made of clipped sentences", fix: "One sentence with a subject and a verb." },
  "NS-LAYOUT-1": { level: "warning", tell: "Thin page: too few sections", fix: "Six to nine sections from the visitor goal, each with one big thing." },
  "NS-LAYOUT-2": { level: "signal", budget: D, tell: "The same card grid repeated down the page", fix: "A different layout pattern per section." },
  "NS-LAYOUT-3": { level: "signal", budget: D, tell: "A strip of big numbers", fix: "Only with real numbers; otherwise show the product." },
  "NS-LAYOUT-4": { level: "signal", budget: D, tell: 'Three tiers with a "Most popular" middle', fix: "Price the way this business really charges." },
  "NS-LAYOUT-6": { level: "signal", budget: D, tell: "A four-column link footer", fix: "A footer the size of the site." },
  "NS-LAYOUT-7": { level: "signal", budget: D, tell: "01 / 02 / 03 numbering as decoration", fix: "Numbers for a real sequence." },
  "NS-LAYOUT-10": { level: "polish", tell: "The hero doesn't own the first screen", fix: "The hero fills the first screen at 1440\xD7900; the next section starts close enough to be seen." },
  "NS-LAYOUT-11": { level: "hard", tell: "Horizontal scroll or overflow on a phone", fix: "Fix the layout at 390 wide." },
  "NS-COPY-1": { level: "hard", tell: 'Proof that may be invented (numbers, ratings, quotes, "trusted by")', fix: "Keep only what the user gave; otherwise a marked placeholder or nothing." },
  "NS-COPY-2": { level: "signal", budget: C, tell: `The model's own headline shapes ("Know which\u2026 actually", "Meet X", "reimagined")`, fix: "The business's own words; test it against a competitor's name." },
  "NS-COPY-3": { level: "signal", budget: C, tell: 'Negative parallelism ("not just X", "No X. No Y.")', fix: "Say what it is." },
  "NS-COPY-5": { level: "signal", budget: C, tell: "A run of fragments", fix: "Full sentences." },
  "NS-COPY-6": { level: "signal", budget: C, tell: 'A false range ("from X to Y")', fix: "Name the actual thing it does." },
  "NS-COPY-7": { level: "signal", budget: C, tell: "Buzzwords", fix: "The concrete verb and noun." },
  "NS-COPY-8": { level: "signal", budget: C, tell: "Pain-question opener or cheering close", fix: "Lead with the promise; close with the action." },
  "NS-COPY-9": { level: "polish", tell: "Em dashes in interface copy", fix: "A full stop, comma or colon." },
  "NS-COPY-10": { level: "polish", tell: 'Vague button text ("Learn more", "Get started")', fix: "Name what the click does." },
  "NS-MEDIA-1": { level: "hard", tell: "A random or stock placeholder photo", fix: "A labelled frame naming the shot, unless the user asked for placeholder photos." },
  "NS-MEDIA-2": { level: "hard", tell: "noslopUI demo media left in", fix: "Replace, generate or mark each one, unless the user chose to keep it." },
  "NS-MEDIA-3": { level: "signal", budget: D, tell: "Decorative blobs, orbs or glows", fix: "One Motion Lab effect where it earns its place." },
  "NS-MEDIA-5": { level: "hard", tell: "Images that fail to load", fix: "Fix the path, or a labelled frame naming the shot." },
  "NS-CHROME-1": { level: "signal", budget: D, tell: "Pill badge or decorative dot above the headline", fix: "A real announcement gets its own bar." },
  "NS-CHROME-3": { level: "signal", budget: D, tell: "Pill buttons", fix: "Fine when the system's radius says so." },
  "NS-CHROME-4": { level: "signal", budget: D, tell: "Glass panels as decoration", fix: "Solid surfaces." },
  "NS-CHROME-5": { level: "signal", budget: D, tell: "Bounce or spring easing", fix: "The system's durations and easing." },
  "NS-CHROME-6": { level: "hard", tell: "No focus style or no reduced-motion handling", fix: "Add :focus-visible styles and a prefers-reduced-motion rule." },
  "NS-CHROME-7": { level: "polish", tell: "Browser surfaces left default (selection colour)", fix: "Theme ::selection and the focus ring from the system." },
  "NS-STYLE-1": { level: "warning", tell: "Three or more design signals on one page (budget: two)", fix: "Bring it to two or fewer: keep the ones that serve the brand, drop the rest." },
  "NS-STYLE-2": { level: "warning", tell: "Three or more copy signals on one page (budget: two)", fix: "Rewrite until two or fewer remain." },
  "NS-SEO-1": { level: "polish", tell: "Not exactly one h1, or a title outside 30\u201360 characters", fix: "One h1; a title that says what and for whom." }
};
var SIGNAL_BUDGET = 2;
function applyBudget(findings) {
  const base = findings.filter((f) => !f.id.startsWith("NS-STYLE-"));
  const out = [...base];
  for (const [kind, id] of [["design", "NS-STYLE-1"], ["copy", "NS-STYLE-2"]]) {
    const sig = base.filter((f) => TELLS[f.id]?.budget === kind);
    if (sig.length <= SIGNAL_BUDGET) continue;
    const t = TELLS[id];
    const verdict = sig.length === SIGNAL_BUDGET + 1 ? "leaning into the house style" : "the AI house style";
    out.push({ id, level: t.level, tell: t.tell, fix: t.fix, evidence: `${sig.length} signals, ${verdict}: ${sig.map((f) => `${f.id} ${f.tell.toLowerCase()}`).join("; ")}` });
  }
  const order = { hard: 0, warning: 1, signal: 2, polish: 3 };
  return out.sort((a, b) => order[a.level] - order[b.level]);
}
function summarize(findings) {
  return {
    hard: findings.filter((f) => f.level === "hard").length,
    warning: findings.filter((f) => f.level === "warning").length,
    signals: findings.filter((f) => f.level === "signal").length,
    designSignals: findings.filter((f) => TELLS[f.id]?.budget === "design").length,
    copySignals: findings.filter((f) => TELLS[f.id]?.budget === "copy").length,
    polish: findings.filter((f) => f.level === "polish").length
  };
}
function stripNarrowMedia(css) {
  let out = "";
  let i = 0;
  const re = /@media[^{]*max-width[^{]*\{/g;
  let m;
  while (m = re.exec(css)) {
    out += css.slice(i, m.index);
    let depth = 1;
    let j = m.index + m[0].length;
    while (j < css.length && depth > 0) {
      if (css[j] === "{") depth++;
      else if (css[j] === "}") depth--;
      j++;
    }
    i = j;
    re.lastIndex = j;
  }
  return out + css.slice(i);
}
function parseCss(css) {
  const rules = [];
  const clean = stripNarrowMedia(css.replace(/\/\*[\s\S]*?\*\//g, ""));
  for (const m of clean.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const decl = {};
    for (const d of m[2].split(";")) {
      const i = d.indexOf(":");
      if (i > 0) decl[d.slice(0, i).trim().toLowerCase()] = d.slice(i + 1).trim();
    }
    rules.push({ sel: m[1].trim(), decl });
  }
  return rules;
}
function px(v, vars) {
  if (!v) return null;
  let s = v.replace(/!important/, "").trim();
  for (let i = 0; i < 4 && /var\(/.test(s); i++) s = s.replace(/var\(\s*(--[\w-]+)[^)]*\)/g, (_, n2) => vars[n2] ?? "0");
  const c = s.match(/clamp\(([^,]+),([^,]+),([^)]+)\)/);
  if (c) s = c[3];
  const m = s.match(/(-?[\d.]+)\s*(px|rem|em)?/);
  if (!m) return null;
  const n = parseFloat(m[1]);
  return m[2] === "rem" || m[2] === "em" ? n * 16 : n;
}
var TW_SIZE = {
  xs: 12,
  sm: 14,
  base: 16,
  lg: 18,
  xl: 20,
  "2xl": 24,
  "3xl": 30,
  "4xl": 36,
  "5xl": 48,
  "6xl": 60,
  "7xl": 72,
  "8xl": 96,
  "9xl": 128
};
function twSize(cls) {
  let best = null;
  for (const c of cls) {
    const base = c.split(":").pop();
    let n = null;
    const m = base.match(/^text-(xs|sm|base|lg|xl|[2-9]xl)$/);
    if (m) n = TW_SIZE[m[1]];
    const a = base.match(/^text-\[(.+)\]$/);
    if (a && /\d/.test(a[1]) && !a[1].startsWith("#")) n = px(a[1].replace(/_/g, " "), {});
    if (n !== null && (best === null || n > best)) best = n;
  }
  return best;
}
var words = (t) => t.split(/\s+/).filter(Boolean);
function visible(el) {
  return !["head", "script", "style", "noscript", "template", "title", "meta", "link", "svg"].includes(el.tag) && !ancestors(el).some((a) => a.tag === "head" || a.tag === "svg");
}
var BUZZ = /\b(seamless(?:ly)?|effortless(?:ly)?|elevate[sd]?|unlock(?:s|ed)?|empower(?:s|ed|ing)?|supercharge[sd]?|revolutioni[sz]e[sd]?|streamline[sd]?|leverag(?:e|es|ing)|robust|cutting[- ]edge|next[- ]level|all[- ]in[- ]one|game[- ]chang(?:er|ing)|at your fingertips|hand[- ]?crafted|curated|journey|peace of mind|look no further|delve|tapestry|unleash(?:es|ed)?|transform(?:s|ative)?)\b/gi;
function checkHtml(html, opts = {}) {
  const surface = opts.surface ?? "marketing";
  const doc = parseHtml(html);
  const css = doc.styles + "\n" + (opts.css ?? "");
  const rules = parseCss(css);
  const vars = {};
  const rootVars = {};
  for (const r of rules) {
    if (/dark/i.test(r.sel)) continue;
    for (const [k, v] of Object.entries(r.decl))
      if (k.startsWith("--")) {
        vars[k] = v;
        if (/^(:root|html|body)$/.test(r.sel.trim())) rootVars[k] = v;
      }
  }
  const resolve = (v) => {
    let s = v;
    for (let i = 0; i < 4 && /var\(/.test(s); i++) s = s.replace(/var\(\s*(--[\w-]+)[^)]*\)/g, (_, n) => vars[n] ?? "");
    return s;
  };
  const twColors = {};
  const twFonts = {};
  const twAt = doc.scripts.search(/tailwind/i);
  const twSrc = twAt < 0 ? "" : doc.scripts.slice(twAt, twAt + 2e4);
  for (const m of twSrc.matchAll(/['"]?([\w-]+)['"]?\s*:\s*['"](#[0-9a-fA-F]{3,8})['"]/g)) twColors[m[1]] = m[2];
  for (const m of twSrc.matchAll(/['"]?([\w-]+)['"]?\s*:\s*\[\s*['"]([^'"]+)['"]/g)) twFonts[m[1]] = m[2];
  const findings = [];
  const seen = /* @__PURE__ */ new Set();
  const add = (id, evidence) => {
    if (seen.has(id)) return;
    seen.add(id);
    const t = TELLS[id];
    findings.push({ id, level: t.level, tell: t.tell, fix: t.fix, evidence });
  };
  const compileCompound = (c) => {
    if (/::|:(hover|focus|focus-visible|focus-within|active|visited|disabled|checked|target|before|after|first-line|first-letter|placeholder|marker|selection|backdrop)\b/i.test(c)) return { never: true, any: false, classes: [], attrs: [] };
    const bare = c.replace(/::?[\w-]+(\([^)]*\))?/g, "");
    if (!bare) return { never: true, any: false, classes: [], attrs: [] };
    if (bare === "*") return { never: false, any: true, classes: [], attrs: [] };
    const tag = bare.match(/^[a-z][\w-]*/i)?.[0]?.toLowerCase();
    const classes = [...bare.matchAll(/\.([\w-]+)/g)].map((m) => m[1]);
    const id = bare.match(/#([\w-]+)/)?.[1];
    const attrs = [...bare.matchAll(/\[([\w-]+)(?:[~|^$*]?=\s*["']?([^"'\]]*)["']?)?\]/g)].map((m) => ({ name: m[1].toLowerCase(), value: m[2] }));
    const never = !(tag || /[.#[]/.test(bare));
    return { never, any: false, tag, classes, id, attrs };
  };
  const testCompound = (k, el) => {
    if (k.never) return false;
    if (k.any) return true;
    if (k.tag && k.tag !== el.tag) return false;
    for (const c of k.classes) if (!el.cls.includes(c)) return false;
    if (k.id !== void 0 && el.attrs.id !== k.id) return false;
    for (const a of k.attrs) {
      if (!(a.name in el.attrs)) return false;
      if (a.value !== void 0 && el.attrs[a.name] !== a.value) return false;
    }
    return true;
  };
  const matchParts = (parts, el) => {
    if (!parts.length || !testCompound(parts[parts.length - 1], el)) return false;
    const anc = ancestors(el);
    let from = 0;
    for (let k = parts.length - 2; k >= 0; k--) {
      let at = -1;
      for (let j = from; j < anc.length; j++) {
        if (testCompound(parts[k], anc[j])) {
          at = j;
          break;
        }
      }
      if (at < 0) return false;
      from = at + 1;
    }
    return true;
  };
  const compiled = rules.map((rule) => ({
    rule,
    sels: rule.sel.split(",").map((s) => s.trim().split(/\s*[>+~]\s*|\s+/).filter(Boolean).map(compileCompound))
  }));
  const byId = /* @__PURE__ */ new Map();
  const byClass = /* @__PURE__ */ new Map();
  const byTag = /* @__PURE__ */ new Map();
  const loose = [];
  const file = (m, key, i) => {
    const list = m.get(key);
    if (!list) m.set(key, [i]);
    else if (list[list.length - 1] !== i) list.push(i);
  };
  compiled.forEach((r, i) => {
    for (const parts of r.sels) {
      const last = parts[parts.length - 1];
      if (!last || last.never) continue;
      if (last.any) {
        if (loose[loose.length - 1] !== i) loose.push(i);
      } else if (last.id !== void 0) file(byId, last.id, i);
      else if (last.classes.length) file(byClass, last.classes[0], i);
      else if (last.tag) file(byTag, last.tag, i);
      else if (loose[loose.length - 1] !== i) loose.push(i);
    }
  });
  const rulesCache = /* @__PURE__ */ new Map();
  const rulesFor = (el) => {
    const hit = rulesCache.get(el);
    if (hit) return hit;
    const want = new Set(loose);
    const add2 = (list) => {
      if (list) for (const i of list) want.add(i);
    };
    if (el.attrs.id !== void 0) add2(byId.get(el.attrs.id));
    for (const c of el.cls) add2(byClass.get(c));
    add2(byTag.get(el.tag));
    const out = [...want].sort((a, b) => a - b).filter((i) => compiled[i].sels.some((parts) => matchParts(parts, el))).map((i) => compiled[i].rule);
    rulesCache.set(el, out);
    return out;
  };
  const declOf = (el, prop) => {
    const inline = el.attrs.style?.match(new RegExp(`(?:^|;)\\s*${prop}\\s*:\\s*([^;]+)`, "i"));
    if (inline) return resolve(inline[1]);
    let v;
    for (const r of rulesFor(el)) if (r.decl[prop]) v = r.decl[prop];
    return v ? resolve(v) : void 0;
  };
  const bgOf = (el) => {
    for (const c of el.cls) {
      const b = c.split(":").length === 1 ? c : null;
      if (!b) continue;
      const m = b.match(/^bg-\[(#[0-9a-fA-F]{3,8})\]$/) ?? b.match(/^bg-([\w-]+)$/);
      if (m) {
        const v = m[1].startsWith("#") ? m[1] : twColors[m[1]] ?? m[1];
        const col = parseColor(v);
        if (col) return col;
      }
    }
    const d = declOf(el, "background-color") ?? declOf(el, "background");
    return d ? colorsIn(d)[0] ?? parseColor(d) : null;
  };
  const body = doc.all.find((e) => e.tag === "body");
  const htmlEl = doc.all.find((e) => e.tag === "html");
  const vis = doc.all.filter(visible);
  const headings = vis.filter((e) => HEADING.test(e.tag));
  const h1s = headings.filter((e) => e.tag === "h1");
  const h1 = h1s[0];
  let ground = body && bgOf(body) || htmlEl && bgOf(htmlEl) || null;
  if (!ground) {
    for (const k of ["--bg", "--background", "--color-bg", "--paper", "--canvas", "--page", "--ground", "--base", "--surface", "--cream", "--color-background"]) {
      const c = rootVars[k] && colorsIn(resolve(rootVars[k]))[0];
      if (c) {
        ground = c;
        break;
      }
    }
  }
  const heroBox = h1 ? ancestors(h1).find((a) => ["section", "header", "main"].includes(a.tag)) : void 0;
  const heroBg = heroBox && bgOf(heroBox) || ground;
  let accent = null;
  for (const k of Object.keys(vars)) {
    if (/accent|primary|brand|cta/.test(k)) {
      const c = colorsIn(resolve(vars[k]))[0];
      if (c) {
        accent = c;
        break;
      }
    }
  }
  if (!accent) {
    for (const [k, v] of Object.entries(twColors)) if (/accent|primary|brand/.test(k)) {
      accent = parseColor(v);
      break;
    }
  }
  const fontOf = (el) => {
    const fromCls = el.cls.map((c) => c.split(":").pop()).find((c) => c.startsWith("font-") && !/^font-(thin|light|normal|medium|semibold|bold|extrabold|black|extralight)$/.test(c));
    if (fromCls === "font-serif") return "serif";
    if (fromCls === "font-mono") return "monospace";
    if (fromCls) {
      const key = fromCls.slice(5).replace(/^\[|\]$/g, "").replace(/_/g, " ");
      if (twFonts[key]) return twFonts[key];
      if (/'|"|\s/.test(key) || fromCls.startsWith("font-[")) return key;
    }
    return declOf(el, "font-family") ?? "";
  };
  let displayFont = "";
  if (h1) {
    for (const e of [h1, ...ancestors(h1)]) {
      displayFont = fontOf(e);
      if (displayFont) break;
    }
  }
  if (!displayFont) displayFont = resolve(vars["--font-display"] ?? vars["--font-heading"] ?? vars["--display"] ?? "");
  const displaySerif = /(^|[^-])serif/i.test(displayFont.replace(/sans-serif/gi, "")) || SERIF_FACES.test(displayFont.toLowerCase());
  if (heroBg && isCream(heroBg)) add("NS-COLOR-1", `page/hero ground ${heroBg}`);
  if (heroBg && isEspresso(heroBg)) add("NS-COLOR-3", `page/hero ground ${heroBg}`);
  if (displaySerif) add("NS-TYPE-10", `display face ${displayFont.split(",")[0].trim()}`);
  if (accent && isTerracotta(accent)) add("NS-COLOR-8", `accent ${accent}`);
  if (/background-clip\s*:\s*text/i.test(css) || vis.some((e) => e.cls.includes("bg-clip-text"))) add("NS-COLOR-4", "background-clip: text");
  const purple = vis.reduce((n, e) => n + e.cls.filter((c) => /-(indigo|violet|purple)-\d{2,3}\b/.test(c)).length, 0);
  if (purple >= 6) add("NS-COLOR-6", `${purple} indigo/violet/purple utility classes`);
  const heroOwnBg = heroBox ? bgOf(heroBox) : null;
  const heroHasImage = heroBox ? descendants(heroBox).some((e) => e.tag === "img" || e.tag === "video" || e.tag === "picture" || /url\(/.test(e.attrs.style ?? "")) : false;
  if (h1 && heroOwnBg && !heroHasImage) {
    const col = declOf(h1, "color");
    const fg = col ? colorsIn(col)[0] : null;
    if (fg && contrast(fg, heroOwnBg) < 3) add("NS-COLOR-7", `hero headline ${fg} on ${heroOwnBg}: ${contrast(fg, heroOwnBg).toFixed(2)}:1`);
  }
  for (const h of headings.filter((e) => e.tag === "h1" || e.tag === "h2")) {
    const inner = descendants(h);
    const italicHeading = h.cls.some((c) => c.endsWith("italic") && !c.endsWith("not-italic")) || /italic|oblique/.test(declOf(h, "font-style") ?? "");
    const isItalic = (e) => {
      const fs = declOf(e, "font-style");
      if (fs) return /italic|oblique/.test(fs);
      return e.tag === "em" || e.tag === "i" || e.cls.some((c) => c.endsWith("italic") && !c.endsWith("not-italic"));
    };
    if (!italicHeading && inner.some((e) => isItalic(e) && e.text.length > 0 && e.text.length < h.text.length * 0.6))
      add("NS-TYPE-1", `"${h.text.slice(0, 70)}"`);
    if (inner.some((e) => (e.tag === "span" || e.tag === "em" || e.tag === "strong" || e.tag === "mark") && e.text && e.text.length < h.text.length * 0.6 && (e.cls.some((c) => /^text-(\[#|[a-z]+-\d{2,3}|accent|primary|brand)/.test(c.split(":").pop())) || /accent|highlight|brand|primary/.test(e.cls.join(" ")) || !!declOf(e, "color"))))
      add("NS-TYPE-2", `"${h.text.slice(0, 70)}"`);
  }
  if (h1 && !/^[^.!?]{1,40}\?\s/.test(h1.text) && /^([^.!?]{1,30}[.!?]\s+){1,}[^.!?]{1,30}[.!?]?$/.test(h1.text) && (h1.text.match(/[.!?](\s|$)/g)?.length ?? 0) >= 2)
    add("NS-TYPE-7", `"${h1.text}"`);
  const labelish = (e) => {
    const all = [e, ...descendants(e)];
    return all.some((x) => x.cls.some((c) => /(^|:)(uppercase|tracking-|text-xs|text-\[1[0-3]px\]|eyebrow|kicker|overline|label|badge|pill|tag\b|chip)/.test(c) || /eyebrow|kicker|overline|label|badge|pill|chip/.test(c)) || /uppercase/.test(declOf(x, "text-transform") ?? "") || /em|px/.test(declOf(x, "letter-spacing") ?? ""));
  };
  let eyebrows = 0;
  let heroEyebrow = "";
  for (const h of headings.filter((e) => /^h[1-3]$/.test(e.tag))) {
    let p = prevSibling(h);
    if (!p && h.parent && h.parent.children.length === 1) p = prevSibling(h.parent);
    if (!p || HEADING.test(p.tag) || ["img", "svg", "picture", "video", "nav", "ul", "ol", "form", "button", "input", "br", "hr"].includes(p.tag)) continue;
    const t = p.text;
    if (!t || t.length > 48 || words(t).length > 7 || /[.!?]$/.test(t)) continue;
    if (!labelish(p) && p.tag !== "span" && p.tag !== "small" && p.tag !== "p") continue;
    eyebrows++;
    if (h === h1) heroEyebrow = t;
    if (/✨|🚀|•|●|·|new\b|beta|now\b|introducing/i.test(t) && h === h1) add("NS-CHROME-1", `"${t}" above the hero headline`);
  }
  const hs = headings.filter((e) => /^h[1-3]$/.test(e.tag)).length;
  if (heroEyebrow || hs >= 4 && eyebrows / hs > 0.2)
    add("NS-TYPE-3", `${eyebrows} of ${hs} headings have a label above them${heroEyebrow ? `, including the hero ("${heroEyebrow}")` : ""}`);
  const tracked = vis.filter((e) => e.cls.some((c) => /(^|:)uppercase$/.test(c)) && e.cls.some((c) => /(^|:)tracking-(wide|wider|widest|\[)/.test(c)) || /uppercase/.test(declOf(e, "text-transform") ?? "") && (px(declOf(e, "letter-spacing"), vars) ?? 0) > 0.04 * 16 * 0.5).length;
  if (tracked >= 3) add("NS-TYPE-4", `${tracked} uppercase tracked labels`);
  const mono = vis.filter((e) => !["code", "pre", "kbd", "samp"].includes(e.tag) && !ancestors(e).some((a) => a.tag === "pre" || a.tag === "code") && (e.cls.some((c) => /(^|:)font-mono$/.test(c)) || /mono/i.test(e.attrs.style ?? ""))).length;
  if (mono >= 4) add("NS-TYPE-5", `${mono} elements set in monospace outside code`);
  const sizeOf = (el) => twSize(el.cls) ?? px(declOf(el, "font-size"), vars);
  const marketing = surface === "marketing" || surface === "showcase";
  const thin = [];
  if (marketing && h1) {
    const s = sizeOf(h1);
    if (s !== null && s < 64) thin.push(`hero headline ${Math.round(s)}px`);
  }
  if (marketing) {
    const h2s = headings.filter((e) => e.tag === "h2").map(sizeOf).filter((n) => n !== null).sort((a, b2) => a - b2);
    const med = h2s.length ? h2s[Math.floor(h2s.length / 2)] : null;
    if (med !== null && med < 40) thin.push(`section headings ${Math.round(med)}px (median)`);
    const paraSizes = vis.filter((e) => e.tag === "p" && e.text.length > 60).map((p) => {
      for (let e = p; e && e.tag !== "#root"; e = e.parent) {
        const s = sizeOf(e);
        if (s !== null) return s;
      }
      return 16;
    }).sort((x, y) => x - y);
    const b = paraSizes.length ? paraSizes[Math.floor(paraSizes.length / 2)] : body ? twSize(body.cls) ?? px(declOf(body, "font-size"), vars) : null;
    if (b !== null && b < 16) thin.push(`body ${Math.round(b)}px`);
  }
  if (thin.length) add("NS-TYPE-6", thin.join(", ") + " (as declared; the largest breakpoint)");
  const outer = vis.filter((e) => e.tag === "section" && !ancestors(e).some((a) => a.tag === "section"));
  const heroOutside = h1 && !ancestors(h1).some((a) => a.tag === "section") ? 1 : 0;
  let sections = outer.length + heroOutside;
  if (outer.length < 2) {
    let box = body ?? doc.root;
    while (box && box.children.filter(visible).length === 1) box = box.children.filter(visible)[0];
    const blocks = (box?.children ?? []).filter((c) => visible(c) && !["nav", "header", "footer", "script", "style"].includes(c.tag) && c.text.length > 0);
    sections = Math.max(sections, blocks.length);
  }
  if (marketing && sections > 0 && sections < 6) add("NS-LAYOUT-1", `${sections} sections`);
  const cardGrids = vis.filter((e) => e.cls.some((c) => /(^|:)grid-cols-[34]$/.test(c)) && e.children.length >= 3 && e.children.every((c) => c.cls.join(" ") === e.children[0].cls.join(" ") && c.cls.length > 0));
  if (cardGrids.length >= 3) add("NS-LAYOUT-2", `${cardGrids.length} grids of identical cards`);
  const NUM = /^[~≈]?[$£€]?\d[\d.,]*\s*(k|K|M|B|%|\+|x|×|★|\/5|\/7|hrs?|h|min|ms|s)?\+?(\s|$)/;
  const isStat = (c) => NUM.test(c.text) && !/^0\d/.test(c.text) && /\d.*\p{L}{3,}/u.test(c.text) && c.text.length < 60 && c.children.length >= 1;
  const strip = vis.find((e) => e.children.length >= 3 && e.children.length <= 4 && e.children.filter(isStat).length >= 3);
  if (strip) add("NS-LAYOUT-3", `"${strip.text.slice(0, 90)}"`);
  if (/most popular|best value|recommended/i.test(vis.filter((e) => e.children.length === 0).map((e) => e.text).join(" | ")))
    add("NS-LAYOUT-4", '"Most popular"-style badge on a tier');
  const footer = vis.find((e) => e.tag === "footer");
  if (footer) {
    const cols = descendants(footer).filter((e) => e.tag === "ul" && e.children.length >= 3).length;
    if (cols >= 4) add("NS-LAYOUT-6", `${cols} link lists in the footer`);
  }
  const numbered = vis.filter((e) => e.children.length === 0 && /^0[1-9]\.?$/.test(e.text)).length;
  if (numbered >= 3) add("NS-LAYOUT-7", `${numbered} "01"-style labels`);
  const text = vis.filter((e) => e.children.length === 0 || e.tag === "p" || HEADING.test(e.tag)).map((e) => e.text).join("\n");
  const headText = headings.map((h) => h.text).join("\n");
  const placeholders = vis.filter((e) => "data-placeholder" in e.attrs).map((e) => e.text);
  let proofText = (body ?? doc.root).text;
  for (const ph of placeholders) if (ph) proofText = proofText.split(ph).join(" ");
  const proof = [];
  const p1 = proofText.match(/trusted by[^.\n]{0,40}|loved by[^.\n]{0,40}|as seen (in|on)[^.\n]{0,30}/i);
  if (p1) proof.push(`"${p1[0].trim()}"`);
  const p2 = proofText.match(/\b\d[\d,.]*\s*(k|K|M)?\+?\s+(customers|stores|users|teams|businesses|clients|families|patients|members|students|subscribers|readers|developers|companies|happy)\b/);
  if (p2) proof.push(`"${p2[0]}"`);
  const p3 = proofText.match(/★{3,}|\b[45]\.\d\s*(\/\s*5|stars?|★|rating)/i);
  if (p3) proof.push(`"${p3[0]}"`);
  const quotes = vis.filter((e) => e.tag === "blockquote" && !("data-placeholder" in e.attrs)).length;
  if (quotes) proof.push(`${quotes} testimonial quote(s)`);
  if (proof.length) add("NS-COPY-1", `${proof.join(", ")}: check each came from the user`);
  const shapes = headText.split("\n").filter((t) => !/\?\s*$/.test(t)).join("\n").match(/\bknow (which|what|exactly|where)\b[^\n]*|[^\n]*\bactually\b[^\n]*|^meet [^\n]*|[^\n]*reimagined[^\n]*|[^\n]*, simplified[^\n]*|^finally,[^\n]*|[^\n]*\bthat just works\b[^\n]*/im);
  if (shapes) add("NS-COPY-2", `"${shapes[0].trim().slice(0, 80)}"`);
  const neg = text.match(/not just [^.\n]{1,40}[.,—–-]\s*(it'?s|but|we)[^.\n]{0,40}|\bno [\w-]+\.\s*no [\w-]+\.[^\n]{0,30}|\bwithout the [\w-]+/i);
  if (neg) add("NS-COPY-3", `"${neg[0].trim()}"`);
  const frag = headText.split("\n").find((t) => /^(\s*[\w’'-]+(\s[\w’'-]+)?[.!]){3,}\s*$/.test(t));
  if (frag) add("NS-COPY-5", `"${frag}"`);
  const range = text.match(/\bfrom (your )?(first|idea|day one|the first|start|sketch|signup|setup)[^.\n]{0,40}\bto (your |the )?[^.\n]{1,30}/i);
  if (range) add("NS-COPY-6", `"${range[0].trim()}"`);
  const buzz = [...new Set([...text.matchAll(BUZZ)].map((m) => m[0].toLowerCase()))];
  if (buzz.length >= 2) add("NS-COPY-7", buzz.slice(0, 8).join(", "));
  const cheer = text.match(/^(tired of|sick of|struggling (to|with))[^\n]{0,50}|ready to (transform|take|elevate|level up|get started|grow)[^\n]{0,40}/im);
  if (cheer) add("NS-COPY-8", `"${cheer[0].trim()}"`);
  const dashes = (text.match(/—/g) ?? []).length;
  if (dashes >= 2) add("NS-COPY-9", `${dashes} em dashes`);
  const vague = vis.filter((e) => (e.tag === "a" || e.tag === "button") && /^(learn more|get started|discover( more)?|explore|read more|find out more)\s*(→|›|>)?$/i.test(e.text)).map((e) => e.text);
  if (vague.length) add("NS-COPY-10", [...new Set(vague)].map((v) => `"${v}"`).join(", "));
  const srcs = vis.filter((e) => e.tag === "img" || e.tag === "source" || e.tag === "video").map((e) => e.attrs.src ?? e.attrs.srcset ?? "");
  const bgUrls = [...css.matchAll(/url\(\s*['"]?([^'")]+)/g)].map((m) => m[1]);
  const stock = [...srcs, ...bgUrls].filter((s) => /picsum\.photos|source\.unsplash\.com|images\.unsplash\.com|loremflickr|placeimg|placehold\.(co|it|jp)|placeholder\.com|via\.placeholder|dummyimage|randomuser\.me|pravatar/.test(s));
  if (stock.length) add("NS-MEDIA-1", `${stock.length} image(s) from a stock/placeholder service, e.g. ${stock[0].slice(0, 70)}`);
  const demo = [...srcs, ...bgUrls].filter((s) => /assets\.noslopui\.com/.test(s));
  if (demo.length) add("NS-MEDIA-2", `${demo.length} asset(s) from assets.noslopui.com`);
  const orbs = vis.filter((e) => e.cls.some((c) => /(^|:)blur-(2xl|3xl|\[\d{2,}px\])$/.test(c)) && e.cls.some((c) => /rounded-full|absolute/.test(c)) && !e.text).length + vis.filter((e) => e.cls.some((c) => /\b(blob|orb|aurora|glow)\b/.test(c))).length;
  if (orbs >= 1) add("NS-MEDIA-3", `${orbs} blurred decorative shape(s)`);
  const dots = vis.filter((e) => !e.text && e.cls.some((c) => /^(w|h|size)-(1\.5|2|2\.5)$/.test(c)) && e.cls.includes("rounded-full")).length;
  if (dots >= 1 && h1 && heroBox && descendants(heroBox).some((e) => !e.text && e.cls.includes("rounded-full") && e.cls.some((c) => /^(w|h|size)-(1\.5|2|2\.5)$/.test(c))))
    add("NS-CHROME-1", "a small decorative dot in the hero");
  const pills = vis.filter((e) => (e.tag === "a" || e.tag === "button") && e.text && (e.cls.includes("rounded-full") || /999|9999|50%/.test(declOf(e, "border-radius") ?? ""))).length;
  if (pills >= 2) add("NS-CHROME-3", `${pills} pill-shaped buttons`);
  const glass = vis.filter((e) => e.cls.some((c) => /backdrop-blur/.test(c)) && !["nav", "header"].includes(e.tag)).length + (css.match(/backdrop-filter/g)?.length ?? 0);
  if (glass >= 3) add("NS-CHROME-4", `${glass} blurred translucent panels`);
  if (/animate-bounce|cubic-bezier\([^)]*,\s*1\.[1-9]|cubic-bezier\([^)]*,\s*-0\.[2-9]|ease-out-back|spring/i.test(css + " " + vis.map((e) => e.cls.join(" ")).join(" ")))
    add("NS-CHROME-5", "bounce or overshoot easing");
  const moves = /transition|animation|@keyframes|animate-/.test(css + vis.map((e) => e.cls.join(" ")).join(" "));
  const hasReduced = /prefers-reduced-motion|motion-reduce:|motion-safe:/.test(css + vis.map((e) => e.cls.join(" ")).join(" ") + doc.scripts);
  const interactive = vis.some((e) => ["a", "button", "input", "select", "textarea"].includes(e.tag));
  const hasFocus = /:focus|focus-visible:|focus:/.test(css + vis.map((e) => e.cls.join(" ")).join(" "));
  const chrome6 = [moves && !hasReduced && "motion without a prefers-reduced-motion rule", interactive && !hasFocus && "no focus style"].filter(Boolean);
  if (chrome6.length) add("NS-CHROME-6", chrome6.join("; "));
  if (!/::selection|selection:/.test(css + vis.map((e) => e.cls.join(" ")).join(" "))) add("NS-CHROME-7", "no ::selection colour");
  const seo = [];
  if (h1s.length !== 1) seo.push(`${h1s.length} h1 elements`);
  if (doc.title && (doc.title.length < 30 || doc.title.length > 60)) seo.push(`title is ${doc.title.length} characters`);
  if (!doc.title) seo.push("no <title>");
  if (seo.length) add("NS-SEO-1", seo.join(", "));
  const budgeted = applyBudget(findings);
  return {
    findings: budgeted,
    summary: { ...summarize(budgeted), sections, headings: hs, eyebrows }
  };
}
export {
  SIGNAL_BUDGET,
  TELLS,
  applyBudget,
  checkHtml,
  summarize
};
