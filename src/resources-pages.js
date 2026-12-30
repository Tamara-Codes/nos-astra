// Writes the Guides pages as plain HTML files, so search engines and link previews can read them.
// Vite calls this when it starts; restart the dev server after changing the text.
import { mkdirSync, writeFileSync } from "node:fs";
import { cheatSheetUrl, guides, resourcesPage } from "./resources-content.js";

const site = "https://www.nosastra.co";
const escape = (value) => String(value).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const star = "M 32 2 Q 35.99 15.99 39.64 21.48 L 60.53 22.73 Q 48.46 30.85 44.36 36.02 L 49.63 56.27 Q 38.18 47.3 32 45 L 14.37 56.27 Q 19.36 42.61 19.64 36.02 L 3.47 22.73 Q 18.01 23.26 24.36 21.48 Z";
const facets = "M 32 2 Q 35.99 15.99 39.64 21.48 L 32 32 Z M 60.53 22.73 Q 48.46 30.85 44.36 36.02 L 32 32 Z M 49.63 56.27 Q 38.18 47.3 32 45 L 32 32 Z M 14.37 56.27 Q 19.36 42.61 19.64 36.02 L 32 32 Z M 3.47 22.73 Q 18.01 23.26 24.36 21.48 L 32 32 Z";

const links = `<a href="/">Home</a><a href="/#offers">Offers</a><a href="/guides/" aria-current="page">Guides</a><a href="/#faq">FAQ</a>`;

// Card drawings, in the site's graphite, ivory and olive.
const server = (x, y) => [0, 30, 60].map((dy) => `<rect x="${x}" y="${y + dy}" width="92" height="24" rx="6" /><path d="M${x + 44} ${y + dy + 12} h34" /><circle class="on" cx="${x + 15}" cy="${y + dy + 12}" r="3.5" />`).join("");
const drawings = {
  // Three places an agent can run: cloud, your own server, your computer.
  hosting: `<path d="M50 130 h60 a20 20 0 0 0 2 -40 a30 30 0 0 0 -56 -8 a24 24 0 0 0 -6 48 z" />
    <g class="pick">${server(154, 68)}</g>
    <rect x="290" y="76" width="70" height="48" rx="5" /><path d="M278 134 h94 l-7 9 h-80 z" />
    <path class="link" d="M80 130 v34 H325 v-21 M200 152 v12" />`,
  // The laptop is off and unconnected; the email goes to the server.
  vps: `<rect x="38" y="92" width="104" height="74" rx="9" /><rect class="dim" x="45" y="99" width="90" height="60" rx="3" /><path d="M22 168 h136 v2 q0 8 -10 8 h-116 q-10 0 -10 -8 z" />
    <g class="pick">${server(254, 96)}</g>
    <rect class="fill" x="276" y="28" width="48" height="32" rx="5" /><path class="tick" d="M278 32 l22 16 22 -16" />
    <path class="link" d="M300 66 v24 M293 83 l7 7 7 -7" />`,
  // Several options leading to the one that fits.
  system: `<rect x="156" y="36" width="88" height="36" rx="8" />
    <path class="link" d="M200 72 v26 M84 122 v-24 H316 v24 M200 98 v24 M84 158 v20 H316 v-20 M200 158 v20" />
    <rect x="40" y="122" width="88" height="36" rx="8" /><rect class="fill" x="156" y="122" width="88" height="36" rx="8" /><rect x="272" y="122" width="88" height="36" rx="8" />
    <path class="tick" d="M189 140 l8 8 15 -16" />`
};
// The VPS guide's animation: connect over SSH, disconnect, switch the laptop off, then an email reaches the VPS alone.
const vpsScene = `<figure class="scene"><svg viewBox="-30 68 470 206" role="img" aria-label="A laptop connects to a VPS over SSH, disconnects and switches off. An email then arrives at the VPS, and the agent runs a workflow on its own">
  <g class="ssh"><path d="M150 140 H262" /><text x="206" y="130">SSH</text></g>
  <rect class="lid" x="28" y="90" width="124" height="88" rx="10" /><rect class="screen" x="36" y="98" width="108" height="72" rx="3" /><rect class="lit" x="36" y="98" width="108" height="72" rx="3" /><circle class="camera" cx="90" cy="94" r="1.6" />
  <path class="base" d="M10 179 h160 v2 q0 9 -12 9 h-136 q-12 0 -12 -9 z" /><path class="notch" d="M74 179 h32 q-2 5 -7 5 h-18 q-5 0 -7 -5 z" />
  <g class="term-on"><text class="code" x="44" y="120">$ ssh you@vps</text><text class="code" x="44" y="140">connected</text></g>
  <g class="term-off"><text class="code" x="44" y="120">$ exit</text><text class="code" x="44" y="140">logged out</text></g>
  ${[96, 130, 164].map((y) => `<rect class="box" x="262" y="${y}" width="108" height="28" rx="6" /><path class="box" d="M306 ${y + 14} h46" /><circle class="light" cx="278" cy="${y + 14}" r="4" />`).join("")}
  <text class="name" x="90" y="216">Your laptop</text><text class="name" x="316" y="216">Your VPS</text>
  <g class="mail"><rect x="378" y="128" width="48" height="32" rx="5" /><path d="M380 132 l22 16 22 -16" /></g>
  <g class="done"><circle cx="370" cy="92" r="14" /><path d="M363 92 l5 5 9 -10" /></g>
  <text class="step s1" x="205" y="262">1. You connect to the VPS over SSH</text>
  <text class="step s2" x="205" y="262">2. You disconnect. The connection is gone</text>
  <text class="step s3" x="205" y="262">3. Laptop off. The VPS stays on</text>
  <text class="step s4" x="205" y="262">4. An email arrives. The agent acts on it</text>
</svg></figure>`;

