import React, { useEffect, useRef, useState } from "react";

// The logo star stays on screen while the text scrolls past; what surrounds it changes with the text.
const STAR = "M 32 2 Q 35.99 15.99 39.64 21.48 L 60.53 22.73 Q 48.46 30.85 44.36 36.02 L 49.63 56.27 Q 38.18 47.3 32 45 L 14.37 56.27 Q 19.36 42.61 19.64 36.02 L 3.47 22.73 Q 18.01 23.26 24.36 21.48 Z";
const FACETS = "M 32 2 Q 35.99 15.99 39.64 21.48 L 32 32 Z M 60.53 22.73 Q 48.46 30.85 44.36 36.02 L 32 32 Z M 49.63 56.27 Q 38.18 47.3 32 45 L 32 32 Z M 14.37 56.27 Q 19.36 42.61 19.64 36.02 L 32 32 Z M 3.47 22.73 Q 18.01 23.26 24.36 21.48 L 32 32 Z";
// Label, icon, position and the line into the star, all on a 400 x 400 canvas.
const EVENTS = [
  ["New email", "M3 6h18v12H3z M3 7l9 7 9-7", 16, 20, "M 64 80 Q 150 90 200 200"],
  ["New order", "M5 8h14l-1 12H6z M9 8a3 3 0 0 1 6 0", 85, 34, "M 340 136 Q 290 210 200 200"],
  ["New file", "M6 3h8l4 4v14H6z M14 3v4h4", 24, 83, "M 96 332 Q 110 240 200 200"]
];

export function AgentStory({ t }) {
  const h = t.how;
  const track = useRef(null);
  const [active, setActive] = useState(0);
  const [approved, setApproved] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const element = track.current;
      if (!element) return;
      const { top, height } = element.getBoundingClientRect();
      const progress = Math.min(0.999, Math.max(0, (window.innerHeight * 0.6 - top) / height));
      element.parentElement.style.setProperty("--p", progress.toFixed(3));
      setActive(Math.floor(progress * h.items.length));
    };
    const schedule = () => { frame ||= requestAnimationFrame(update); };
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    update();
    return () => { removeEventListener("scroll", schedule); removeEventListener("resize", schedule); cancelAnimationFrame(frame); };
  }, [h.items.length]);

  return <section id="how-it-works" className="story"><div className="shell">
    <div className="section-intro"><h2>{h.title}</h2></div>
    <div className="story-grid">
      <div className={`story-stage is-${active}`}>
        <div className="story-orb">
          <svg className="story-art" viewBox="0 0 400 400" aria-hidden="true">
            <circle className="story-halo" cx="200" cy="200" r="188" />
            <circle className="story-halo" cx="200" cy="200" r="112" />
            <g className="story-dial">
              {Array.from({ length: 60 }, (_, index) => <line key={index} x1="200" x2="200" y1={index % 5 ? 58 : 52} y2="68" className={index % 5 ? undefined : "is-hour"} transform={`rotate(${index * 6} 200 200)`} />)}
            </g>
            <g className="story-wires">
              {EVENTS.map(([label, , , , wire], index) => <g key={label}>
                <path d={wire} />
                <path className="story-pulse" d={wire} pathLength="100" style={{ animationDelay: `${index * 0.7}s` }} />
              </g>)}
            </g>
            <g className="story-waves">
              {[0, 1, 2].map((index) => <circle cx="200" cy="200" r="92" style={{ animationDelay: `${index}s` }} key={index} />)}
            </g>
          </svg>
          <span className="story-hand" aria-hidden="true" />
          <span className="story-core" aria-hidden="true" />
          <svg className="story-star" viewBox="0 0 64 64" aria-hidden="true"><path className="star-body" d={STAR} /><path className="star-facet" d={FACETS} /></svg>
          <span className="story-time" aria-hidden="true"><small>Every Monday</small>8:00</span>
          {EVENTS.map(([label, icon, x, y], index) => <span className="story-event" aria-hidden="true" style={{ left: `${x}%`, top: `${y}%`, transitionDelay: `${index * 0.12}s` }} key={label}>
            <svg viewBox="0 0 24 24"><path d={icon} /></svg>{label}
          </span>)}
          <div className="story-approval" inert={active !== 2 ? true : undefined}>
            <span><small>{approved ? "Done" : "Draft ready"}</small>{approved ? "Sent. You decided." : "Send this reply?"}</span>
            {!approved && <button type="button" onClick={() => setApproved(true)}>Approve</button>}
          </div>
        </div>
      </div>
      <div ref={track}>
        {h.items.map(([title, copy], index) => <article className={`story-step${index === active ? " is-active" : ""}`} key={title}>
          <h3>{title}</h3><p>{copy}</p>
        </article>)}
      </div>
    </div>
    <p className="block-note">{h.note}</p>
  </div></section>;
}
