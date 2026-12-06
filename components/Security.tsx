"use client";

import { useEffect, useRef, useState } from "react";
import { AUDIT, LAB_EVIDENCE, LABS, SECURITY_AREAS, SECURITY_PHASES, SECURITY_TOOLS } from "@/lib/content";
import { getGsap, PIN_QUERY } from "@/lib/gsap";

/**
 * The topology is driven entirely by CSS: the SVG receives data-phase="0..4" and each
 * element declares which phase reveals it. On desktop the phase follows scroll position
 * inside a pinned scene; on mobile and with reduced motion it follows a stepper.
 */
function Topology({ phase }: { phase: number }) {
  return (
    <svg viewBox="0 0 760 520" className="topo" data-phase={phase} role="img" aria-label={`Lab network diagram, phase ${phase + 1}: ${SECURITY_PHASES[phase].title}`}>
      <defs>
        <pattern id="topogrid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 H 0 V 20" className="topo-gridline" />
        </pattern>
      </defs>
      <rect width="760" height="520" fill="url(#topogrid)" />

      {/* zones */}
      <g className="z">
        <rect x="16" y="150" width="160" height="220" className="zone zone-ext" />
        <text x="28" y="172" className="zone-t">
          EXTERNAL
        </text>
        <rect x="238" y="36" width="506" height="456" className="zone" />
        <text x="252" y="58" className="zone-t">
          LAB-NET 10.0.10.0/24
        </text>
      </g>

      {/* links */}
      <g className="links">
        <path pathLength={1} className="lnk" d="M 112 260 H 222" />
        <path pathLength={1} className="lnk" d="M 238 260 H 330" />
        <path pathLength={1} className="lnk" d="M 350 260 V 140 H 486" />
        <path pathLength={1} className="lnk" d="M 370 260 H 486" />
        <path pathLength={1} className="lnk lnk-span" d="M 350 280 V 392" />
        <path pathLength={1} className="lnk lnk-feed" d="M 386 410 H 486" />
        <path pathLength={1} className="lnk lnk-agent" d="M 560 160 V 180 H 610 V 400 H 590" />
        <path pathLength={1} className="lnk lnk-agent" d="M 560 280 V 300 H 600 V 392" />
        <path pathLength={1} className="lnk lnk-analyst" d="M 590 430 H 650" />
      </g>

      {/* phase 2: recon sweep */}
      <g className="p-recon">
        <path pathLength={1} className="scan" d="M 112 252 H 300 V 140 H 486" />
        <path pathLength={1} className="scan scan-b" d="M 112 268 H 486" />
        <text x="566" y="124" className="port">
          :80 open · :443 open
        </text>
        <text x="566" y="244" className="port">
          :22 open
        </text>
      </g>

      {/* phase 3: exploit path */}
      <g className="p-exploit">
        <path pathLength={1} className="atk" d="M 112 260 H 350 V 140 H 486" />
        <text x="250" y="212" className="atk-t">
          POST /login ▸ payload
        </text>
      </g>

      {/* phase 4: detection */}
      <g className="p-detect">
        <circle cx="350" cy="410" r="30" className="alarm" />
        <circle cx="350" cy="410" r="44" className="alarm alarm-2" />
        <path pathLength={1} className="det" d="M 386 410 H 486" />
        <g className="badge">
          <rect x="486" y="452" width="112" height="20" />
          <text x="494" y="466">
            ALERT · level 10
          </text>
        </g>
      </g>

      {/* phase 5: response */}
      <g className="p-respond">
        <path pathLength={1} className="det" d="M 590 430 H 650" />
        <g className="block">
          <rect x="216" y="240" width="28" height="40" />
          <path d="M 222 250 L 238 270 M 238 250 L 222 270" />
        </g>
        <text x="566" y="104" className="patched">
          patched ✓
        </text>
        <text x="652" y="470" className="mapped">
          T1046 → T1190
        </text>
      </g>

      {/* nodes */}
      <g className="nodes">
        <g className="nd nd-atk">
          <rect x="36" y="236" width="76" height="48" />
          <text x="44" y="256">attacker</text>
          <text x="44" y="272" className="sub">
            kali · msf
          </text>
        </g>
        <g className="nd nd-fw">
          <rect x="222" y="226" width="16" height="68" />
          <text x="196" y="314" className="sub">
            firewall
          </text>
        </g>
        <g className="nd nd-sw">
          <rect x="330" y="244" width="40" height="32" />
          <text x="336" y="264" className="sub">
            switch
          </text>
        </g>
        <g className="nd nd-web">
          <rect x="486" y="116" width="74" height="48" />
          <text x="494" y="136">web-01</text>
          <text x="494" y="152" className="sub">
            ubuntu
          </text>
        </g>
        <g className="nd nd-srv">
          <rect x="486" y="236" width="74" height="48" />
          <text x="494" y="256">srv-01</text>
          <text x="494" y="272" className="sub">
            ubuntu
          </text>
        </g>
        <g className="nd nd-ids">
          <rect x="314" y="392" width="72" height="36" />
          <text x="322" y="414" className="sub">
            suricata
          </text>
        </g>
        <g className="nd nd-siem">
          <rect x="486" y="392" width="104" height="48" />
          <text x="494" y="412">wazuh</text>
          <text x="494" y="428" className="sub">
            siem · manager
          </text>
        </g>
        <g className="nd nd-an">
          <rect x="650" y="408" width="78" height="44" />
          <text x="658" y="426">analyst</text>
          <text x="658" y="442" className="sub">
            wireshark
          </text>
        </g>
      </g>
    </svg>
  );
}

