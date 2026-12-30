# Nos Astra

Website for **Nos Astra**, a small software and AI studio in Croatia: [nosastra.co](https://www.nosastra.co).

The homepage explains autonomous AI agents for small businesses and offers two
things: guided private implementation and live small-group workshops. The site
is in English. The retired Croatian text is kept in `design/croatian-archive/`.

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
index.html              Page shell, meta tags and all global CSS
privacy.html            English privacy policy (built as a second Vite entry)
src/main.jsx            Homepage, header and footer
src/home-content.js     Homepage copy and its no-JavaScript fallback
public/                 Images, fonts, sitemap.xml, llms.txt, robots.txt
vercel.json             Redirects for retired URLs, and the SPA rewrite to index.html
```

## Pages

| Path            | Page                                     |
| --------------- | ---------------------------------------- |
| `/`             | Homepage: agents, workflows and offers   |
| `/privacy.html` | Privacy policy                           |

`vercel.json` redirects retired URLs (`/work`, `/signal`, `/labs`, `/start`) to
`/`. The Croatian URLs under `/hr` redirect temporarily, so the language can return.

## Editing content

- Homepage copy lives in `src/home-content.js`.
- The `<noscript>` copy of the homepage is generated from the same file. The
  title and description are also in the `<head>` of `index.html`.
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
