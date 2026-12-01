import React, { useEffect } from "react";
import "@fontsource-variable/plus-jakarta-sans";

import { createRoot } from "react-dom/client";

import { Analytics } from "@vercel/analytics/react";

import { SpeedInsights } from "@vercel/speed-insights/react";

import { WorkPage, ProjectPage } from "./WorkPage.jsx";
import { ClientStrip } from "./ClientStrip.jsx";
import { workContent, projects } from "./work-data.js";
import { detailContent } from "./work-detail-data.js";



const content = {
  "en": {
    "nav": [
      "Home",
      "Services",
      "Get in touch"
    ],
    "languageLabel": "Read this site in Croatian",
    "title": "Nos Astra: Software & AI Studio",
    "description": "Custom software, AI integration into business workflows, and practical AI workshops and training. Nos Astra builds websites, applications and business tools in Croatia.",
    "hero": [
      "SOFTWARE & AI STUDIO",
      "Custom software. Practical AI.",
      "We build the software your business needs, bring AI into everyday workflows, and teach you and your team how to use it.",
      "Get in touch",
      "See our work"
    ],
    "doors": {
      "kicker": "What we do",
      "title": "Three ways to work with Nos Astra.",
      "items": [
        [
          "Build",
          "Custom software",
          "Websites, web applications and business tools built around how your business works."
        ],
        [
          "Integrate",
          "AI in your workflows",
          "Practical AI integrations that connect your tools, handle information and reduce repetitive work."
        ],
        [
          "Learn",
          "AI workshops and training",
          "Hands-on AI workshops and training for individuals and teams, using examples relevant to your work."
        ]
      ]
    },
    "details": {
      "kicker": "How we can help",
      "title": "Built around what you need.",
      "copy": "A new tool, a better workflow or the confidence to use AI. We start with what you want to achieve.",
      "items": [
        [
          "custom-software",
          "01",
          "Custom software, websites and business tools",
          "From a website that brings in enquiries to an application your team uses every day. We build web applications, internal tools, client portals and dashboards around your business and connect them to the systems you already use."
        ],
        [
          "ai-workflows",
          "02",
          "AI integrated into everyday work",
          "Put AI to work inside your existing processes: handling documents, finding information, drafting reports or connecting the steps between your tools. We help choose where AI is useful, implement it and make sure you know how to use it."
        ],
        [
          "ai-training",
          "03",
          "Practical AI workshops and training",
          "Learn to use AI through hands-on sessions shaped around your experience and goals. Individual training or a workshop for your team, with practical exercises, useful workflows and time for your questions. Tell us what you want to learn and we’ll plan it together."
        ]
      ]
    },
    "steps": [
      [
        "1",
        "Conversation",
        "Tell us what you want to build, improve or learn. You work directly with Tamara from the first conversation."
      ],
      [
        "2",
        "Proposal",
        "We agree on the scope, approach and next steps, whether you need software, an AI integration or training."
      ],
      [
        "3",
        "Work together",
        "We build and test your solution or run practical training, with room for questions and feedback along the way."
      ],
      [
        "4",
        "Put it to use",
        "You leave with software you can use, a workflow that works or skills you can apply in your daily work."
      ]
    ],
    "processTitle": "How we work",
    "contact": [
      "Get in touch",
      "Let’s talk about what you need.",
      "Tell us about the software you need, a workflow you’d like to improve or the AI skills you want to build.",
      "",
      "Your name",
      "Email address",
      "Company",
      "optional",
      "How can we help?",
      "Tell us about your project, workflow or training needs.",
      "",
      "Send enquiry"
    ],
    "footer": [
      "Software & AI studio",
      "Croatia · Working remotely",
      "Studio",
      "Elsewhere",
      "Privacy Policy"
    ]
  },
  "hr": {
    "nav": [
      "Početna",
      "Usluge",
      "Javite nam se"
    ],
    "languageLabel": "Read this site in English",
    "title": "Nos Astra: softverski i AI studio",
    "description": "Softver po mjeri, integracija AI-ja u poslovne procese te praktične AI radionice i edukacije. Nos Astra izrađuje web stranice, aplikacije i poslovne alate u Hrvatskoj.",
    "hero": [
      "SOFTWARE & AI STUDIO",
      "Softver po mjeri. AI u praksi.",
      "Izrađujemo softver koji Vašem poslovanju treba, uvodimo AI u svakodnevne procese i učimo Vas i Vaš tim kako ga koristiti.",
      "Javite nam se",
      "Pogledajte radove"
    ],
    "doors": {
      "kicker": "Čime se bavimo",
      "title": "Tri načina suradnje s Nos Astrom.",
      "items": [
        [
          "Izrada",
          "Softver po mjeri",
          "Web stranice, web-aplikacije i poslovni alati prilagođeni načinu na koji Vaše poslovanje funkcionira."
        ],
        [
          "Integracija",
          "AI u Vašim procesima",
          "Praktične AI integracije koje povezuju Vaše alate, obrađuju informacije i smanjuju ponavljajući rad."
        ],
        [
          "Edukacija",
          "AI radionice i edukacije",
          "Praktične AI radionice i edukacije za pojedince i timove, uz primjere relevantne za Vaš rad."
        ]
      ]
    },
    "details": {
      "kicker": "Kako Vam možemo pomoći",
      "title": "Prilagođeno onome što Vam treba.",
      "copy": "Novi alat, bolji radni proces ili sigurnost u korištenju AI-ja. Počinjemo od onoga što želite postići.",
      "items": [
        [
          "custom-software",
          "01",
          "Softver po mjeri, web stranice i poslovni alati",
          "Od web stranice koja donosi upite do aplikacije koju Vaš tim koristi svaki dan. Izrađujemo web-aplikacije, interne alate, portale za klijente i nadzorne ploče prilagođene Vašem poslovanju te ih povezujemo sa sustavima koje već koristite."
        ],
        [
          "ai-workflows",
          "02",
          "AI u svakodnevnom radu",
          "Uvedite AI u postojeće procese: obradu dokumenata, pronalaženje informacija, pripremu izvještaja ili povezivanje koraka između Vaših alata. Pomažemo odabrati gdje AI ima smisla, implementiramo rješenje i pokazujemo Vam kako ga koristiti."
        ],
        [
          "ai-training",
          "03",
          "Praktične AI radionice i edukacije",
          "Naučite koristiti AI kroz praktične edukacije prilagođene Vašem iskustvu i ciljevima. Individualna edukacija ili radionica za Vaš tim, s praktičnim vježbama, korisnim radnim procesima i prostorom za pitanja. Recite nam što želite naučiti pa ćemo zajedno osmisliti program."
        ]
      ]
    },
    "steps": [
      [
        "1",
        "Razgovor",
        "Recite nam što želite izraditi, poboljšati ili naučiti. Od prvog razgovora radite izravno s Tamarom."
      ],
      [
        "2",
        "Prijedlog",
        "Dogovaramo opseg, pristup i sljedeće korake, bilo da Vam treba softver, AI integracija ili edukacija."
      ],
      [
        "3",
        "Suradnja",
        "Izrađujemo i testiramo rješenje ili održavamo praktičnu edukaciju, uz prostor za pitanja i povratne informacije."
      ],
      [
        "4",
        "Primjena",
        "Dobivate softver koji možete koristiti, proces koji funkcionira ili znanje koje možete primijeniti u svakodnevnom radu."
      ]
    ],
    "processTitle": "Kako radimo",
    "contact": [
      "Javite nam se",
      "Razgovarajmo o Vašim planovima.",
      "Recite nam kakav softver trebate, koji proces želite poboljšati ili što želite naučiti o AI-ju.",
      "",
      "Vaše ime",
      "Email adresa",
      "Tvrtka",
      "neobavezno",
      "Kako Vam možemo pomoći?",
      "Opišite projekt, radni proces ili edukaciju koja Vas zanima.",
      "",
      "Pošaljite upit"
    ],
    "footer": [
      "Softverski i AI studio",
      "Hrvatska · Rad na daljinu",
      "Studio",
      "Drugdje",
      "Pravila privatnosti"
    ]
  }
};

