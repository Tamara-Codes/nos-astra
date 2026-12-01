import React, { useEffect, useRef, useState } from "react";
import { collaborators } from "./work-data.js";

export function ClientStrip({ hr }) {
  const [paused, setPaused] = useState(false);
  // The track is two identical groups and scrolls by exactly one group. Each
  // group must be at least as wide as the viewport, or the right side empties
  // on wide screens, so the set of marks is repeated to fit.
  const [repeats, setRepeats] = useState(2);
  const firstList = useRef(null);
  const label = hr ? "Klijenti i suradnici" : "Clients and collaborators";

  useEffect(() => {
    const list = firstList.current;
    if (!list || typeof ResizeObserver === "undefined") return;
    const update = () => {
      const width = list.getBoundingClientRect().width;
      if (width > 0) setRepeats(Math.max(1, Math.ceil(window.innerWidth / width)));
    };
    const observer = new ResizeObserver(update);
    observer.observe(list);
    window.addEventListener("resize", update);
    update();
    return () => { observer.disconnect(); window.removeEventListener("resize", update); };
  }, []);

  function marks(key, hidden, ref) {
    return <ul className="client-strip-list" key={key} ref={ref} aria-hidden={hidden ? "true" : undefined}>
      {collaborators.map(({name,image,showName}) => <li className="client-strip-item" key={name}>
        {image && <img src={`/work/${image}`} alt={showName ? "" : name} loading="lazy" />}
        {(!image || showName) && <span>{name}</span>}
      </li>)}
    </ul>;
  }
  const group = group => Array.from({ length: repeats }, (_, i) => marks(`${group}-${i}`, group > 0 || i > 0, group === 0 && i === 0 ? firstList : undefined));

  return <section className={`client-strip${paused ? " is-paused" : ""}`} aria-label={label}>
    <div className="shell client-strip-heading"><p className="kicker">{label}</p>
      <button type="button" className="client-strip-pause" aria-pressed={paused} onClick={()=>setPaused(!paused)}>{paused ? (hr ? "Pokreni pomicanje" : "Resume scrolling") : (hr ? "Zaustavi pomicanje" : "Pause scrolling")}</button>
    </div>
    <div className="client-strip-window"><div className="client-strip-track" style={{ animationDuration: `${38 * repeats}s` }}>{group(0)}{group(1)}</div></div>
  </section>;
}
