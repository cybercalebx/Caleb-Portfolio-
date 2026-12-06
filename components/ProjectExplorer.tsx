"use client";

import Image from "next/image";
import { useRef, useState, type KeyboardEvent } from "react";
import LivePreview from "./LivePreview";
import type { Project } from "@/lib/content";

type Frame = { vw: number; vh: number; device?: "browser" | "phone" };

/** How each site is framed: its virtual viewport and device. */
const FRAMES: Record<string, Frame> = {
  "apa-shield": { vw: 1440, vh: 900 },
  "umuco-luxury": { vw: 390, vh: 691, device: "phone" },
  "apa-security-lab": { vw: 390, vh: 691, device: "phone" },
  "prime-ledger": { vw: 1280, vh: 800 },
  "veyra-estates": { vw: 1600, vh: 900 },
};

function Links({ p }: { p: Project }) {
  return (
    <div className="proj-links">
      <a href={p.live} target="_blank" rel="noopener noreferrer" className="btn btn-lime">
        Live site <span aria-hidden="true">↗</span>
      </a>
      {p.github && (
        <a href={p.github} target="_blank" rel="noopener noreferrer" className="btn btn-line">
          GitHub <span aria-hidden="true">↗</span>
        </a>
      )}
    </div>
  );
}

function Facts({ p }: { p: Project }) {
  return (
    <dl className="facts facts-3">
      <div>
        <dt className="mono">Problem</dt>
        <dd>{p.problem}</dd>
      </div>
      <div>
        <dt className="mono">My contribution</dt>
        <dd>{p.contribution}</dd>
      </div>
      <div>
        <dt className="mono">Stack</dt>
        <dd>
          <ul className="stack mono">
            {p.stack.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          {p.status && <p className="status">{p.status}</p>}
          {p.note && <p className="status">{p.note}</p>}
        </dd>
      </div>
    </dl>
  );
}

/**
 * One panel, many projects. Visitors pick a project from the index and its
 * preview and details swap in place, so the page stays short however many
 * projects are listed. Built as an ARIA tablist with arrow-key navigation.
 */
export default function ProjectExplorer({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const p = projects[active];
  const frame = FRAMES[p.slug] ?? { vw: 1440, vh: 900 };

  const select = (i: number, focus = false) => {
    const n = (i + projects.length) % projects.length;
    setActive(n);
    if (focus) tabs.current[n]?.focus();
  };

  const onKey = (e: KeyboardEvent) => {
    const keys: Record<string, () => void> = {
      ArrowDown: () => select(active + 1, true),
      ArrowRight: () => select(active + 1, true),
      ArrowUp: () => select(active - 1, true),
      ArrowLeft: () => select(active - 1, true),
      Home: () => select(0, true),
      End: () => select(projects.length - 1, true),
    };
    if (keys[e.key]) {
      e.preventDefault();
      keys[e.key]();
    }
  };

  return (
    <div className="explorer" data-tone="dark">
      <div className="ex-inner">
        <div className="ex-index" data-reveal>
          <p className="mono ex-label">
            Projects <span>{String(projects.length).padStart(2, "0")}</span>
          </p>
          <div className="ex-tabs" role="tablist" aria-label="Projects" aria-orientation="vertical" onKeyDown={onKey}>
            {projects.map((proj, i) => (
              <button
                key={proj.slug}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                role="tab"
                id={`tab-${proj.slug}`}
                aria-selected={i === active}
                aria-controls={`panel-${proj.slug}`}
                tabIndex={i === active ? 0 : -1}
                className={`ex-tab ${i === active ? "is-active" : ""}`}
                onClick={() => select(i)}
              >
                <span className="mono ex-tab-idx">{proj.index}</span>
                <span className="ex-tab-name">{proj.name}</span>
                <span className="mono ex-tab-kind">{proj.kind}</span>
              </button>
            ))}
          </div>
          <p className="mono ex-hint">Select a project to preview it.</p>
        </div>

        <div className="ex-stage" role="tabpanel" id={`panel-${p.slug}`} aria-labelledby={`tab-${p.slug}`} key={p.slug}>
          <div className={`ex-visual ex-visual-${frame.device ?? "browser"}`}>
            <LivePreview
              url={p.live}
              title={p.name}
              vw={frame.vw}
              vh={frame.vh}
              device={frame.device}
              shots={p.shots}
              autoload={!p.shots?.length}
              noFrame={p.noFrame}
            />
            {p.slug === "apa-shield" && (
              <figure className="ex-phone">
                <Image src="/projects/apa-shield-phone.webp" alt="APA Shield on a phone-sized screen" width={780} height={1688} sizes="170px" />
              </figure>
            )}
          </div>
          <div className="ex-copy">
            <header className="proj-title">
              <span className="mono proj-idx">
                {p.index} — {p.kind}
              </span>
              <h3>{p.name}</h3>
            </header>
            <p className="proj-summary">{p.summary}</p>
            <Links p={p} />
          </div>
          <Facts p={p} />
        </div>
      </div>
    </div>
  );
}