function Brand() { return <><svg className="brand-mark" viewBox="0 0 64 64" aria-hidden="true"><path className="mark-body" d="M 32 2 Q 35.99 15.99 39.64 21.48 L 60.53 22.73 Q 48.46 30.85 44.36 36.02 L 49.63 56.27 Q 38.18 47.3 32 45 L 14.37 56.27 Q 19.36 42.61 19.64 36.02 L 3.47 22.73 Q 18.01 23.26 24.36 21.48 Z" /><path className="mark-facet" d="M 32 2 Q 35.99 15.99 39.64 21.48 L 32 32 Z M 60.53 22.73 Q 48.46 30.85 44.36 36.02 L 32 32 Z M 49.63 56.27 Q 38.18 47.3 32 45 L 32 32 Z M 14.37 56.27 Q 19.36 42.61 19.64 36.02 L 32 32 Z M 3.47 22.73 Q 18.01 23.26 24.36 21.48 L 32 32 Z" /></svg><span className="brand-name">Nos <span>Astra</span></span></>; }

const localPath = (path, hr) => hr ? `/hr${path === "/" ? "" : path}` : path;

function LanguageFlag({ hr }) {
  return <img className={`language-flag ${hr ? "flag-gb" : "flag-hr"}`} src={hr ? "/flags/gb.svg" : "/flags/hr.svg"} width="34" height={hr ? "20" : "17"} alt="" />;
}

