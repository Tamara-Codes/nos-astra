import React, { useEffect, useState } from "react";
import "@fontsource-variable/plus-jakarta-sans";

import { createRoot } from "react-dom/client";

import { Analytics } from "@vercel/analytics/react";

import { SpeedInsights } from "@vercel/speed-insights/react";

import { AgentStory } from "./AgentStory.jsx";
import { HeroMovie } from "./HeroMovie.jsx";
import { content, contactEmail } from "./home-content.js";
import { hosting } from "./resources-content.js";

function Brand() { return <><svg className="brand-mark" viewBox="0 0 64 64" aria-hidden="true"><path className="mark-body" d="M 32 2 Q 35.99 15.99 39.64 21.48 L 60.53 22.73 Q 48.46 30.85 44.36 36.02 L 49.63 56.27 Q 38.18 47.3 32 45 L 14.37 56.27 Q 19.36 42.61 19.64 36.02 L 3.47 22.73 Q 18.01 23.26 24.36 21.48 Z" /><path className="mark-facet" d="M 32 2 Q 35.99 15.99 39.64 21.48 L 32 32 Z M 60.53 22.73 Q 48.46 30.85 44.36 36.02 L 32 32 Z M 49.63 56.27 Q 38.18 47.3 32 45 L 32 32 Z M 14.37 56.27 Q 19.36 42.61 19.64 36.02 L 32 32 Z M 3.47 22.73 Q 18.01 23.26 24.36 21.48 L 32 32 Z" /></svg><span className="brand-name">Nos <span>Astra</span></span></>; }

function Header({ t }) {
  const home = "/";
  const links = [
    [home, t.nav.home],
    [`${home}#offers`, t.nav.offers],
    ["/resources/", t.nav.resources],
    [`${home}#faq`, t.nav.faq]
  ];
  const items = () => links.map(([href, label]) => <a key={href} href={href} aria-current={href === home ? "page" : undefined}>{label}</a>);
  return <header className="site-header"><div className="shell nav">
    <a className="brand" href={home} aria-label="Nos Astra home"><Brand /></a>
    <nav className="nav-links" aria-label={t.nav.label}>
      <div className="nav-inline">{items()}</div>
      <a className="nav-contact" href={`${home}#contact`}>{t.nav.contact}</a>
      <details className="nav-menu" onClick={(event) => { if (event.target.closest("a")) event.currentTarget.open = false; }}>
        <summary aria-label={t.nav.menu}>{t.nav.menu}</summary>
        <div>{items()}</div>
      </details>
    </nav>
  </div></header>;
}

function ContactForm({ t, interest, setInterest }) {
  const c = t.contact;
  const workshop = interest === "Workshop";
  // Use a browser POST so Formspree can complete its hosted CAPTCHA before
  // delivering the enquiry. AJAX without a custom CAPTCHA token cannot do this.
  return (
    <form className="contact-form" action="https://formspree.io/f/xpqvovvv" method="POST" acceptCharset="UTF-8" aria-describedby="contact-email-note">
      <div className="form-honeypot" aria-hidden="true">
        <label htmlFor="contact-website">Leave this field empty</label>
        <input id="contact-website" type="text" name="_gotcha" tabIndex={-1} autoComplete="off" />
      </div>
      <fieldset className="form-choice form-field-wide">
        <legend>{c.interest}</legend>
        {c.interests.map(([value, label]) => <label key={value}>
          <input type="radio" name="interest" value={value} checked={interest === value} onChange={() => setInterest(value)} />
          <span>{label}</span>
        </label>)}
      </fieldset>
      <div className="form-field">
        <label htmlFor="name">{c.name} <span aria-hidden="true">*</span></label>
        <input id="name" name="name" autoComplete="name" required />
      </div>
      <div className="form-field">
        <label htmlFor="email">{c.email} <span aria-hidden="true">*</span></label>
        <input id="email" name="email" type="email" autoComplete="email" required />
      </div>
      {!workshop && <>
        <div className="form-field form-field-wide">
          <label htmlFor="company">{c.company} <small>({c.optional})</small></label>
          <input id="company" name="company" autoComplete="organization" />
        </div>
        <div className="form-field form-field-wide">
          <label htmlFor="message">{c.message} <span aria-hidden="true">*</span></label>
          <textarea id="message" name="message" placeholder={c.placeholder} required />
        </div>
      </>}
      <button className="button" type="submit">{c.send[interest]}</button>
      <p className="form-status" id="contact-email-note">
        {c.orEmail}
        <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.
      </p>
    </form>
  );
}

