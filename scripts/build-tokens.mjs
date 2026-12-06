// tokens.json（唯一の正）から src/tokens.css（Tailwind 4 の @theme）を生成する
import { readFileSync, writeFileSync } from "node:fs";
const t = JSON.parse(readFileSync(new URL("../tokens.json", import.meta.url)));
const L = [];
L.push("/* 自動生成: scripts/build-tokens.mjs ／ 直接編集しない（tokens.json を編集） */", "@theme {");
L.push(`  --font-sans: "${t.font.family}", "Hiragino Maru Gothic ProN", "Hiragino Sans", sans-serif;`);
L.push("", "  /* Color */");
for (const [k, v] of Object.entries(t.color)) L.push(`  --color-${k}: ${v};`);
L.push("", "  /* Type */");
for (const [k, v] of Object.entries(t.text)) L.push(`  --text-${k}: ${v.size}px; --text-${k}--line-height: ${v.lineHeight};`);
L.push("", "  /* Radius */");
for (const [k, v] of Object.entries(t.radius)) L.push(`  --radius-${k}: ${v}${v === 9999 ? "px" : "px"};`);
L.push("", "  /* Shadow（SPの下タブバーだけ） */");
for (const [k, v] of Object.entries(t.shadow)) L.push(`  --shadow-${k}: ${v};`);
L.push("}", "");
writeFileSync(new URL("../src/tokens.css", import.meta.url), L.join("\n"));
console.log("tokens.css generated");