function Header({ t, hr, path = "/" }) {
  return <header className="site-header"><div className="shell nav">
    <a className="brand" href={localPath("/", hr)} aria-label="Nos Astra home"><Brand /></a>
    <nav className="nav-links" aria-label={hr ? "Glavna navigacija" : "Main navigation"}>
      <a href={localPath("/", hr)} aria-current={path === "/" ? "page" : undefined}>{hr ? "Početna" : "Home"}</a>
      <a href={localPath("/work", hr)} aria-current={path.startsWith("/work") ? "page" : undefined}>{hr ? "Radovi" : "Work"}</a>
      <a className="language-link" href={localPath(path, !hr)} aria-label={t.languageLabel} title={hr ? "English" : "Hrvatski"}><LanguageFlag hr={hr} /></a>
    </nav>
  </div></header>;
}

function ContactForm({ t, hr }) {
  // Use a browser POST so Formspree can complete its hosted CAPTCHA before
  // delivering the enquiry. AJAX without a custom CAPTCHA token cannot do this.
  return (
    <form className="contact-form" action="https://formspree.io/f/xpqvovvv" method="POST" acceptCharset="UTF-8" aria-describedby="contact-email-note">
      <input type="hidden" name="language" value={hr ? "Croatian" : "English"} />
      <div className="form-honeypot" aria-hidden="true">
        <label htmlFor="contact-website">Leave this field empty</label>
        <input id="contact-website" type="text" name="_gotcha" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="form-field">
        <label htmlFor="name">{t.contact[4]} <span aria-hidden="true">*</span></label>
        <input id="name" name="name" autoComplete="name" required />
      </div>
      <div className="form-field">
        <label htmlFor="email">{t.contact[5]} <span aria-hidden="true">*</span></label>
        <input id="email" name="email" type="email" autoComplete="email" required />
      </div>
      <div className="form-field form-field-wide">
        <label htmlFor="company">{t.contact[6]}</label>
        <input id="company" name="company" autoComplete="organization" />
      </div>
      <div className="form-field form-field-wide">
        <label htmlFor="message">{t.contact[8]} <span aria-hidden="true">*</span></label>
        <textarea id="message" name="message" placeholder={t.contact[9]} required />
      </div>
      <button className="button" type="submit">{t.contact[11]}</button>
      <p className="form-status" id="contact-email-note">
        {hr ? "Ili nam pišite na " : "Or email "}
        <a href="mailto:hello@nosastra.co">hello@nosastra.co</a>.
      </p>
    </form>
  );
}

