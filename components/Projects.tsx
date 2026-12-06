import Image from "next/image";
import LivePreview from "./LivePreview";
import { ARCHIVE, PROJECTS, type Project } from "@/lib/content";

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

function Facts({ p, cols = 3 }: { p: Project; cols?: 2 | 3 }) {
  return (
    <dl className={`facts facts-${cols}`}>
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

function Title({ p, as: Tag = "h3" }: { p: Project; as?: "h3" }) {
  return (
    <header className="proj-title">
      <span className="mono proj-idx">
        {p.index} — {p.kind}
      </span>
      <Tag>{p.name}</Tag>
    </header>
  );
}

export default function Projects() {
  const { shield, umuco, lab, ledger, veyra } = PROJECTS;
  return (
    <section id="work" className="work" data-tone="light" aria-labelledby="work-title">
      <div className="section-head">
        <p className="kicker mono" data-reveal>
          <span>03</span> Selected work
        </p>
        <h2 id="work-title" className="display" data-reveal>
          Built, shipped and live on the web.
        </h2>
        <p className="section-intro" data-reveal>
          Security tools, training environments and commercial websites. Every preview below is the real site, running live, or a screenshot taken from
          the running project.
        </p>
      </div>

      {/* 01 — APA Shield: dark feature */}
      <article className="proj proj-feature" data-tone="dark" aria-labelledby="p-shield">
        <div className="feature-grid">
          <div className="feature-visual reveal-frame" data-reveal>
            <LivePreview url={shield.live} title={shield.name} shots={shield.shots} autoload={false} />
            <figure className="feature-phone">
              <Image src="/projects/apa-shield-mobile.webp" alt="APA Shield on a phone-sized screen" width={780} height={1688} sizes="180px" />
            </figure>
          </div>
          <div className="feature-copy">
            <header className="proj-title" data-reveal>
              <span className="mono proj-idx">
                {shield.index} — {shield.kind}
              </span>
              <h3 id="p-shield">{shield.name}</h3>
            </header>
            <p className="proj-summary" data-reveal>
              {shield.summary}
            </p>
            <div data-reveal>
              <Links p={shield} />
            </div>
          </div>
        </div>
        <div data-reveal>
          <Facts p={shield} />
        </div>
      </article>

      {/* 02 — Umuco Luxury: editorial split with live phone preview */}
      <article className="proj proj-split" aria-labelledby="p-umuco">
        <div className="split-copy">
          <div data-reveal>
            <Title p={umuco} />
          </div>
          <p className="proj-summary" data-reveal>
            {umuco.summary}
          </p>
          <div data-reveal>
            <Facts p={umuco} cols={2} />
          </div>
          <div data-reveal>
            <Links p={umuco} />
          </div>
        </div>
        <div className="split-visual reveal-frame" data-reveal>
          <span className="split-numeral" aria-hidden="true">
            02
          </span>
          <LivePreview url={umuco.live} title={umuco.name} device="phone" vw={390} vh={780} />
          <p className="mono split-caption">Live, phone width. Product pages order through WhatsApp.</p>
        </div>
      </article>

      {/* 03 + 04 — paired security environments */}
      <div className="proj-pair">
        <div className="pair-head" data-reveal>
          <p className="kicker mono">
            <span>03 + 04</span> Security environments
          </p>
          <p className="pair-intro">
            Two applications on the security side of my work: one for watching systems, one for practising on them safely.
          </p>
        </div>
        {[lab, ledger].map((p) => (
          <article key={p.slug} className="pair-item" aria-labelledby={`p-${p.slug}`}>
            <div className="reveal-frame" data-reveal>
              <LivePreview url={p.live} title={p.name} vw={1280} vh={860} />
            </div>
            <header className="proj-title" data-reveal>
              <span className="mono proj-idx">
                {p.index} — {p.kind}
              </span>
              <h3 id={`p-${p.slug}`}>{p.name}</h3>
            </header>
            <p className="proj-summary" data-reveal>
              {p.summary}
            </p>
            <div data-reveal>
              <Facts p={p} cols={2} />
            </div>
            <div data-reveal>
              <Links p={p} />
            </div>
          </article>
        ))}
      </div>

      {/* 05 — Veyra Estates: cinematic band */}
      <article className="proj proj-cinema" data-tone="dark" aria-labelledby="p-veyra">
        <div className="cinema-top">
          <header className="proj-title" data-reveal>
            <span className="mono proj-idx">
              {veyra.index} — {veyra.kind}
            </span>
            <h3 id="p-veyra">{veyra.name}</h3>
          </header>
          <p className="proj-summary cinema-quote" data-reveal>
            {veyra.summary}
          </p>
        </div>
        <div className="cinema-frame reveal-frame" data-reveal>
          <LivePreview url={veyra.live} title={veyra.name} vw={1600} vh={900} />
        </div>
        <div className="cinema-foot" data-reveal>
          <Facts p={veyra} />
          <Links p={veyra} />
        </div>
      </article>

      {/* archive */}
      <div className="archive">
        <p className="kicker mono" data-reveal>
          <span>03.b</span> Earlier work
        </p>
        <ul>
          {ARCHIVE.map((a) => (
            <li key={a.name} data-reveal>
              <span className="arch-name">{a.name}</span>
              <span className="mono arch-kind">{a.kind}</span>
              <span className="arch-body">{a.body}</span>
              <span className="arch-links mono">
                <a href={a.live} target="_blank" rel="noopener noreferrer">
                  live ↗
                </a>
                <a href={a.github} target="_blank" rel="noopener noreferrer">
                  github ↗
                </a>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
