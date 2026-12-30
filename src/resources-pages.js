// Writes the Resources pages as plain HTML files, so search engines and link previews can read them.
// Vite calls this when it starts; restart the dev server after changing the text.
import { mkdirSync, writeFileSync } from "node:fs";
import { cheatSheetUrl, guides, resourcesPage } from "./resources-content.js";

const site = "https://www.nosastra.co";
const escape = (value) => String(value).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const star = "M 32 2 Q 35.99 15.99 39.64 21.48 L 60.53 22.73 Q 48.46 30.85 44.36 36.02 L 49.63 56.27 Q 38.18 47.3 32 45 L 14.37 56.27 Q 19.36 42.61 19.64 36.02 L 3.47 22.73 Q 18.01 23.26 24.36 21.48 Z";
const facets = "M 32 2 Q 35.99 15.99 39.64 21.48 L 32 32 Z M 60.53 22.73 Q 48.46 30.85 44.36 36.02 L 32 32 Z M 49.63 56.27 Q 38.18 47.3 32 45 L 32 32 Z M 14.37 56.27 Q 19.36 42.61 19.64 36.02 L 32 32 Z M 3.47 22.73 Q 18.01 23.26 24.36 21.48 L 32 32 Z";

const links = `<a href="/">Home</a><a href="/#offers">Offers</a><a href="/resources/" aria-current="page">Resources</a><a href="/#faq">FAQ</a>`;

const thumbnail = (g) => g.options
  ? `<div class="story-tiles">${g.options.map((o) => `<span${o.tag ? ' class="is-marked"' : ""}>${escape(o.name)}</span>`).join("")}</div>`
  : `<span class="word">${escape(g.word)}</span>`;

const card = (g) => `<li><a class="card" href="/resources/${g.slug}/">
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
  <body class="${path === "/resources/" ? "is-index" : ""}">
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

  write("resources", "resources", {
    title: resourcesPage.title,
    description: resourcesPage.description,
    path: "/resources/",
    main: `<h1>${escape(resourcesPage.title)}</h1><p class="lead">${escape(resourcesPage.intro)}</p>
      <ul class="guides">${guides.map(card).join("")}</ul>`
  });

  for (const guide of guides) {
    write(guide.slug, `resources/${guide.slug}`, {
      title: guide.title,
      description: guide.summary,
      path: `/resources/${guide.slug}/`,
      main: `<article><p class="back"><a href="/resources/">← Resources</a></p><h1>${escape(guide.heading)}</h1>${guide.options ? `<p class="lead">${escape(guide.summary)}</p>` : ""}
        ${guide.options ? sheet(guide) : guide.body.map(block).join("")}</article>
        <aside class="download"><div><h2>Want help setting one up?</h2><p>Private implementation or a small live workshop.</p></div><a class="button" href="/#offers">See the offers</a></aside>`
    });
  }
  return inputs;
}
