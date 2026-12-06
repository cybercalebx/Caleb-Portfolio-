"use client";

import { useEffect, useRef, useState } from "react";
import { AUTOMATION_APPLIED, WORKFLOW } from "@/lib/content";
import { getGsap, PIN_QUERY } from "@/lib/gsap";

/* Diagram geometry (SVG user units). */
const Y = 200;
const SOURCES = [
  { label: "form", y: 110 },
  { label: "email", y: 200 },
  { label: "whatsapp", y: 290 },
];
const MAIN = [
  { id: "input", label: "INPUT", sub: "normalise", x: 130, w: 96 },
  { id: "validate", label: "VALIDATE", sub: "sanitise", x: 262, w: 96 },
  { id: "classify", label: "CLASSIFY", sub: "ai / rules", x: 394, w: 96 },
  { id: "decide", label: "DECIDE", sub: "route", x: 526, w: 80 },
];
const OUTPUTS = [
  { label: "CRM", sub: "record", y: 110 },
  { label: "NOTIFY", sub: "team", y: 200 },
  { label: "REPLY", sub: "sender", y: 290 },
];
const OX = 640;
const OW = 72;

function srcPath(y: number) {
  return `M 92 ${y} H 110 V ${Y} H 130`;
}
function outPath(y: number) {
  return `M 606 ${Y} H 622 V ${y} H ${OX}`;
}

