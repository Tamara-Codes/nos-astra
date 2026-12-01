import React, { useState } from "react";
import { collaborators, projects, workContent } from "./work-data.js";

function Collaborators({ label, hr }) {
  const [paused, setPaused] = useState(false);
  function marks(duplicate) {
    return <ul className="work-trust-list" aria-hidden={duplicate ? "true" : undefined}>
      {collaborators.map(({name,image,showName}) => <li className="work-trust-item" key={name}>
        {image && <img src={`/work/${image}`} alt={showName ? "" : name} loading="lazy" />}
        {(!image || showName) && <span>{name}</span>}
      </li>)}
    </ul>;
  }
  return <section className={`work-trust${paused ? " is-paused" : ""}`} aria-label={label}>
    <div className="shell work-trust-heading"><p className="kicker">{label}</p>
      <button type="button" className="work-trust-pause" aria-pressed={paused} onClick={()=>setPaused(!paused)}>{paused ? (hr ? "Pokreni pomicanje" : "Resume scrolling") : (hr ? "Zaustavi pomicanje" : "Pause scrolling")}</button>
    </div>
    <div className="work-trust-window"><div className="work-trust-track">{marks(false)}{marks(true)}</div></div>
  </section>;
}

function Project({ project, language, featured }) {
  const p = project[language];
  const name = language === "hr" ? project.hrName || project.name : project.name;
  return <article id={project.id} className={`portfolio-card${featured ? " portfolio-card-featured" : ""}`}>
    <div className={`portfolio-image${project.mobile ? " is-mobile" : ""}`}>
      <img src={`/work/${project.image}`} alt={p.alt} loading="lazy" decoding="async" />
    </div>
    <div className="portfolio-copy">
      <p className="kicker">{p.type}</p><h3>{name}</h3><h4>{p.title}</h4><p>{p.description}</p>
      <ul className="portfolio-features">{p.features.map(feature=><li key={feature}>{feature}</li>)}</ul>
    </div>
  </article>;
}

export function WorkPage({ hr }) {
  const language = hr ? "hr" : "en";
  const c = workContent[language];
  const home = hr ? "/hr" : "/";
  return <main className="work-page" id="top">
    <section className="work-hero"><div className="shell">
      <a className="work-back" href={home}>{c.home}</a><p className="kicker">{c.kicker}</p>
      <h1>{c.heading}</h1><p className="work-lead">{c.lead}</p>
    </div></section>
    <Collaborators label={c.trust} hr={hr} />
    <div className="shell">
      <section className="work-section" aria-labelledby="client-work-title">
        <div className="work-section-heading"><h2 id="client-work-title">{c.clients}</h2><p>{c.clientNote}</p></div>
        <div className="portfolio-grid">{projects.filter(p=>p.kind==="client").map((project,index)=><Project project={project} language={language} featured={index===0} key={project.id} />)}</div>
      </section>
      <section className="work-section" aria-labelledby="product-work-title">
        <div className="work-section-heading"><h2 id="product-work-title">{c.products}</h2><p>{c.productNote}</p></div>
        <div className="portfolio-grid">{projects.filter(p=>p.kind==="product").map(project=><Project project={project} language={language} key={project.id} />)}</div>
        <p className="work-ownership">{c.ownership}</p>
      </section>
      <section className="work-contact"><p className="kicker">{c.contact}</p><h2>{c.cta}</h2><p>{c.ctaCopy}</p>
        <a className="hero-cta" href={`${home}#contact`}><span className="hero-cta-face">{c.contact}</span></a>
      </section>
    </div>
  </main>;
}
