// Fitono デザインシステムの禁止ルール検査。使い方: node scripts/check.mjs [ファイル or フォルダ ...] [--json]
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, extname } from "node:path";
import { parse } from "node-html-parser";

const root = new URL("..", import.meta.url).pathname;
const rules = JSON.parse(readFileSync(join(root, "rules/rules.json"), "utf8")).rules;
const tokens = JSON.parse(readFileSync(join(root, "tokens.json"), "utf8"));
const args = process.argv.slice(2);
const asJson = args.includes("--json");
const targets = args.filter((a) => !a.startsWith("--"));
if (!targets.length) targets.push(join(root, "examples"));

const files = [];
const walk = (p) => {
  if (statSync(p).isDirectory()) readdirSync(p).forEach((f) => walk(join(p, f)));
  else if (extname(p) === ".html") files.push(p);
};
targets.forEach(walk);

const lineOf = (src, idx) => src.slice(0, idx).split("\n").length;
const classes = (el) => (el.getAttribute("class") || "").split(/\s+/).filter(Boolean);
const has = (el, c) => classes(el).includes(c);
const families = "slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose";
const palette = new RegExp(`\\b(?:bg|text|border|from|to|via|ring|fill|stroke|divide|outline|placeholder)-((?:${families})-\\d{2,3})\\b`, "g");

const up = (n, k) => { let a = n.parentNode; for (let i = 0; i < k && a.parentNode; i++) a = a.parentNode; return a; };
const charts = (dom) => dom.querySelectorAll("*").filter((e) => /conic-gradient/.test(e.getAttribute("style") || ""));

const codeChecks = {
  "no-unlisted-palette"(src) {
    const out = [];
    for (const m of src.matchAll(palette)) if (!(m[1] in tokens.color)) out.push({ line: lineOf(src, m.index), detail: m[0] });
    return out;
  },
  "no-emoji"(src, dom) {
    const out = [];
    const re = /\p{Extended_Pictographic}/u;
    const walkText = (n) => {
      if (n.nodeType === 3) {
        const t = n.rawText.replace(/[★☆]/g, "");
        const m = t.match(re);
        if (m) out.push({ line: lineOf(src, n.range[0]), detail: m[0] });
      } else n.childNodes.forEach(walkText);
    };
    walkText(dom);
    return out;
  },
  "readonly-not-input-shaped"(src, dom) {
    const out = [];
    dom.querySelectorAll("*").forEach((el) => {
      const c = classes(el);
      const boxy = c.includes("rounded-field") || c.includes("rounded-box") || c.includes("rounded-[18px]");
      const framed = c.some((x) => x === "border" || x.startsWith("border-[")) && c.includes("bg-white");
      if (!boxy || !framed || el.hasAttribute("data-input")) return;
      if (el.querySelector("input,textarea,select,button,[contenteditable]") || ["INPUT", "TEXTAREA", "SELECT", "BUTTON"].includes(el.tagName)) return;
      out.push({ line: lineOf(src, el.range[0]), detail: `<${el.tagName.toLowerCase()} class="${c.join(" ").slice(0, 60)}…">` });
    });
    return out;
  },
  "green-is-result-only"(src, dom) {
    const out = [];
    dom.querySelectorAll(".bg-lime-100").forEach((el) => {
      const c = classes(el);
      if (c.includes("border-green-700") || c.includes("rounded-pill")) return;
      if (c.includes("rounded-box") || c.includes("rounded-card") || c.includes("rounded-[18px]")) out.push({ line: lineOf(src, el.range[0]), detail: `<${el.tagName.toLowerCase()} class="${c.join(" ").slice(0, 60)}…">` });
    });
    return out;
  },
  "equal-padding"(src, dom) {
    const out = [];
    const pair = (c, a, b) => {
      const A = c.find((x) => new RegExp(`^${a}-`).test(x)), B = c.find((x) => new RegExp(`^${b}-`).test(x));
      return A && B && A.slice(a.length) !== B.slice(b.length);
    };
    dom.querySelectorAll("*").forEach((el) => {
      const c = classes(el);
      if (pair(c, "pt", "pb") || pair(c, "pl", "pr")) out.push({ line: lineOf(src, el.range[0]), detail: c.filter((x) => /^p[tblr]-/.test(x)).join(" ") });
    });
    return out;
  },
  "one-primary-per-screen"(src, dom) {
    const out = [];
    const screens = dom.querySelectorAll("[data-screen]");
    const scopes = screens.length ? screens : [dom];
    scopes.forEach((s) => {
      const n = s.querySelectorAll(".bg-orange-500").filter((e) => e.tagName === "BUTTON" || e.tagName === "A");
      if (n.length > 1) out.push({ line: lineOf(src, n[1].range[0]), detail: `${n.length}個` });
    });
    return out;
  },
  "no-pie-chart"(src, dom) {
    return charts(dom).map((e) => ({ line: lineOf(src, e.range[0]), detail: "conic-gradient" }));
  },
  "review-needs-note"(src, dom) {
    return dom.querySelectorAll('[data-review="detail"]').filter((e) => !(e.textContent.includes("自己申告") && e.textContent.includes("医学的"))).map((e) => ({ line: lineOf(src, e.range[0]), detail: "自己申告の注記がない" }));
  },
  "satisfaction-secondary"(src, dom) {
    const out = [];
    const seen = new Set();
    const walkText = (n) => {
      if (n.nodeType === 3 && n.rawText.includes("★")) {
        const a = up(n, 3);
        if (a.querySelector(".text-number-l") && !seen.has(a)) { seen.add(a); out.push({ line: lineOf(src, n.range[0]), detail: "星の近くに text-number-l" }); }
      } else n.childNodes.forEach(walkText);
    };
    walkText(dom);
    return out;
  },
};

const results = [];
for (const f of files) {
  const src = readFileSync(f, "utf8");
  const dom = parse(src, { comment: false });
  for (const r of rules) {
    let hits = [];
    if (r.type === "regex") {
      const re = new RegExp(r.pattern, "g");
      for (const m of src.matchAll(re)) hits.push({ line: lineOf(src, m.index), detail: m[0].slice(0, 60) });
    } else if (codeChecks[r.id]) hits = codeChecks[r.id](src, dom);
    hits.forEach((h) => results.push({ file: f.replace(root, ""), rule: r.id, severity: r.severity, line: h.line, detail: h.detail, message: r.message, fix: r.fix }));
  }
}

if (asJson) console.log(JSON.stringify(results, null, 2));
else {
  for (const r of results) console.log(`${r.severity === "error" ? "✖" : "▲"} ${r.file}:${r.line}  [${r.rule}] ${r.message}\n    該当: ${r.detail}\n    直し方: ${r.fix}`);
  const e = results.filter((r) => r.severity === "error").length, w = results.length - e;
  console.log(`\n${files.length}ファイルを検査: エラー ${e} / 警告 ${w}`);
}
process.exit(results.some((r) => r.severity === "error") ? 1 : 0);
