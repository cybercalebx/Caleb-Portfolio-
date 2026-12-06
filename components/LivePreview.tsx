"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Shot } from "@/lib/content";

type Props = {
  url: string;
  title: string;
  /** The virtual viewport the site is rendered at before being scaled to fit. */
  vw?: number;
  vh?: number;
  device?: "browser" | "phone";
  shots?: Shot[];
  /** Load the live site automatically when it scrolls near (desktop only). */
  autoload?: boolean;
  priority?: boolean;
  /** The site refuses framing: never load it in an iframe, link out instead. */
  noFrame?: boolean;
};

/**
 * A real, scaled-down view of a live website inside a device frame.
 * The iframe only loads when needed, never steals scroll (pointer events are off
 * until the visitor chooses to interact) and always offers a direct link out.
 */
export default function LivePreview({ url, title, vw = 1440, vh = 900, device = "browser", shots = [], autoload = true, priority = false, noFrame = false }: Props) {
  const host = url.replace(/^https?:\/\//, "").replace(/\/$/, "");
  const tabs = [...shots.map((s) => s.label), ...(noFrame ? [] : ["Live"])];
  const [tab, setTab] = useState(shots.length ? 0 : tabs.length - 1);
  const [load, setLoad] = useState(false);
  const [ready, setReady] = useState(false);
  const [interact, setInteract] = useState(false);
  const [scale, setScale] = useState(0.4);
  const box = useRef<HTMLDivElement>(null);
  const isLive = !noFrame && tab === tabs.length - 1;

  // fit the virtual viewport to the frame width
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setScale(e.contentRect.width / vw));
    ro.observe(el);
    return () => ro.disconnect();
  }, [vw]);

  // lazy autoload on capable screens
  useEffect(() => {
    if (!autoload || !isLive || load || process.env.NEXT_PUBLIC_STATIC_PREVIEW) return;
    const el = box.current;
    if (!el) return;
    const capable = window.matchMedia("(min-width: 1024px) and (pointer: fine)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!capable || saveData) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setLoad(true);
          io.disconnect();
        }
      },
      { rootMargin: "300px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [autoload, isLive, load]);

  useEffect(() => {
    if (!interact) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setInteract(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [interact]);

  const shot = !isLive ? shots[tab] : null;

  return (
    <div className={`lp lp-${device} ${interact ? "is-interactive" : ""}`} onMouseLeave={() => setInteract(false)}>
      <div className="lp-bar">
        {device === "browser" && (
          <span className="lp-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        )}
        <span className="lp-url mono">
          <span className="lp-lock" aria-hidden="true">
            ●
          </span>
          {host}
        </span>
        <a className="lp-out mono" href={url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${title} in a new tab`}>
          open ↗
        </a>
      </div>

      <div className="lp-view" ref={box} style={{ aspectRatio: `${vw} / ${vh}` }}>
        {shot && (
          <Image
            src={shot.src}
            alt={shot.alt}
            width={shot.width}
            height={shot.height}
            sizes="(min-width: 1024px) 60vw, 100vw"
            className="lp-img"
            priority={priority}
          />
        )}

        {noFrame && !shots.length && (
          <div className="lp-wait">
            <span className="mono lp-wait-host">{host}</span>
            <a className="btn btn-small" href={url} target="_blank" rel="noopener noreferrer">
              Open the live site ↗
            </a>
          </div>
        )}

        {isLive && (
          <>
            {load && (
              <iframe
                src={url}
                title={`Live preview of ${title}`}
                loading="lazy"
                referrerPolicy="no-referrer"
                sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
                onLoad={() => setReady(true)}
                tabIndex={interact ? 0 : -1}
                style={{
                  width: vw,
                  height: vh,
                  transform: `scale(${scale})`,
                  pointerEvents: interact ? "auto" : "none",
                }}
              />
            )}
            {!ready && (
              <div className="lp-wait">
                <span className="mono lp-wait-host">{host}</span>
                {process.env.NEXT_PUBLIC_STATIC_PREVIEW ? (
                  <span className="mono lp-wait-t" style={{ animation: "none", textAlign: "center", padding: "0 16px" }}>
                    Live preview runs on the deployed site. Use “open ↗”.
                  </span>
                ) : load ? (
                  <span className="mono lp-wait-t">connecting…</span>
                ) : (
                  <button className="btn btn-small" onClick={() => setLoad(true)}>
                    Load live preview
                  </button>
                )}
              </div>
            )}
            {ready && !interact && (
              <button className="lp-shield" onClick={() => setInteract(true)} aria-label={`Interact with the live ${title} preview`}>
                <span className="mono">Click to interact</span>
              </button>
            )}
          </>
        )}
      </div>

      {tabs.length > 1 && (
        <div className="lp-tabs mono" role="tablist" aria-label={`${title} views`}>
          {tabs.map((t, i) => (
            <button key={t} role="tab" aria-selected={tab === i} className={tab === i ? "is-active" : ""} onClick={() => setTab(i)}>
              {!noFrame && i === tabs.length - 1 ? <span className="live-dot" aria-hidden="true" /> : null}
              {t}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