function Hero({ t }) {
  const h = t.hero;
  return <section className="hero"><div className="shell hero-grid">
    <div>
      <p className="kicker">{h.kicker}</p>
      <h1>{h.title}</h1>
      <p className="hero-copy">{h.copy}</p>
      <p className="hero-promise">{h.promise}</p>
      <div className="hero-actions"><a className="button" href="#private">{h.primary}</a><a className="hero-secondary" href="#workshops">{h.secondary}</a></div>
    </div>
    <HeroMovie />
  </div></section>;
}

function Difference({ t }) {
  const d = t.difference;
  return <section id="difference" className="block"><div className="shell">
    <div className="section-intro"><h2>{d.title}</h2><p className="section-copy">{d.intro}</p></div>
    <table className="compare">
      <thead><tr><td />{d.columns.map(column => <th scope="col" key={column}>{column}</th>)}</tr></thead>
      <tbody>{d.rows.map(([label, bot, agent]) => <tr key={label}>
        <th scope="row">{label}</th><td data-label={d.columns[0]}>{bot}</td><td data-label={d.columns[1]}>{agent}</td>
      </tr>)}</tbody>
    </table>
  </div></section>;
}

function Hosting() {
  return <section id="hosting" className="block is-panel"><div className="shell">
    <div className="section-intro"><h2>{hosting.title}</h2><p className="section-copy">{hosting.intro}</p></div>
    <table className="compare hosting">
      <thead><tr><td />{hosting.head.slice(1).map(column => <th scope="col" key={column}>{column}</th>)}</tr></thead>
      <tbody>{hosting.rows.map(([name, ...cells]) => <tr key={name}>
        <th scope="row">{name}</th>{cells.map((cell, index) => <td data-label={hosting.head[index + 1]} key={index}>{cell}</td>)}
      </tr>)}</tbody>
    </table>
    <p className="block-note">{hosting.note}</p>
    <p className="hosting-links">
      <a className="button" href="/resources/cloud-self-hosted-local/">See the full comparison</a>
      <a className="hero-secondary" href="/resources/">All resources</a>
    </p>
  </div></section>;
}

function UseCases({ t }) {
  const u = t.useCases;
  const [selected, setSelected] = useState(0);
  const item = u.items[selected];
  return <section id="use-cases" className="block is-panel"><div className="shell">
    <div className="section-intro"><h2>{u.title}</h2><p className="section-copy">{u.note}</p></div>
    <div className="flow">
      <div className="flow-picker" role="group" aria-label={u.pick}>{u.items.map(({ title }, index) =>
        <button type="button" key={title} aria-pressed={index === selected} onClick={() => setSelected(index)}>{title}</button>)}
      </div>
      <article className="flow-panel" aria-live="polite">
        <p className="kicker">{item.audience}</p><h3>{item.title}</h3>
        <ol>{item.steps.map(([when, what, approval]) => <li className={approval ? "is-approval" : undefined} key={what}><span>{when}</span><p>{what}</p></li>)}</ol>
      </article>
    </div>
  </div></section>;
}

function Offers({ t, setInterest }) {
  const o = t.offers;
  return <section id="offers" className="block is-panel"><div className="shell">
    <div className="section-intro"><h2>{o.title}</h2></div>
    <div className="offers">{o.items.map(offer => <article id={offer.id} key={offer.id}>
      <p className="kicker">{offer.format}</p>
      <h3>{offer.name}</h3>
      <p>{offer.summary}</p>
      <ul>{offer.points.map(point => <li key={point}>{point}</li>)}</ul>
      {offer.note && <p className="offer-note">{offer.note}</p>}
      <a className="button" href="#contact" onClick={() => setInterest(offer.interest)}>{offer.button}</a>
    </article>)}</div>
  </div></section>;
}

