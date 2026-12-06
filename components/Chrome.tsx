"use client";

import { useEffect, useRef, useState } from "react";
import { CV_URL, NAV, PERSON } from "@/lib/content";

/**
 * Site chrome: navigation, mobile menu, the signal rail (scroll progress with
 * section markers) and the reveal observer used by [data-reveal] elements.
 * The nav and rail switch tone depending on whether a dark or light section is beneath them.
 */
export default function Chrome() {
  const [tone, setTone] = useState<"dark" | "light">("dark");
  const [active, setActive] = useState<string>("");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const fillRef = useRef<HTMLDivElement>(null);

  // tone + active section
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-tone]"));
    const probe = () => {
      const y = 36; // just under the nav bar
      let current: HTMLElement | null = null;
      for (const s of sections) {
        const r = s.getBoundingClientRect();
        if (r.top <= y && r.bottom > y) current = s;
      }
      if (current) {
        setTone((current.dataset.tone as "dark" | "light") || "dark");
        setActive(current.closest<HTMLElement>("section[id]")?.id || "");
      }
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (fillRef.current) fillRef.current.style.transform = `scaleY(${max > 0 ? window.scrollY / max : 0})`;
      setScrolled(window.scrollY > 24);
    };
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        probe();
        ticking = false;
      });
    };
    probe();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // reveal-on-enter for any [data-reveal]
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.05 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // lock scroll + close on Escape when the mobile menu is open
  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header className={`nav tone-${tone} ${scrolled ? "is-scrolled" : ""}`}>
        <a href="#top" className="nav-brand" aria-label={`${PERSON.name}, back to top`}>
          <span className="nav-mark" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="nav-name">
            Caleb Andrew Omojowo
            <small>Automation × Cybersecurity</small>
          </span>
        </a>
        <nav className="nav-links" aria-label="Sections">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} className={active === n.id ? "is-active" : ""} aria-current={active === n.id ? "true" : undefined}>
              <span className="nav-idx">{n.index}</span>
              {n.label}
            </a>
          ))}
        </nav>
        <div className="nav-right">
          {CV_URL ? (
            <a className="nav-cv" href={CV_URL} download="Caleb_Andrew_Omojowo_CV.pdf">
              CV ↓
            </a>
          ) : (
            <a className="nav-cv is-pending" href="#credentials" title="CV coming soon">
              CV <em>soon</em>
            </a>
          )}
          <a className="nav-talk" href="#contact">
            Let’s connect
          </a>
          <button
            className="nav-burger"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <div id="mobile-menu" className={`mmenu ${open ? "is-open" : ""}`} hidden={!open}>
        <nav aria-label="Mobile sections">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} onClick={() => setOpen(false)}>
              <span>{n.index}</span>
              {n.label}
            </a>
          ))}
        </nav>
        <div className="mmenu-foot">
          {CV_URL && (
            <a href={CV_URL} download="Caleb_Andrew_Omojowo_CV.pdf">
              Download CV ↓
            </a>
          )}
          <a href={`mailto:${PERSON.email}`}>{PERSON.email}</a>
          <a href={PERSON.whatsapp} target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
          <a href={PERSON.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href={PERSON.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </div>
      </div>

      <div className={`rail tone-${tone}`} aria-hidden="true">
        <div className="rail-fill" ref={fillRef} />
        <div className="rail-label">{NAV.find((n) => n.id === active)?.index ?? "00"}</div>
      </div>
    </>
  );
}
