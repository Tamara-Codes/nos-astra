// Makes public/ai-agent-hosting-cheat-sheet.pdf from the same text as the guide page.
// Run after changing that text:  node design/make_cheat_sheet.mjs   (needs Microsoft Edge)
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { guides } from "../src/resources-content.js";

const guide = guides[0];
const font = (file) => `data:font/woff2;base64,${readFileSync(resolve("public/fonts", file)).toString("base64")}`;
const card = (o) => `<section class="${o.tag ? "marked" : ""}">
  <h2>${o.name}${o.tag ? `<span>${o.tag}</span>` : ""}</h2>
  <div class="flow"><div><small>Agent runs on</small>${o.agent}</div><i>→</i><div><small>Model runs on</small>${o.model}</div></div>
  <p><b>${o.headline}</b><br>${o.detail}</p>
</section>`;

const html = `<!doctype html><meta charset="utf-8"><title>${guide.heading} | Nos Astra</title>
<style>
  @font-face { font-family: Fraunces; font-weight: 600; src: url(${font("fraunces.woff2")}); }
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; margin: 0; }
  body { width: 210mm; height: 296mm; padding: 13mm 15mm; font: 10.5pt/1.45 "Segoe UI", Arial, sans-serif; color: #151517; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  header, h1, h2, h3 { font-family: Fraunces, Georgia, serif; }
  header { font-size: 15pt; } header span { color: #6f8440; }
  h1 { margin-top: 6mm; font-size: 24pt; line-height: 1.15; }
  .lead { margin: 2mm 0 5mm; color: #55585e; font-size: 11.5pt; }
  section { margin-bottom: 3mm; padding: 4mm 5mm; border: 1px solid #d5d7cf; border-radius: 4mm; }
  section.marked { border: 2px solid #8fa65c; background: #f4f7ec; }
  h2 { display: flex; justify-content: space-between; font-size: 13.5pt; }
  h2 span { font: 700 7.5pt "Segoe UI", sans-serif; letter-spacing: .1em; text-transform: uppercase; background: #b3c589; border-radius: 9mm; padding: 1.2mm 3mm; }
  .flow { display: grid; grid-template-columns: 1fr 12mm 1fr; align-items: center; margin: 2mm 0; padding-bottom: 2mm; border-bottom: 1px solid #e3e4de; }
  .flow small { display: block; color: #6b6e74; font-size: 7.5pt; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; }
  .flow i { color: #6f8440; font-style: normal; font-size: 14pt; }
  .callout { margin-top: 4mm; padding: 4mm 5mm; border-radius: 4mm; background: #b3c589; }
  h3 { font-size: 13pt; }
  ul { margin-top: 3mm; padding-left: 4mm; color: #55585e; font-size: 9pt; }
  footer { margin-top: 3mm; font-size: 9pt; font-weight: 700; }
</style>
<header>Nos <span>Astra</span></header>
<h1>${guide.heading}</h1>
<p class="lead">${guide.summary}</p>
${guide.options.map(card).join("")}
<div class="callout"><h3>${guide.callout.title}</h3><p>${guide.callout.text}</p></div>
<ul>${guide.notes.map((note) => `<li>${note}</li>`).join("")}</ul>
<footer>nosastra.co</footer>`;

const work = mkdtempSync(join(tmpdir(), "sheet-"));
const source = join(work, "sheet.html");
writeFileSync(source, html);
const edge = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
execFileSync(edge, ["--headless", "--disable-gpu", "--no-pdf-header-footer", `--user-data-dir=${join(work, "profile")}`,
  `--print-to-pdf=${resolve("public/ai-agent-hosting-cheat-sheet.pdf")}`, `file:///${source.replace(/\\/g, "/")}`]);
try { rmSync(work, { recursive: true, force: true }); } catch {}
console.log("written");