function About({ t }) {
  const a = t.about;
  return <section id="about" className="block"><div className="shell about">
    <picture><source srcSet="/tamara-martinovic.webp" type="image/webp" /><img src="/tamara-martinovic.jpg" alt={a.portraitAlt} loading="lazy" /></picture>
    <div>
      <h2>{a.title}</h2>
      <p>{a.copy}</p>
      <p className="about-difference">{a.difference}</p>
      <p className="about-links">
        <a href="https://tamara.rocks/cv.html" target="_blank" rel="noopener noreferrer">{a.cv} ↗</a>
        <a href="https://www.linkedin.com/in/tamara-codes" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
        <a href="https://github.com/tamara-codes" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
      </p>
    </div>
  </div></section>;
}

function Faq({ t }) {
  const f = t.faq;
  return <section id="faq" className="block is-panel"><div className="shell faq">
    <div className="section-intro"><h2>{f.title}</h2></div>
    <div>{f.items.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
  </div></section>;
}

function Contact({ t, interest, setInterest }) {
  const c = t.contact;
  return <section id="contact" className="block"><div className="shell contact-panel">
    <div><p className="kicker">{c.kicker}</p><h2>{c.title}</h2><p className="contact-note">{interest === "Workshop" ? c.workshopCopy : c.copy}</p></div>
    <ContactForm t={t} interest={interest} setInterest={setInterest} />
  </div></section>;
}

function Home({ t }) {
  const [interest, setInterest] = useState("Private implementation");
  // The page is rendered by JavaScript, so the browser cannot jump to #anchors by itself.
  useEffect(() => {
    if (window.location.hash) document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
  }, []);
  return <main id="top">
    <Hero t={t} />
    <Offers t={t} setInterest={setInterest} />
    <UseCases t={t} />
    <Difference t={t} />
    <Hosting />
    <AgentStory t={t} />
    <About t={t} />
    <Faq t={t} />
    <Contact t={t} interest={interest} setInterest={setInterest} />
  </main>;
}

function Footer({ t }) { return <footer className="site-footer"><div className="shell"><div className="footer-main"><div className="footer-brand"><a className="brand" href="/" aria-label="Nos Astra home"><Brand /></a><p className="footer-tagline">{t.tagline}</p></div><nav className="footer-nav" aria-label="Footer navigation"><a href={`mailto:${contactEmail}`}>{contactEmail} ↗</a></nav><div className="footer-legal"><p>© {new Date().getFullYear()} Nos Astra.</p><div className="footer-legal-links"><a href="/privacy.html">{t.privacy}</a><details className="business-details"><summary>Legal information</summary><dl><dt>Registered business name</dt><dd>Nos Astra, obrt za računalno programiranje i savjetovanje, vl. Tamara Martinović, Njivice, Cvjetni trg 3</dd><dt>Owner</dt><dd>Tamara Martinović</dd><dt>Registered address</dt><dd>Cvjetni trg 3, Njivice, Croatia</dd><dt>OIB</dt><dd>23795034700</dd><dt>Craft registration number</dt><dd>99335433</dd><dt>Register</dt><dd>Croatian Craft Register</dd><dt>Registration date</dt><dd>15.07.2026.</dd><dt>Email</dt><dd><a href="mailto:hello@nosastra.co">hello@nosastra.co</a></dd></dl></details></div></div></div></div></footer>; }

function App() {
  const t = content;
  useEffect(() => {
    const header = document.querySelector("#root .site-header");
    const onScroll = () => header?.classList.toggle("is-scrolled", window.scrollY > 24);
    addEventListener("scroll", onScroll, { passive: true }); onScroll();
    return () => removeEventListener("scroll", onScroll);
  }, []);
  return <><Header t={t} /><Home t={t} /><Footer t={t} /><Analytics /><SpeedInsights /></>;
}
createRoot(document.getElementById("root")).render(<App />);