export default function Security() {
  const root = useRef<HTMLElement>(null);
  const [phase, setPhase] = useState(0);
  const [pinned, setPinned] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const { gsap, ScrollTrigger } = getGsap();
    const mm = gsap.matchMedia();
    mm.add(PIN_QUERY, () => {
      const scene = el.querySelector(".sec-scene");
      // switch to the pinned layout (no stepper, fixed height) before measuring
      scene?.classList.add("is-pinned");
      el.querySelector(".stepper")?.setAttribute("hidden", "");
      setPinned(true);
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: scene,
          start: "top top",
          end: () => `+=${window.innerHeight * 3.4}`,
          pin: true,
          scrub: true,
          onUpdate: (self) => setPhase(Math.min(SECURITY_PHASES.length - 1, Math.floor(self.progress * SECURITY_PHASES.length * 0.999))),
        },
      });
      tl.fromTo(el.querySelector(".topo-wrap"), { scale: 0.96 }, { scale: 1, ease: "none", duration: 1 });
      requestAnimationFrame(() => ScrollTrigger.refresh());
      return () => {
        scene?.classList.remove("is-pinned");
        setPinned(false);
      };
    });
    return () => mm.revert();
  }, []);

  const lines = SECURITY_PHASES.slice(0, phase + 1).flatMap((p) => p.log.map((l) => ({ p: p.index, l })));
  const active = SECURITY_PHASES[phase];

  return (
    <section id="security" ref={root} className="sec" data-tone="dark" aria-labelledby="sec-title">
      <div className="section-head">
        <p className="kicker mono" data-reveal>
          <span>02</span> Cybersecurity
        </p>
        <h2 id="sec-title" className="display" data-reveal>
          To secure a system, first learn how it breaks.
        </h2>
        <p className="section-intro" data-reveal>
          My security practice runs on both sides of the wire: mapping and testing a lab network the way an attacker would, then detecting, triaging and
          documenting what happened the way a SOC analyst has to.
        </p>
      </div>

      <div className={`sec-scene ${pinned ? "is-pinned" : ""}`}>
        <div className="topo-col">
          <div className="topo-wrap">
            <div className="fig-cap mono">
              <span>FIG.03</span> Lab scenario, phase {active.index} / 05
            </div>
            <div className="topo-scroll">
              <Topology phase={phase} />
            </div>
            <p className="scroll-hint mono">← swipe the diagram · tap a phase below →</p>
          </div>
          {!pinned && (
            <div className="stepper" role="tablist" aria-label="Scenario phases">
              {SECURITY_PHASES.map((p, i) => (
                <button
                  key={p.id}
                  role="tab"
                  aria-selected={phase === i}
                  className={phase === i ? "is-active" : ""}
                  onClick={() => setPhase(i)}
                >
                  <span className="mono">{p.index}</span>
                  <span className="stepper-t">{p.title}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="sec-side">
          <ol className="phases">
            {SECURITY_PHASES.map((p, i) => (
              <li key={p.id} className={i === phase ? "is-active" : i < phase ? "is-done" : ""}>
                <div className="phase-head mono">
                  <span>{p.index}</span>
                  <span>{p.tool}</span>
                </div>
                <h3>{p.title}</h3>
                <div className="phase-body">
                  <div>
                    <p>{p.body}</p>
                    {p.attack && <span className="attack mono">{p.attack}</span>}
                  </div>
                </div>
              </li>
            ))}
          </ol>

          <div className="console" aria-label="Scenario log">
            <div className="console-head mono">
              <span className="console-dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              lab.log
              <span className="console-tag">reconstruction · not live</span>
            </div>
            <ol className="console-body mono">
              {lines.slice(-9).map((x, i) => (
                <li key={`${x.p}-${x.l}`} style={{ animationDelay: `${(i % 4) * 60}ms` }}>
                  <span className="c-p">{x.p}</span>
                  {x.l}
                </li>
              ))}
              <li className="c-cursor" aria-hidden="true">
                ▍
              </li>
            </ol>
          </div>
        </div>
      </div>

      <p className="sec-disclaimer mono">
        FIG.03 is an illustrative reconstruction of the kind of lab exercise I practise. It is not an operational monitoring system and shows no real
        events.
      </p>

      {/* areas × tools */}
      <div className="matrix-wrap">
        <div className="matrix-head">
          <p className="kicker mono" data-reveal>
            <span>02.b</span> Toolkit
          </p>
          <h3 className="h3-display" data-reveal>
            Six areas of practice. Eight tools I work with.
          </h3>
        </div>
        <div className="matrix-scroll" data-reveal>
          <table className="matrix">
            <caption className="sr-only">Which tools I use in each security area</caption>
            <thead>
              <tr>
                <th scope="col" className="mono">
                  tool
                </th>
                {SECURITY_AREAS.map((a) => (
                  <th key={a} scope="col">
                    <span>{a}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {SECURITY_TOOLS.map((t) => (
                <tr key={t.name}>
                  <th scope="row">
                    <b>{t.name}</b>
                    <small className="mono">{t.role}</small>
                  </th>
                  {SECURITY_AREAS.map((a, i) => (
                    <td key={a}>{t.areas.includes(i) ? <i className="hit" aria-label="used" /> : <i className="miss" aria-label="not used" />}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* evidence */}
      <div className="evidence">
        <article className="audit" data-reveal>
          <div className="audit-head">
            <p className="kicker mono">
              <span>02.c</span> Written work
            </p>
            <h3 className="h3-display">Security audit report</h3>
            <p>
              {AUDIT.title}. A structured audit of a company’s controls and compliance, written in {AUDIT.date}.
            </p>
            <a href={AUDIT.file} target="_blank" rel="noopener" className="btn btn-line">
              Read the report (PDF)
            </a>
          </div>
          <div className="audit-sheet mono" aria-label="Excerpt from the audit report">
            <div className="sheet-row sheet-title">
              <span>Overall risk</span>
              <b className="risk">{AUDIT.risk}</b>
            </div>
            <div className="sheet-sub">Control assessment</div>
            {AUDIT.controls.map((c) => (
              <div key={c.name} className="sheet-row">
                <span>{c.name}</span>
                <b className={c.status === "Missing" ? "bad" : "ok"}>{c.status}</b>
              </div>
            ))}
            <div className="sheet-sub">Compliance</div>
            {AUDIT.compliance.map((c) => (
              <div key={c.name} className="sheet-row">
                <span>{c.name}</span>
                <b className={c.status === "Non-compliant" ? "bad" : "warn"}>{c.status}</b>
              </div>
            ))}
            <div className="sheet-foot">excerpt · botium-toys-security-audit.pdf</div>
          </div>
        </article>

        <div className="labs" data-reveal>
          <p className="kicker mono">
            <span>02.d</span> Hands-on labs
          </p>
          <ul className="labs-list mono">
            {LABS.map((l, i) => (
              <li key={l}>
                <span className="lab-n">{String(i + 1).padStart(2, "0")}</span>
                {l}
                <span className="lab-s">done</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lab-log">
          <div className="lab-log-head" data-reveal>
            <p className="kicker mono">
              <span>02.e</span> From my lab sessions
            </p>
            <p className="lab-log-intro">Screenshots from my own practice environment. Open any entry to see the original.</p>
          </div>
          <ol className="lab-log-list">
            {LAB_EVIDENCE.map((e, i) => (
              <li key={e.title} data-reveal>
                <span className="mono lab-log-n">{String(i + 1).padStart(2, "0")}</span>
                <div className="lab-log-main">
                  <h4>{e.title}</h4>
                  <p>{e.body}</p>
                </div>
                <ul className="mono lab-log-tools" aria-label="Tools">
                  {e.tools.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <div className="mono lab-log-links">
                  {e.shots.map((s) => (
                    <a key={s.src} href={s.src} target="_blank" rel="noopener">
                      {s.label} <span aria-hidden="true">↗</span>
                      <span className="sr-only"> ({e.title}, opens in a new tab)</span>
                    </a>
                  ))}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
