# Nos Astra

Website for **Nos Astra**, a small software and AI studio in Croatia: [nosastra.co](https://www.nosastra.co).

The homepage presents three services: custom software (including websites and
business tools), AI integration into workflows, and AI workshops and training.
Enquiries for all three go directly through the contact form or email. The site
is available in English and Croatian.

## Stack

- [Vite 6](https://vite.dev) + [React 19](https://react.dev)
- No CSS framework. All styles are hand-written in `index.html`
- Self-hosted Fraunces in `public/fonts/`; Manrope from Google Fonts
- Contact forms post to [Formspree](https://formspree.io)
- Vercel Web Analytics and Speed Insights
- Deployed on Vercel

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
```

## Scripts

| Command           | What it does                    |
| ----------------- | ------------------------------- |
| `npm run dev`     | Start the Vite dev server       |
| `npm run build`   | Production build into `dist/`   |
| `npm run preview` | Serve the built site locally    |

## Structure

```
index.html              Page shell, meta tags, all global CSS, and a <noscript> copy of the homepage
privacy.html            English privacy policy (built as a second Vite entry)
public/hr/privacy.html  Croatian privacy policy (static)
src/main.jsx            Homepage, shared header/footer and routing
src/WorkPage.jsx        Work page
src/ClientStrip.jsx     Scrolling collaborator strip on the homepage only
src/work-data.js        Bilingual project descriptions, references and Work-page fallback
public/                 Images, flags, fonts, sitemap.xml, llms.txt, robots.txt
vercel.json             Redirects for retired URLs, and the SPA rewrite to index.html
```

## Pages

Routing is done by hand in `App()` in `src/main.jsx`, based on `window.location.pathname`.
`vercel.json` rewrites every path to `index.html`.

| English          | Croatian            | Page                                         |
| ---------------- | ------------------- | -------------------------------------------- |
| `/`              | `/hr`               | Homepage: the studio and its three services |
| `/work`          | `/hr/work`          | Client projects and products built by Nos Astra |
| `/privacy.html`  | `/hr/privacy.html`  | Privacy policy                               |

Use the `localPath(path, hr)` helper to
build language-aware links. The language flag in the header switches to the same page in
the other language.

`/signal` and `/hr/signal` (a retired product) permanently redirect to `/` and `/hr`.
The retired Labs URLs `/labs` and `/hr/labs` permanently redirect to `/` and `/hr`,
including trailing-slash variants.
The retired Start URLs `/start` and `/hr/start` permanently redirect to `/hr`;
`/en/start` redirects to `/`.

## Editing content

- Copy lives in the `content` object at the top of `src/main.jsx`, under `en` and `hr`.
  The Croatian copy uses the formal "Vi".
- Page titles and meta descriptions are set per path in the first `useEffect` in `App()`.
- When the homepage changes, update the `<noscript>` copy in `index.html` too.
- Work-page copy and its no-JavaScript version share `src/work-data.js`.
- The homepage's secondary hero link opens Work; the header keeps only the logo and language flag.
- When a page is added, add it to `public/sitemap.xml` and `public/llms.txt`.

## Deployment

The site is deployed on Vercel. `npm run build` produces a static `dist/`.

## Contact form spam protection

The contact form uses Formspree form `xpqvovvv`, owned by the account registered
with `hello@nosastra.co`. In Formspree, keep CAPTCHA (reCAPTCHA) and Formshield
enabled, and the project's domain restriction set to `nosastra.co` (also allows
`www.nosastra.co`).

The form submits with a native browser POST so Formspree can show its hosted
CAPTCHA before delivering the enquiry. Do not replace this with an AJAX success
message unless a custom CAPTCHA is integrated and its token is enforced by
Formspree. The hidden `_gotcha` honeypot is also checked by Formspree.

Keep the site's referrer policy at `strict-origin-when-cross-origin` so the
domain restriction can validate legitimate submissions. New enquiries still go
to `hello@nosastra.co`. The direct email link is available if a visitor cannot
complete verification. Review the Over Limit folder separately for genuine
enquiries; reprocessing submissions sends their notification emails.
