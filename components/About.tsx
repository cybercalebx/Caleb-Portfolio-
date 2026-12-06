import Image from "next/image";
import { CAPABILITIES, CREDENTIALS, CV_URL, PERSON, TIMELINE } from "@/lib/content";

export function About() {
  return (
    <section id="about" className="about" data-tone="light" aria-labelledby="about-title">
      <div className="about-grid">
        <div className="about-lead">
          <p className="kicker mono" data-reveal>
            <span>04</span> About
          </p>
          <h2 id="about-title" className="display about-name" data-reveal>
            Caleb Andrew
            <br />
            Omojowo
          </h2>
          <p className="mono about-pos" data-reveal>
            Automation · Cybersecurity · Web development — {PERSON.location}
          </p>
        </div>
        <div className="about-copy">
          <p className="about-big" data-reveal>
            I am interested in the place where systems get smarter and where they get attacked, because it is usually the same place.
          </p>
          <p data-reveal>
            I work across automation, cybersecurity and software development. On the automation side, I am part of the marketing team at Automation
            Prime Africa, helping businesses understand what AI-powered automation can do for them, and I build small, practical flows of my own.
          </p>
          <p data-reveal>
            On the security side, I have completed a four-month cybersecurity programme at TS Academy and Google’s cybersecurity coursework, and I keep
            practising in labs: scanning, testing, detecting and writing up what I find. I build the tools I wish I had, like APA Shield, and I ship
            the websites to put them in front of people.
          </p>
        </div>
      </div>

      <div className="caps" data-reveal>
        {CAPABILITIES.map((c) => (
          <div key={c.area} className={`cap ${c.primary ? "is-primary" : ""}`}>
            <div className="cap-head">
              <h3>{c.area}</h3>
              <span className="mono">{c.primary ? "primary" : "additional"}</span>
            </div>
            <ul className="mono">
              {c.items.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="timeline">
        <p className="kicker mono" data-reveal>
          <span>04.b</span> Experience &amp; learning
        </p>
        <ol>
          {TIMELINE.map((t) => (
            <li key={t.title} data-reveal>
              <span className="mono tl-when">{t.when}</span>
              <div className="tl-main">
                <h3>{t.title}</h3>
                <span className="tl-org">{t.org}</span>
              </div>
              <p>{t.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Credentials() {
  return (
    <section id="credentials" className="creds" data-tone="light" aria-labelledby="creds-title">
      <div className="section-head section-head-row">
        <div>
          <p className="kicker mono" data-reveal>
            <span>05</span> Credentials
          </p>
          <h2 id="creds-title" className="display" data-reveal>
            Certified, and still studying.
          </h2>
        </div>
        <div className="cv-slot" data-reveal>
          <span className="mono cv-label">Curriculum vitae</span>
          {CV_URL ? (
            <a className="btn btn-dark" href={CV_URL} download>
              Download CV <span aria-hidden="true">↓</span>
            </a>
          ) : (
            <>
              <p className="cv-pending">My CV is being finalised and will be available to download here shortly.</p>
              <a className="btn btn-line-dark" href={`mailto:${PERSON.email}?subject=CV%20request`}>
                Request a copy by email
              </a>
            </>
          )}
        </div>
      </div>

      <ul className="cert-list">
        {CREDENTIALS.map((c, i) => (
          <li key={c.title} className={`cert ${i === 0 ? "cert-main" : ""}`} data-reveal>
            <a href={c.view} target="_blank" rel="noopener" className="cert-img reveal-frame" aria-label={`View certificate: ${c.title}`}>
              <Image src={c.image.src} alt={c.image.alt} width={c.image.width} height={c.image.height} sizes={i === 0 ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, 100vw"} />
            </a>
            <div className="cert-meta">
              <span className="mono cert-issuer">{c.issuer}</span>
              <h3>{c.title}</h3>
              <dl className="mono">
                <div>
                  <dt>issued</dt>
                  <dd>{c.date}</dd>
                </div>
                {c.id && (
                  <div>
                    <dt>credential</dt>
                    <dd>{c.id}</dd>
                  </div>
                )}
              </dl>
              <div className="cert-links mono">
                <a href={c.view} target="_blank" rel="noopener">
                  view ↗
                </a>
                {c.verify && (
                  <a href={c.verify} target="_blank" rel="noopener noreferrer">
                    verify on coursera ↗
                  </a>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