function AudienceDoors({ t }) {
  const d = t.doors;
  return <section className="audience-doors"><div className="shell">
    <div className="section-intro"><p className="kicker">{d.kicker}</p><h2>{d.title}</h2></div>
    <div className="audience-grid">{d.items.map(([tag, title, copy], index) => <article className="audience-card" key={title}>
      <p className="audience-tag"><span>0{index + 1}</span>{tag}</p>
      <h3>{title}</h3><p>{copy}</p>
    </article>)}</div>
  </div></section>;
}

function Services({ t }) {
  const d = t.details;
  return <section className="studio-services"><div className="shell">
    <div className="section-intro"><p className="kicker">{d.kicker}</p><h2>{d.title}</h2><p className="section-copy">{d.copy}</p></div>
    <div className="studio-service-grid">{d.items.map(([id, number, title, copy]) => <article id={id} className="studio-service" key={id}>
      <span className="studio-service-number">{number}</span><h3>{title}</h3><div className="studio-service-body"><p>{copy}</p></div>
    </article>)}</div>
  </div></section>;
}
function HowWeWork({ t }) {
  return <section className="process-section"><div className="shell"><div className="section-intro"><h2>{t.processTitle}</h2></div>
    <div className="steps">{t.steps.map(([number, title, copy]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{copy}</p></article>)}</div>
  </div></section>;
}

function FinalCta({ t, hr }) {
  return <section id="contact" className="final-cta"><div className="shell contact"><div className="contact-panel">
    <div><p className="kicker">{t.contact[0]}</p><h2>{t.contact[1]}</h2><p className="contact-note">{t.contact[2]}</p></div>
    <ContactForm t={t} hr={hr} />
  </div></div></section>;
}

function Home({ t, hr }) { return <main id="top"><section className="hero"><div className="hero-content"><div><p className="kicker">{t.hero[0]}</p><h1>{t.hero[1].split(/(?<=\.) /).map((line) => <span className="hero-line" key={line}>{line}</span>)}</h1><p className="hero-copy">{t.hero[2]}</p><div className="hero-actions"><a className="hero-cta" href="#contact"><span className="hero-cta-face">{t.hero[3]}</span></a><a className="hero-secondary" href={localPath("/work", hr)}>{t.hero[4]}</a></div></div></div><div className="hero-image"><picture><source media="(max-width: 800px)" srcSet="/nos-astra-hero-mobile-v1.webp" type="image/webp" /><source srcSet="/nos-astra-hero-desktop-v5.webp" type="image/webp" /><img src="/nos-astra-hero-desktop-v5.png" width="1672" height="941" fetchPriority="high" alt={hr ? "Apstraktna zvjezdana skulptura u maslinastim i grafitnim tonovima" : "Abstract olive and graphite star sculpture"} /></picture></div><ClientStrip hr={hr} /></section><AudienceDoors t={t} hr={hr} /><div id="studio-services"><Services t={t} /></div><HowWeWork t={t} /><FinalCta t={t} hr={hr} /></main>; }

function Footer({ t, hr }) { const contactEmail = "hello@nosastra.co"; return <footer className="site-footer"><div className="shell"><div className="footer-main"><div className="footer-brand"><a className="brand" href={localPath("/", hr)} aria-label="Nos Astra home"><Brand /></a><p className="footer-tagline">Software &amp; AI Studio</p></div><nav className="footer-nav" aria-label={hr ? "Navigacija u podnožju" : "Footer navigation"}><a href={`mailto:${contactEmail}`}>{contactEmail} ↗</a></nav><div className="footer-legal"><p>© {new Date().getFullYear()} Nos Astra.</p><div className="footer-legal-links"><a href={hr ? "/hr/privacy.html" : "/privacy.html"}>{t.footer[4]}</a><details className="business-details"><summary>{hr ? "Podaci o poslovanju" : "Legal information"}</summary><dl><dt>{hr ? "Registrirani naziv" : "Registered business name"}</dt><dd>Nos Astra, obrt za računalno programiranje i savjetovanje, vl. Tamara Martinović, Njivice, Cvjetni trg 3</dd><dt>{hr ? "Vlasnica" : "Owner"}</dt><dd>Tamara Martinović</dd><dt>{hr ? "Sjedište" : "Registered address"}</dt><dd>Cvjetni trg 3, Njivice, {hr ? "Hrvatska" : "Croatia"}</dd><dt>OIB</dt><dd>23795034700</dd><dt>{hr ? "Matični broj obrta" : "Craft registration number"}</dt><dd>99335433</dd><dt>{hr ? "Registar" : "Register"}</dt><dd>{hr ? "Obrtni registar Republike Hrvatske" : "Croatian Craft Register"}</dd><dt>{hr ? "Datum upisa" : "Registration date"}</dt><dd>15.07.2026.</dd><dt>Email</dt><dd><a href="mailto:hello@nosastra.co">hello@nosastra.co</a></dd></dl></details></div></div></div></div></footer>; }

function App() {
  const rawPath = window.location.pathname.replace(/\/$/, "") || "/";
  const hr = /^\/hr(?:\/|$)/.test(rawPath);
  const subPath = hr ? rawPath.replace(/^\/hr/, "") : rawPath;
  const project = projects.find(p => subPath === `/work/${p.id}`);
  const path = project ? subPath : subPath === "/work" ? "/work" : "/";
  const language = hr ? "hr" : "en";
  const t = content[language];
  const metadata = project
    ? { title: `${project[language].title} — Nos Astra`, description: detailContent[language].projects[project.id].tagline }
    : path === "/work" ? workContent[language] : t;
  useEffect(() => {
    const url = "https://www.nosastra.co" + localPath(path, hr);
    document.documentElement.lang = hr ? "hr" : "en";
    document.documentElement.dir = "ltr";
    document.title = metadata.title;
    for (const selector of ['meta[name="description"]', 'meta[property="og:description"]', 'meta[name="twitter:description"]']) document.querySelector(selector)?.setAttribute("content", metadata.description);
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", metadata.title);
    document.querySelector('meta[name="twitter:title"]')?.setAttribute("content", metadata.title);
    document.querySelector('meta[property="og:locale"]')?.setAttribute("content", hr ? "hr_HR" : "en_GB");
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", url);
    document.querySelector('meta[property="og:url"]')?.setAttribute("content", url);
    for (const [language, route] of [["en", localPath(path, false)], ["hr", localPath(path, true)], ["x-default", localPath(path, false)]]) document.querySelector(`link[rel="alternate"][hreflang="${language}"]`)?.setAttribute("href", "https://www.nosastra.co" + route);
  }, [hr, path, metadata]);
  useEffect(() => {
    const header = document.querySelector("#root .site-header");
    const onScroll = () => header?.classList.toggle("is-scrolled", window.scrollY > 24);
    addEventListener("scroll", onScroll, { passive: true }); onScroll();
    return () => removeEventListener("scroll", onScroll);
  }, []);
  return <><Header t={t} hr={hr} path={path} />{project ? <ProjectPage hr={hr} project={project} /> : path === "/work" ? <WorkPage hr={hr} /> : <Home t={t} hr={hr} />}<Footer t={t} hr={hr} /><Analytics /><SpeedInsights /></>;
}
createRoot(document.getElementById("root")).render(<App />);
