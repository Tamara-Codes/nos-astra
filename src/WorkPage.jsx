import React from "react";
import { projects, workContent } from "./work-data.js";
import { detailContent } from "./work-detail-data.js";

const isInternal = link => link.type === "case" || link.type === "product";
const projectPath = (project, hr) => `${hr ? "/hr" : ""}/work/${project.id}`;
// Case-study links stay on this site; website and demo links open in a new tab.
const linkProps = (link, project, hr) => isInternal(link)
  ? { href: projectPath(project, hr) }
  : { href: link.url, target: "_blank", rel: "noopener noreferrer" };

function Project({ project, language }) {
  const hr = language === "hr";
  const p = project[language];
  const c = workContent[language];
  const first = project.links.find(isInternal) ?? project.links[0];
  return <article id={project.id} className={`portfolio-card portfolio-${project.theme}`}>
    <div className="portfolio-copy">
      <p className="portfolio-label">{p.type}</p>
      <h3>{p.title}</h3>
      <p className="portfolio-description">{p.description}</p>
      <div className="portfolio-links">{project.links.map(link =>
        <a key={link.url} {...linkProps(link, project, hr)}>{c.actions[link.type]} <span aria-hidden="true">{isInternal(link) ? "→" : "↗"}</span></a>
      )}</div>
    </div>
    <a className={`portfolio-image${project.contain ? " is-phone" : ""}`} href={projectPath(project, hr)} aria-label={`${p.title} — ${c.actions[first.type]}`}>
      <img src={`/work/${project.image}`} alt={p.alt} loading="lazy" decoding="async" />
    </a>
  </article>;
}

export function ProjectPage({ hr, project }) {
  const language = hr ? "hr" : "en";
  const c = workContent[language];
  const d = detailContent[language];
  const p = project[language];
  const detail = d.projects[project.id];
  const home = hr ? "/hr" : "/";
  const external = project.links.filter(link => !isInternal(link));
  return <main className="work-page project-page" id="top">
    <a className="project-back" href={`${home === "/" ? "" : home}/work`}><span aria-hidden="true">←</span> {d.back}</a>
    <div className="work-hero">
      <p className="kicker">{p.type}</p>
      <h1>{p.title}</h1>
      <p className="work-lead">{detail.tagline}</p>
      {external.length > 0 && <div className="project-actions">{external.map(link =>
        <a className="project-action" key={link.url} {...linkProps(link, project, hr)}>{c.actions[link.type]} <span aria-hidden="true">↗</span></a>
      )}</div>}
    </div>
    <div className={`case-visual portfolio-${project.theme}${project.contain || project.portrait ? " is-phone" : ""}`}>
      <img src={`/work/${project.image}`} alt={p.alt} decoding="async" />
    </div>
    <div className="project-body">
      {detail.sections.map(s => <section className="project-section" key={s.label}>
        <p className="project-label">{s.label}</p>
        <div>
          <h2>{s.heading}</h2>
          {s.text && <p>{s.text}</p>}
          {s.steps && <ol className="project-steps">{s.steps.map(step => <li key={step}>{step}</li>)}</ol>}
          {s.bullets && <ul className="project-bullets">{s.bullets.map(b => <li key={b}>{b}</li>)}</ul>}
        </div>
      </section>)}
      <section className="project-section">
        <p className="project-label">{d.tech}</p>
        <ul className="project-tech">{detail.tech.map(t => <li key={t}>{t}</li>)}</ul>
      </section>
    </div>
    <div className="work-contact"><p>{c.ownership}</p><a href={`${home}#contact`}>{d.next} <span>{d.contact} <span aria-hidden="true">↗</span></span></a></div>
  </main>;
}

export function WorkPage({ hr }) {
  const language = hr ? "hr" : "en";
  const c = workContent[language];
  const home = hr ? "/hr" : "/";
  return <main className="work-page" id="top">
    <div className="work-hero">
      <p className="kicker">{c.kicker}</p>
      <h1>{c.heading} <em>{c.accent}</em></h1>
      <p className="work-lead">{c.lead}</p>
    </div>
    {[["client", c.clients, c.clientNote], ["product", c.products, c.productNote]].map(([kind, title, note]) =>
      <section className="work-section" aria-labelledby={`${kind}-work-title`} key={kind}>
        <div className="work-section-heading"><h2 id={`${kind}-work-title`}>{title}</h2>{note && <p>{note}</p>}</div>
        <div className="portfolio-grid">{projects.filter(p => p.kind === kind).map(project => <Project project={project} language={language} key={project.id} />)}</div>
      </section>
    )}
    <div className="work-contact"><p>{c.ownership}</p><a href={`${home}#contact`}>{c.cta} <span>{c.contact} <span aria-hidden="true">↗</span></span></a></div>
  </main>;
}
