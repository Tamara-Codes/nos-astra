import React, { useState } from "react";
import { collaborators } from "./work-data.js";

export function ClientStrip({ hr }) {
  const [paused, setPaused] = useState(false);
  const label = hr ? "Klijenti i suradnici" : "Clients and collaborators";
  function marks(duplicate) {
    return <ul className="client-strip-list" aria-hidden={duplicate ? "true" : undefined}>
      {collaborators.map(({name,image,showName}) => <li className="client-strip-item" key={name}>
        {image && <img src={`/work/${image}`} alt={showName ? "" : name} loading="lazy" />}
        {(!image || showName) && <span>{name}</span>}
      </li>)}
    </ul>;
  }
  return <section className={`client-strip${paused ? " is-paused" : ""}`} aria-label={label}>
    <div className="shell client-strip-heading"><p className="kicker">{label}</p>
      <button type="button" className="client-strip-pause" aria-pressed={paused} onClick={()=>setPaused(!paused)}>{paused ? (hr ? "Pokreni pomicanje" : "Resume scrolling") : (hr ? "Zaustavi pomicanje" : "Pause scrolling")}</button>
    </div>
    <div className="client-strip-window"><div className="client-strip-track">{marks(false)}{marks(true)}</div></div>
  </section>;
}
