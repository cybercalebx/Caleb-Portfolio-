"use client";

import { useState } from "react";
import { PERSON } from "@/lib/content";

type Status = { kind: "idle" | "sending" | "ok" | "error"; msg?: string };

export default function Contact() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    if (process.env.NEXT_PUBLIC_STATIC_PREVIEW) {
      setStatus({ kind: "error", msg: "This is a static preview, so messages can’t be sent from here. The form works on the live site." });
      return;
    }
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fd.get("name"),
          email: fd.get("email"),
          subject: fd.get("subject"),
          message: fd.get("message"),
          botcheck: fd.get("botcheck"), // honeypot
        }),
      });
      if (res.ok) {
        setStatus({ kind: "ok", msg: "Message sent. Thank you, I will get back to you soon." });
        form.reset();
      } else {
        const json = (await res.json().catch(() => ({}))) as { error?: string };
        setStatus({ kind: "error", msg: json.error || "The message could not be sent. Please email me directly." });
      }
    } catch {
      setStatus({ kind: "error", msg: "The message could not be sent. Please email me directly." });
    }
  }

  return (
    <section id="contact" className="contact" data-tone="dark" aria-labelledby="contact-title">
      <div className="contact-grid">
        <div className="contact-lead">
          <p className="kicker mono" data-reveal>
            <span>06</span> Contact
          </p>
          <h2 id="contact-title" className="display contact-title" data-reveal>
            Let’s
            <br />
            connect.
          </h2>
          <p className="contact-intro" data-reveal>
            Open to cybersecurity and automation opportunities, web projects, collaborations and security assessments.
          </p>
          <ul className="channels" data-reveal>
            <li>
              <span className="mono">email</span>
              <a href={`mailto:${PERSON.email}`}>{PERSON.email}</a>
            </li>
            <li>
              <span className="mono">whatsapp</span>
              <a href={PERSON.whatsapp} target="_blank" rel="noopener noreferrer">
                {PERSON.whatsappDisplay}
              </a>
            </li>
            <li>
              <span className="mono">linkedin</span>
              <a href={PERSON.linkedin} target="_blank" rel="noopener noreferrer">
                caleb-andrew-omojowo
              </a>
            </li>
            <li>
              <span className="mono">github</span>
              <a href={PERSON.github} target="_blank" rel="noopener noreferrer">
                cybercalebx
              </a>
            </li>
          </ul>
        </div>

        <form className="cform" onSubmit={onSubmit} data-reveal noValidate={false}>
          <div className="cform-head mono">
            <span>new_message</span>
            <span>→ {PERSON.email.toLowerCase()}</span>
          </div>
          <div className="field-row">
            <label className="field">
              <span className="mono">name</span>
              <input name="name" required maxLength={120} autoComplete="name" />
            </label>
            <label className="field">
              <span className="mono">email</span>
              <input name="email" type="email" required maxLength={200} autoComplete="email" />
            </label>
          </div>
          <label className="field">
            <span className="mono">subject</span>
            <input name="subject" maxLength={200} />
          </label>
          <label className="field">
            <span className="mono">message</span>
            <textarea name="message" required rows={5} maxLength={5000} />
          </label>
          <label className="hp" aria-hidden="true">
            Leave this field empty
            <input name="botcheck" type="text" tabIndex={-1} autoComplete="new-password" data-lpignore="true" data-1p-ignore />
          </label>
          <div className="cform-foot">
            <button className="btn btn-lime" type="submit" disabled={status.kind === "sending"}>
              {status.kind === "sending" ? "Sending…" : "Send message"}
            </button>
            <p className={`cform-status mono is-${status.kind}`} role="status" aria-live="polite">
              {status.msg}
            </p>
          </div>
        </form>
      </div>

      <footer className="foot mono">
        <span>© {new Date().getFullYear()} {PERSON.name}</span>
        <span>Built by hand with Next.js. No trackers.</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </section>
  );
}
