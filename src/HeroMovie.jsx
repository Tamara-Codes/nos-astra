import React, { useEffect, useState } from "react";

// A looping, five-scene illustration of lead research. The company and person are made up.
const DURATIONS = [3400, 4600, 4600, 4800, 5400];
const after = (delay) => ({ animationDelay: `${delay}s` });

function Starts() {
  return <>
    <p className="movie-caption">Every morning, it starts by itself</p>
    <div className="movie-card movie-slide movie-clock">
      <p className="movie-time">8:00</p>
      <p className="movie-muted">Monday</p>
    </div>
    <p className="movie-status movie-pop" style={after(1.1)}>✓ Lead research started. Nobody asked.</p>
  </>;
}

function Finds() {
  const facts = ["Hiring two sales people", "Opening a second office", "Contact: Ana, operations lead"];
  return <>
    <p className="movie-caption">It finds a company worth contacting</p>
    <div className="movie-card movie-slide">
      <div className="movie-from">
        <span className="movie-avatar" aria-hidden="true">EL</span>
        <p><strong>Example Logistics</strong><span>Matches the clients you want</span></p>
      </div>
      {facts.map((fact, index) => <p className="movie-fact movie-pop" style={after(.8 + index * .7)} key={fact}>{fact}</p>)}
    </div>
  </>;
}

function Writes() {
  const lines = ["Hi Ana,", "I saw you are hiring in sales and opening a second office.", "Would a short call about keeping new enquiries organised be useful?"];
  return <>
    <p className="movie-caption">It writes the first message</p>
    <div className="movie-paper movie-slide movie-draft">
      <p className="movie-draft-label">Draft to Ana</p>
      {lines.map((line, index) => <p className="movie-pop" style={after(.6 + index * .8)} key={line}>{line}</p>)}
    </div>
  </>;
}

function Sends() {
  return <>
    <p className="movie-caption">You read it and decide</p>
    <div className="movie-card movie-slide">
      <p className="movie-small">Message from your agent</p>
      <p>A draft to Ana at Example Logistics is ready.</p>
      <div className="movie-buttons"><span className="movie-approve">Approve</span><span>Edit</span><span>Skip</span></div>
    </div>
    <p className="movie-status movie-done">✓ Sent to Ana.</p>
  </>;
}

function FollowsUp() {
  return <>
    <p className="movie-caption">No reply? It follows up</p>
    <div className="movie-card movie-slide">
      <p className="movie-small">3 days later</p>
      <p>No answer from Ana yet.</p>
    </div>
    <div className="movie-paper movie-draft movie-pop" style={after(1.2)}>
      <p className="movie-draft-label">Follow-up to Ana</p>
      <p>Hi Ana, just checking you saw my note. Would a short call next week suit you?</p>
    </div>
    <p className="movie-status movie-pop" style={after(2.4)}>✓ Follow-up sent. You didn't have to remember.</p>
  </>;
}

const SCENES = [["Starts", Starts], ["Finds", Finds], ["Writes", Writes], ["You approve", Sends], ["Follow-up", FollowsUp]];

export function HeroMovie() {
  const [still] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [scene, setScene] = useState(still ? SCENES.length - 1 : 0);
  const [paused, setPaused] = useState(still);

  useEffect(() => {
    if (paused) return;
    const timer = setTimeout(() => setScene((scene + 1) % SCENES.length), DURATIONS[scene]);
    return () => clearTimeout(timer);
  }, [scene, paused]);

  const Scene = SCENES[scene][1];
  return <figure className={`movie${paused && !still ? " is-paused" : ""}`}>
    <figcaption>
      <span>Example workflow</span>
      <button type="button" onClick={() => setPaused(!paused)}>{paused ? "Play" : "Pause"}</button>
    </figcaption>
    <div className="movie-stage" key={scene}><Scene /></div>
    <div className="movie-steps">{SCENES.map(([label], index) =>
      <button type="button" key={label} aria-current={index === scene ? "step" : undefined} onClick={() => setScene(index)}>
        <span className="movie-bar"><span style={index === scene ? { animationDuration: `${DURATIONS[index]}ms` } : undefined} /></span>{label}
      </button>)}
    </div>
  </figure>;
}