const thumbnail = (g) => `<svg class="art" viewBox="0 0 400 220">${drawings[g.art]}</svg>`;

const card = (g) => `<li><a class="card" href="/guides/${g.slug}/">
  <div class="card-thumb" aria-hidden="true">${thumbnail(g)}</div>
  <h2>${escape(g.title)}</h2>
  <p>${escape(g.summary)}</p>
  <p class="card-meta">Read the guide →</p>
</a></li>`;

const block = (part) => {
  if (part.h) return `<h2>${escape(part.h)}</h2>`;
  if (part.list) return `<ul>${part.list.map((item) => `<li>${escape(item)}</li>`).join("")}</ul>`;
  return `<p>${escape(part.p)}</p>`;
};

const option = (o) => `<section class="option${o.tag ? " is-marked" : ""}">
  <h2>${escape(o.name)}${o.tag ? ` <span>${escape(o.tag)}</span>` : ""}</h2>
  <dl><div><dt>Agent runs on</dt><dd>${escape(o.agent)}</dd></div><i aria-hidden="true">→</i><div><dt>Model runs on</dt><dd>${escape(o.model)}</dd></div></dl>
  <p><strong>${escape(o.headline)}</strong> ${escape(o.detail)}</p>
</section>`;

const diagram = (d) => `<figure class="diagram">
  <div class="node is-first">${escape(d.needs)}</div>
  <div class="node">${escape(d.framework)}</div>
  <div class="parts">${d.parts.map(([name, detail]) => `<div class="node">${escape(name)}<small>${escape(detail)}</small></div>`).join("")}</div>
  <div class="node">${escape(d.result)}</div>
</figure>`;

const body = (guide) => {
  const parts = guide.body.map(block);
  if (guide.art === "vps") parts.splice(2, 0, vpsScene);
  if (guide.diagram) parts.splice(guide.diagram.after, 0, diagram(guide.diagram));
  return parts.join("");
};

const sheet = (guide) => `<p class="sheet"><a class="button" href="${cheatSheetUrl}" download>Download the cheat sheet (PDF)</a></p>
  <div class="options">${guide.options.map(option).join("")}</div>
  <div class="callout"><h2>${escape(guide.callout.title)}</h2><p>${escape(guide.callout.text)}</p></div>
  <ul class="notes">${guide.notes.map((note) => `<li>${escape(note)}</li>`).join("")}</ul>`;

const page = ({ title, description, path, main }) => `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="color-scheme" content="dark" />
    <title>${escape(title)} | Nos Astra</title>
    <meta name="description" content="${escape(description)}" />
    <link rel="canonical" href="${site}${path}" />
    <meta property="og:type" content="article" />
    <meta property="og:title" content="${escape(title)}" />
    <meta property="og:description" content="${escape(description)}" />
    <meta property="og:url" content="${site}${path}" />
    <meta property="og:image" content="${site}/nos-astra-hero-desktop-v5.png" />
    <meta name="twitter:card" content="summary_large_image" />
    <link rel="icon" href="/nos-astra-star.svg" />
    <link rel="stylesheet" href="/src/header.css" />
    <link rel="stylesheet" href="/src/resources.css" />
    <script type="module" src="/src/resources.js"></script>
  </head>
  <body class="${path === "/guides/" ? "is-index" : ""}">
    <header class="site-header"><div class="shell nav">
      <a class="brand" href="/" aria-label="Nos Astra home"><svg class="brand-mark" viewBox="0 0 64 64" aria-hidden="true"><path class="mark-body" d="${star}" /><path class="mark-facet" d="${facets}" /></svg><span class="brand-name">Nos <span>Astra</span></span></a>
      <nav class="nav-links" aria-label="Main navigation">
        <div class="nav-inline">${links}</div>
        <a class="nav-contact" href="/#contact">Contact</a>
        <details class="nav-menu"><summary aria-label="Menu">Menu</summary><div>${links}</div></details>
      </nav>
    </div></header>
    <main class="shell">${main}</main>
    <footer><div class="shell"><p>© Nos Astra.</p><p><a href="/">Home</a><a href="/privacy.html">Privacy</a><a href="mailto:hello@nosastra.co">hello@nosastra.co</a></p></div></footer>
  </body>
</html>
`;

export function writeResourcePages() {
  const inputs = {};
  const write = (name, folder, options) => {
    mkdirSync(folder, { recursive: true });
    writeFileSync(`${folder}/index.html`, page(options));
    inputs[name] = `${folder}/index.html`;
  };

  write("guides", "guides", {
    title: resourcesPage.title,
    description: resourcesPage.description,
    path: "/guides/",
    main: `<h1>${escape(resourcesPage.title)}</h1><p class="lead">${escape(resourcesPage.intro)}</p>
      <ul class="guides">${guides.map(card).join("")}</ul>`
  });

  for (const guide of guides) {
    write(guide.slug, `guides/${guide.slug}`, {
      title: guide.title,
      description: guide.summary,
      path: `/guides/${guide.slug}/`,
      main: `<article><p class="back"><a href="/guides/">← Guides</a></p><h1>${escape(guide.heading)}</h1>${guide.options ? `<p class="lead">${escape(guide.summary)}</p>` : ""}
        ${guide.options ? sheet(guide) : body(guide)}</article>
        <aside class="download"><div><h2>Want help setting one up?</h2><p>Private implementation or a small live workshop.</p></div><a class="button" href="/#offers">See the offers</a></aside>`
    });
  }
  return inputs;
}
