"use client";

import { useState } from "react";
import HeroNetwork, { type NetStats } from "./HeroNetwork";
import { PERSON } from "@/lib/content";

function pad(n: number) {
  return String(n).padStart(4, "0");
}

export default function Hero() {
  const [stats, setStats] = useState<NetStats>({ routed: 0, inspected: 0, blocked: 0 });

  return (
    <section id="top" className="hero" data-tone="dark" data-section="top" aria-labelledby="hero-title">
      <div className="hero-stage">
        <HeroNetwork onStats={setStats} />
      </div>

      <div className="hero-grid">
        <p className="hero-meta mono">
          <span className="dot" aria-hidden="true" />
          <span>{PERSON.name}</span>
          <span className="sep">/</span>
          <span>Automation &amp; Cybersecurity</span>
          <span className="sep">/</span>
          <span>{PERSON.location}</span>
        </p>

        <h1 id="hero-title" className="hero-title">
          <span className="line">
            <span>I build</span>
          </span>
          <span className="line">
            <span>intelligent systems.</span>
          </span>
          <span className="line dim">
            <span>I understand how</span>
          </span>
          <span className="line dim">
            <span>
              to <mark>secure</mark> them.
            </span>
          </span>
        </h1>

        <div className="hero-foot">
          <p className="hero-lead">
            I work across automation, cybersecurity and software development, building practical digital solutions and exploring ways to make systems
            smarter, safer and more efficient.
          </p>
          <div className="hero-ctas">
            <a href="#work" className="btn btn-lime">
              Explore My Work
              <span aria-hidden="true">↘</span>
            </a>
            <a href="#contact" className="btn btn-line">
              Let’s Connect
            </a>
          </div>
        </div>

      </div>


      <aside className="readout" aria-label="About the animated diagram">
        <div className="readout-head mono">
          <span>FIG.01</span>
          <span>Request flow across a security perimeter</span>
        </div>
        <dl className="readout-stats mono" aria-live="off">
          <div>
            <dt>routed</dt>
            <dd>{pad(stats.routed)}</dd>
          </div>
          <div>
            <dt>inspected</dt>
            <dd>{pad(stats.inspected)}</dd>
          </div>
          <div className="is-alert">
            <dt>blocked</dt>
            <dd>{pad(stats.blocked)}</dd>
          </div>
        </dl>
        <ul className="legend mono">
          <li>
            <i className="lg-src" /> input
          </li>
          <li>
            <i className="lg-proc" /> automation
          </li>
          <li>
            <i className="lg-sent" /> inspection
          </li>
          <li>
            <i className="lg-sink" /> output
          </li>
          <li>
            <i className="lg-log" /> log
          </li>
        </ul>
        <p className="readout-note mono">Simulation running in your browser. Not live data.</p>
      </aside>

      <div className="hero-plates">
        <a href="#automation" className="plate">
          <span className="mono plate-idx">01 / Automation</span>
          <span className="plate-title">Building smarter workflows and systems.</span>
          <span className="plate-arrow" aria-hidden="true">
            →
          </span>
        </a>
        <a href="#security" className="plate">
          <span className="mono plate-idx">02 / Cybersecurity</span>
          <span className="plate-title">Understanding threats, strengthening security.</span>
          <span className="plate-arrow" aria-hidden="true">
            →
          </span>
        </a>
        <a href="#work" className="plate plate-minor">
          <span className="mono plate-idx">+ Web development</span>
          <span className="plate-title">Shipping the interfaces that hold it together.</span>
          <span className="plate-arrow" aria-hidden="true">
            →
          </span>
        </a>
      </div>
    </section>
  );
}