export default function Automation() {
  const root = useRef<HTMLElement>(null);
  const [stage, setStage] = useState(0);
  const [pinned, setPinned] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const { gsap, ScrollTrigger } = getGsap();
    const mm = gsap.matchMedia();

    mm.add(PIN_QUERY, () => {
      // switch to the pinned layout before ScrollTrigger measures anything
      el.querySelector(".auto-scene")?.classList.add("is-pinned");
      setPinned(true);
      const q = gsap.utils.selector(el);
      const draw = (sel: string) => {
        q(sel).forEach((p) => {
          const path = p as unknown as SVGPathElement;
          const len = path.getTotalLength();
          gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
        });
      };
      draw(".wf-edge");
      gsap.set(q(".wf-node, .wf-src, .wf-out"), { autoAlpha: 0.12 });
      gsap.set(q(".wf-token"), { autoAlpha: 0 });

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: q(".auto-scene")[0],
          start: "top top",
          end: () => `+=${window.innerHeight * 3.2}`,
          pin: true,
          scrub: 0.6,
          onUpdate: (self) => setStage(Math.min(WORKFLOW.length - 1, Math.floor(self.progress * WORKFLOW.length * 0.999))),
        },
      });

      // Stage 0: sources light up and feed the input
      tl.to(q(".wf-src"), { autoAlpha: 1, stagger: 0.05, duration: 0.2 })
        .to(q(".wf-edge-src"), { strokeDashoffset: 0, duration: 0.4 }, "<")
        .to(q(".wf-node-input"), { autoAlpha: 1, duration: 0.2 }, "-=0.1");

      const token = q(".wf-token-main")[0];
      tl.set(token, { autoAlpha: 1, attr: { x: 172 } });

      // Stages 1–3: each edge draws, the token travels, the next node switches on
      const hops: [string, string, number][] = [
        [".wf-edge-1", ".wf-node-validate", 304],
        [".wf-edge-2", ".wf-node-classify", 436],
        [".wf-edge-3", ".wf-node-decide", 560],
      ];
      hops.forEach(([edge, node, x]) => {
        tl.to(q(edge), { strokeDashoffset: 0, duration: 0.5 })
          .to(token, { attr: { x }, duration: 0.5 }, "<")
          .to(q(node), { autoAlpha: 1, duration: 0.15 })
          .to({}, { duration: 0.2 });
      });

      // Stage 4: fan out to every output
      tl.to(token, { autoAlpha: 0, duration: 0.1 })
        .to(q(".wf-edge-out"), { strokeDashoffset: 0, duration: 0.6, stagger: 0.08 })
        .to(q(".wf-token-out"), { autoAlpha: 1, duration: 0.05 }, "<");
      q(".wf-token-out").forEach((t, i) => {
        const path = q(".wf-edge-out")[i] as unknown as SVGPathElement;
        const len = path.getTotalLength();
        const o = { d: 0 };
        tl.to(
          o,
          {
            d: len,
            duration: 0.6,
            onUpdate: () => {
              const p = path.getPointAtLength(o.d);
              t.setAttribute("x", String(p.x - 4));
              t.setAttribute("y", String(p.y - 4));
            },
          },
          "<",
        );
      });
      tl.to(q(".wf-out"), { autoAlpha: 1, stagger: 0.08, duration: 0.2 }).to({}, { duration: 0.4 });

      requestAnimationFrame(() => ScrollTrigger.refresh());
      return () => {
        el.querySelector(".auto-scene")?.classList.remove("is-pinned");
        setPinned(false);
      };
    });

    return () => mm.revert();
  }, []);

  const current = WORKFLOW[stage];

  return (
    <section id="automation" ref={root} className="auto" data-tone="light" aria-labelledby="auto-title">
      <div className="section-head">
        <p className="kicker mono" data-reveal>
          <span>01</span> Automation
        </p>
        <h2 id="auto-title" className="display" data-reveal>
          Workflows that carry the work, so people don’t have to.
        </h2>
        <p className="section-intro" data-reveal>
          Automation is not about replacing people. It is about writing a process down once, then letting a system run it the same way every time:
          capture, check, understand, decide, act. Here is how a single request moves through one.
        </p>
      </div>

      <div className={`auto-scene ${pinned ? "is-pinned" : ""}`}>
        <ol className="wf-steps" aria-label="Workflow stages">
          {WORKFLOW.map((s, i) => (
            <li key={s.id} className={`wf-step ${pinned && i === stage ? "is-active" : ""} ${pinned && i < stage ? "is-done" : ""}`} data-reveal>
              <div className="wf-step-head mono">
                <span className="wf-step-n">{String(i + 1).padStart(2, "0")}</span>
                <span>{s.stage}</span>
                <span className="wf-cap">{s.capability}</span>
              </div>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
              <pre className="wf-payload-inline mono" aria-label={`Example payload after ${s.stage}`}>
                {s.payload}
              </pre>
            </li>
          ))}
        </ol>

        <figure className="wf-figure" aria-label="Animated workflow diagram from input to output">
          <figcaption className="fig-cap mono">
            <span>FIG.02</span> One request, input → processing → output
          </figcaption>
          <div className="wf-svg-scroll">
          <svg viewBox="0 0 720 400" className="wf-svg" role="img" aria-label="Sources feed an input node, which flows through validate, classify and decide, then fans out to CRM, notify and reply.">
            <defs>
              <pattern id="wfgrid" width="22" height="22" patternUnits="userSpaceOnUse">
                <circle cx="1" cy="1" r="0.8" className="wf-grid-dot" />
              </pattern>
            </defs>
            <rect x="0" y="0" width="720" height="400" fill="url(#wfgrid)" />

            {SOURCES.map((s) => (
              <path key={s.label} d={srcPath(s.y)} className="wf-edge wf-edge-src" />
            ))}
            <path d={`M 226 ${Y} H 262`} className="wf-edge wf-edge-1" />
            <path d={`M 358 ${Y} H 394`} className="wf-edge wf-edge-2" />
            <path d={`M 490 ${Y} H 526`} className="wf-edge wf-edge-3" />
            {OUTPUTS.map((o) => (
              <path key={o.label} d={outPath(o.y)} className="wf-edge wf-edge-out" />
            ))}

            {SOURCES.map((s) => (
              <g key={s.label} className="wf-src">
                <rect x="10" y={s.y - 13} width="82" height="26" className="wf-chip" />
                <text x="20" y={s.y + 4} className="wf-chip-t">
                  {s.label}
                </text>
              </g>
            ))}

            {MAIN.map((n, i) => (
              <g key={n.id} className={`wf-node wf-node-${n.id} ${pinned && stage >= i ? "is-on" : ""} ${pinned && stage === i ? "is-current" : ""}`}>
                <rect x={n.x} y={Y - 30} width={n.w} height="60" className="wf-box" />
                <text x={n.x + 10} y={Y - 12} className="wf-n">
                  {String(i + 1).padStart(2, "0")}
                </text>
                <text x={n.x + 10} y={Y + 6} className="wf-label">
                  {n.label}
                </text>
                <text x={n.x + 10} y={Y + 20} className="wf-sub">
                  {n.sub}
                </text>
                {n.id === "classify" && (
                  <g>
                    <rect x={n.x + n.w - 26} y={Y - 24} width="20" height="12" className="wf-ai" />
                    <text x={n.x + n.w - 23} y={Y - 15} className="wf-ai-t">
                      AI
                    </text>
                  </g>
                )}
              </g>
            ))}

            {OUTPUTS.map((o) => (
              <g key={o.label} className={`wf-out ${pinned && stage >= 4 ? "is-on" : ""}`}>
                <rect x={OX} y={o.y - 22} width={OW} height="44" className="wf-box wf-box-out" />
                <text x={OX + 9} y={o.y - 2} className="wf-label">
                  {o.label}
                </text>
                <text x={OX + 9} y={o.y + 12} className="wf-sub">
                  {o.sub}
                </text>
              </g>
            ))}

            <rect className="wf-token wf-token-main" x="172" y={Y - 4} width="8" height="8" />
            {OUTPUTS.map((o) => (
              <rect key={o.label} className="wf-token wf-token-out" x="602" y={Y - 4} width="8" height="8" />
            ))}
          </svg>
          </div>
          <p className="scroll-hint mono">← swipe the diagram →</p>

          <div className="wf-payload" aria-live="polite">
            <div className="wf-payload-head mono">
              <span>payload</span>
              <span>
                after <b>{current.stage.toLowerCase()}</b>
              </span>
              <span className="wf-payload-tag">example</span>
            </div>
            <pre className="mono">{current.payload}</pre>
          </div>
        </figure>
      </div>

      <div className="applied">
        <div className="applied-head">
          <p className="kicker mono" data-reveal>
            <span>01.b</span> Applied so far
          </p>
          <p className="applied-note" data-reveal>
            Real flows I have built or worked around. Small, practical and in use, which is where automation starts.
          </p>
        </div>
        <ul className="applied-list">
          {AUTOMATION_APPLIED.map((a) => (
            <li key={a.title} data-reveal>
              {"url" in a && a.url ? (
                <a className="mono applied-label applied-label-link" href={a.url} target="_blank" rel="noopener noreferrer">
                  {a.label} ↗
                </a>
              ) : (
                <span className="mono applied-label">{a.label}</span>
              )}
              <h3>{a.title}</h3>
              <ol className="flow mono" aria-label={`${a.title} flow`}>
                {a.flow.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ol>
              <p>{a.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
