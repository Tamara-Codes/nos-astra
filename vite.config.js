import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { workContent, workFallback } from "./src/work-data.js";

// Link previews (X, LinkedIn, Slack, WhatsApp) read the HTML without running JavaScript,
// so every route would otherwise show the homepage card. After the build this writes a copy
// of index.html per shareable route with that page's own title, description and image.
// Vercel serves these files before the SPA rewrite. Keep the copy in step with src/main.jsx.
const SITE = "https://www.nosastra.co";
const SHARE_PAGES = [
  { path: "/work", lang: "en", locale: "en_GB", image: "nos-astra-hero-desktop-v5.png", alternates: ["/work", "/hr/work"],
    title: workContent.en.title, description: workContent.en.description, imageAlt: "Projects built by Nos Astra", fallback: workFallback("en") },
  { path: "/hr/work", lang: "hr", locale: "hr_HR", image: "nos-astra-hero-desktop-v5.png", alternates: ["/work", "/hr/work"],
    title: workContent.hr.title, description: workContent.hr.description, imageAlt: "Projekti izrađeni u Nos Astri", fallback: workFallback("hr") },
  { path: "/hr", lang: "hr", locale: "hr_HR", image: "nos-astra-hero-desktop-v5.png", alternates: ["/", "/hr"],
    title: "Nos Astra: softverski i AI studio", imageAlt: "Nos Astra: softver po mjeri, AI integracije i AI edukacije",
    description: "Softver po mjeri, integracija AI-ja u poslovne procese te praktične AI radionice i edukacije. Nos Astra izrađuje web-stranice, aplikacije i poslovne alate u Hrvatskoj." },
];
const escapeHtml = (text) => text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

function sharePages() {
  return {
    name: "share-pages",
    apply: "build",
    closeBundle() {
      const base = readFileSync("dist/index.html", "utf8");
      for (const page of SHARE_PAGES) {
        let html = base;
        const set = (pattern, value) => {
          if (!pattern.test(html)) throw new Error(`share-pages: ${pattern} not found in index.html`);
          html = html.replace(pattern, (_, before, after) => before + escapeHtml(value) + after);
        };
        const url = SITE + page.path;
        set(/(<html lang=")[^"]*(")/, page.lang);
        set(/(<title>)[^<]*(<\/title>)/, page.title);
        set(/(<meta name="description" content=")[^"]*(")/, page.description);
        set(/(<link rel="canonical" href=")[^"]*(")/, url);
        set(/(<link rel="alternate" hreflang="en" href=")[^"]*(")/, SITE + page.alternates[0]);
        set(/(<link rel="alternate" hreflang="hr" href=")[^"]*(")/, SITE + page.alternates[1]);
        set(/(<link rel="alternate" hreflang="x-default" href=")[^"]*(")/, SITE + page.alternates[0]);
        set(/(<meta property="og:locale" content=")[^"]*(")/, page.locale);
        set(/(<meta property="og:title" content=")[^"]*(")/, page.title);
        set(/(<meta property="og:description" content=")[^"]*(")/, page.description);
        set(/(<meta property="og:url" content=")[^"]*(")/, url);
        set(/(<meta property="og:image" content=")[^"]*(")/, `${SITE}/${page.image}`);
        set(/(<meta property="og:image:alt" content=")[^"]*(")/, page.imageAlt);
        set(/(<meta name="twitter:title" content=")[^"]*(")/, page.title);
        set(/(<meta name="twitter:description" content=")[^"]*(")/, page.description);
        set(/(<meta name="twitter:image" content=")[^"]*(")/, `${SITE}/${page.image}`);
        if (page.fallback) html = html.replace(/<noscript>[\s\S]*?<\/noscript>/, page.fallback);
        mkdirSync(`dist${page.path}`, { recursive: true });
        writeFileSync(`dist${page.path}/index.html`, html);
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), sharePages()],
  build: {
    // Vite only builds index.html by default, so privacy.html has to be named
    // explicitly or it never reaches dist/ and the footer link 404s in production.
    rollupOptions: {
      input: {
        index: "index.html",
        privacy: "privacy.html",
        // Standalone demo page for Bauteka outreach (nosastra.co/bauteka), linked from cold emails.
        bauteka: "bauteka/index.html",
      },
    },
  },
});
