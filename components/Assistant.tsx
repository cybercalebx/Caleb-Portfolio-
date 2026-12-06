"use client";

import { useEffect, useRef, useState } from "react";
import { PERSON } from "@/lib/content";

/** The small rule-based FAQ assistant from the previous site, rebuilt as a component. */
const RULES: { k: string[]; a: string }[] = [
  { k: ["apa", "shield"], a: "APA Shield checks an email address for breach exposure and audits a domain’s email security (SPF, DKIM, DMARC, SSL). It is an MVP: results are currently generated in the browser while real data sources are connected. See Work → 01." },
  { k: ["project", "work", "built", "portfolio"], a: "Projects include APA Shield, Umuco Luxury, APA Security Lab, Prime Ledger and Veyra Estates. Each one has a live preview in the Work section." },
  { k: ["automation", "workflow", "ai"], a: "Caleb works on automation as part of the marketing team at Automation Prime Africa and builds practical flows such as WhatsApp ordering and contact pipelines. The Automation section shows how a workflow runs." },
  { k: ["security", "cyber", "soc", "virustotal", "kali", "wazuh", "suricata", "nmap", "burp", "metasploit", "wireshark"], a: "Caleb practises SOC analysis, vulnerability assessment, monitoring and threat analysis with tools like Wazuh, VirusTotal, Wireshark, Nmap, Burp Suite, Metasploit and Suricata on Kali Linux lab environments." },
  { k: ["cert", "education", "academy", "course", "google", "study"], a: "Caleb completed a four-month cybersecurity programme at TS Academy (certified August 2026) and Google’s Foundations of Cybersecurity and Play It Safe courses." },
  { k: ["report", "audit"], a: "The Botium Toys security audit report is in the Cybersecurity section, with a PDF download." },
  { k: ["cv", "resume"], a: "You can download Caleb’s CV from the CV button in the menu or the Credentials section." },
  { k: ["contact", "hire", "email", "reach", "whatsapp", "available", "rate", "price"], a: `You can reach Caleb at ${PERSON.email}, on WhatsApp, or with the contact form at the bottom of the page.` },
  { k: ["linkedin"], a: `LinkedIn: ${PERSON.linkedin}` },
  { k: ["github"], a: `GitHub: ${PERSON.github}` },
  { k: ["hello", "hi", "hey"], a: "Hi! I’m a simple FAQ assistant. Ask about projects, automation, security, certificates or how to get in touch." },
];

const SUGGESTIONS = ["Projects", "APA Shield", "Certificates", "Contact"];

function reply(msg: string) {
  const m = msg.toLowerCase();
  for (const r of RULES) if (r.k.some((k) => m.includes(k))) return r.a;
  return "I’m a simple FAQ assistant, so I may not know that one. Try asking about projects, security, automation or contact details, or message Caleb directly on WhatsApp.";
}

type Msg = { from: "bot" | "you"; text: string };

export default function Assistant() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([{ from: "bot", text: "Hi. Ask me about Caleb’s work, skills or how to get in touch." }]);
  const [input, setInput] = useState("");
  const list = useRef<HTMLOListElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    list.current?.scrollTo({ top: list.current.scrollHeight });
  }, [msgs]);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const ask = (text: string) => {
    const t = text.trim();
    if (!t) return;
    setMsgs((m) => [...m, { from: "you", text: t }, { from: "bot", text: reply(t) }]);
    setInput("");
  };

  return (
    <div className={`asst ${open ? "is-open" : ""}`}>
      {open && (
        <div className="asst-panel" role="dialog" aria-label="FAQ assistant">
          <div className="asst-head mono">
            <span>
              <i className="live-dot" aria-hidden="true" /> faq assistant
            </span>
            <button onClick={() => setOpen(false)} aria-label="Close assistant">
              ×
            </button>
          </div>
          <ol className="asst-msgs" ref={list} aria-live="polite">
            {msgs.map((m, i) => (
              <li key={i} className={`m-${m.from}`}>
                {m.text}
              </li>
            ))}
          </ol>
          <div className="asst-sugg">
            {SUGGESTIONS.map((s) => (
              <button key={s} className="mono" onClick={() => ask(s)}>
                {s}
              </button>
            ))}
          </div>
          <form
            className="asst-form"
            onSubmit={(e) => {
              e.preventDefault();
              ask(input);
            }}
          >
            <input ref={inputRef} value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask a question…" aria-label="Your question" maxLength={300} />
            <button type="submit" className="mono">
              send
            </button>
          </form>
          <a className="asst-wa mono" href={PERSON.whatsapp} target="_blank" rel="noopener noreferrer">
            Message Caleb on WhatsApp ↗
          </a>
        </div>
      )}
      <button className="asst-toggle" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-label={open ? "Close FAQ assistant" : "Open FAQ assistant"}>
        <span className="mono">{open ? "close" : "ask"}</span>
        <i aria-hidden="true" />
      </button>
    </div>
  );
}
