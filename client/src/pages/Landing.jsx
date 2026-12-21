import { useState, useEffect } from "react";
import { Link, Navigate } from "react-router-dom";

const steps = [
  ["1", "Report", "Fill a short form with the area, landmark and a description."],
  ["2", "Action", "The municipality admin reviews it and marks it In Progress."],
  ["3", "Collected", "Follow the status until the waste is collected."],
];

export default function Landing() {
  const role = localStorage.getItem("role");
  const [stats, setStats] = useState(null);
  useEffect(() => {
    fetch(import.meta.env.VITE_API_URL + "/stats").then((r) => r.json()).then(setStats).catch(() => {});
  }, []);
  if (role) return <Navigate to={role === "admin" ? "/admin" : "/my"} />;
  return (
    <>
      <section className="hero">
        <h1>Report garbage. Track it. Get it cleaned.</h1>
        <p>Tell your municipality about uncollected waste in your area and follow every step until it is collected.</p>
        <div className="cta">
          <Link className="btn" to="/register">Report garbage</Link>
          <Link className="btn ghost" to="/login">Log in</Link>
        </div>
      </section>
      {stats && (
        <div className="stats">
          {Object.entries(stats).map(([k, v]) => (
            <div key={k} className={"stat " + k.replace(" ", "")}><b>{v}</b><span>{k}</span></div>
          ))}
        </div>
      )}
      <h1>How it works</h1>
      <div className="steps">
        {steps.map(([n, h, d]) => (
          <div className="step" key={n}><span>{n}</span><h3>{h}</h3><p>{d}</p></div>
        ))}
      </div>
    </>
  );
}