"use client";

import { useEffect, useRef } from "react";

/**
 * FIG.01 — a small, honest simulation of a living system.
 * Requests enter on the left, pass through automation stages, cross a security
 * perimeter where every packet is inspected, and leave as outputs on the right.
 * Some packets fail inspection and are blocked; the event is reported to a log node.
 * Nothing here is live data; the counters are counts of this simulation only.
 */

type Kind = "source" | "process" | "sentinel" | "sink" | "log";
type Node = { id: number; x: number; y: number; kind: Kind; label: string; col: number; pulse: number; flag: number };
type Pt = { x: number; y: number };
type Edge = { a: number; b: number; pts: Pt[]; len: number; dashed?: boolean };
type Packet = {
  path: number[]; // node ids
  seg: number; // index of the current edge in path
  d: number; // distance travelled along the current edge
  speed: number;
  bad: boolean;
  state: "move" | "inspect" | "blocked" | "report" | "done";
  t: number; // timer for inspect / blocked
  hist: Pt[];
};

export type NetStats = { routed: number; inspected: number; blocked: number };

const LIME = "198,244,50";
const PAPER = "238,237,230";
const ALERT = "255,90,54";

function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function polyLen(pts: Pt[]) {
  let l = 0;
  for (let i = 1; i < pts.length; i++) l += Math.abs(pts[i].x - pts[i - 1].x) + Math.abs(pts[i].y - pts[i - 1].y);
  return l;
}

function pointAt(pts: Pt[], d: number): Pt {
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1];
    const b = pts[i];
    const l = Math.abs(b.x - a.x) + Math.abs(b.y - a.y);
    if (d <= l) {
      const t = l === 0 ? 0 : d / l;
      return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t };
    }
    d -= l;
  }
  return pts[pts.length - 1];
}

const LABELS: Record<Kind, string[]> = {
  source: ["form", "email", "webhook", "whatsapp"],
  process: ["validate", "parse", "enrich", "classify", "decide", "queue"],
  sentinel: ["inspect/ids", "inspect/auth", "inspect/waf"],
  sink: ["crm", "notify", "report"],
  log: ["siem"],
};

export default function HeroNetwork({
  onStats,
  layout = "wide",
}: {
  onStats?: (s: NetStats) => void;
  layout?: "wide" | "compact";
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const statsCb = useRef(onStats);
  statsCb.current = onStats;

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let dpr = 1;
    let nodes: Node[] = [];
    let edges: Edge[] = [];
    let out: Map<number, Edge[]> = new Map();
    let packets: Packet[] = [];
    let bg: HTMLCanvasElement | null = null;
    const stats: NetStats = { routed: 0, inspected: 0, blocked: 0 };
    const pointer = { x: -9999, y: -9999 };
    let raf = 0;
    let running = false;
    let last = 0;
    let spawnT = 0;
    let statT = 0;

    const build = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);

      const rnd = mulberry32(7);
      const compact = layout === "compact" || window.innerWidth < 1024;
      const cell = compact ? 28 : 40;
      const snap = (v: number) => Math.round(v / cell) * cell;
      const x0 = compact ? 24 : Math.max(w * 0.55, 620);
      const x1 = w - (compact ? 24 : 64);
      const y0 = compact ? 36 : h * 0.17;
      const y1 = compact ? h - 36 : h * 0.62;
      const cols = [0, 0.22, 0.44, 0.66, 0.9];
      const counts = [4, 3, 3, 3, 3];
      const kinds: Kind[] = ["source", "process", "process", "sentinel", "sink"];

      nodes = [];
      let pIndex = 0;
      cols.forEach((c, ci) => {
        const n = counts[ci];
        const x = snap(x0 + (x1 - x0) * c);
        const band = (y1 - y0) / n;
        for (let i = 0; i < n; i++) {
          const kind = kinds[ci];
          const y = snap(y0 + band * i + band * (0.25 + rnd() * 0.5));
          const label = kind === "process" ? LABELS.process[pIndex++] : LABELS[kind][i];
          nodes.push({ id: nodes.length, x, y, kind, label, col: ci, pulse: 0, flag: 0 });
        }
      });
      // log node, top right
      nodes.push({ id: nodes.length, x: snap(x0 + (x1 - x0) * 0.9), y: snap(y0 - (compact ? 0 : cell * 1.5)) || cell, kind: "log", label: "siem", col: 5, pulse: 0, flag: 0 });

      // edges: each node connects to 2 nodes in the next column
      edges = [];
      out = new Map();
      const byCol = (c: number) => nodes.filter((n) => n.col === c);
      const route = (a: Node, b: Node, bias: number): Pt[] => {
        const mx = snap(a.x + (b.x - a.x) * (0.5 + bias));
        return [
          { x: a.x, y: a.y },
          { x: mx, y: a.y },
          { x: mx, y: b.y },
          { x: b.x, y: b.y },
        ];
      };
      for (let c = 0; c < 4; c++) {
        const A = byCol(c);
        const B = byCol(c + 1);
        A.forEach((a, i) => {
          const targets = new Set<number>([Math.min(B.length - 1, Math.floor((i / A.length) * B.length)), Math.floor(rnd() * B.length)]);
          targets.forEach((ti) => {
            const b = B[ti];
            const pts = route(a, b, (rnd() - 0.5) * 0.3);
            const e = { a: a.id, b: b.id, pts, len: polyLen(pts) };
            edges.push(e);
            out.set(a.id, [...(out.get(a.id) || []), e]);
          });
        });
      }
      const log = nodes[nodes.length - 1];
      byCol(3).forEach((s) => {
        const pts = [
          { x: s.x, y: s.y },
          { x: s.x, y: log.y },
          { x: log.x, y: log.y },
        ];
        const e = { a: s.id, b: log.id, pts, len: polyLen(pts), dashed: true };
        edges.push(e);
      });

      // pre-render grid + edges
      bg = document.createElement("canvas");
      bg.width = canvas.width;
      bg.height = canvas.height;
      const g = bg.getContext("2d");
      if (g) {
        g.scale(dpr, dpr);
        g.fillStyle = `rgba(${PAPER},0.07)`;
        for (let x = (compact ? 24 : x0) % cell; x < w; x += cell) {
          for (let y = cell / 2; y < h; y += cell) g.fillRect(x - 0.5, y - 0.5, 1, 1);
        }
        g.lineWidth = 1;
        edges.forEach((e) => {
          g.strokeStyle = e.dashed ? `rgba(${ALERT},0.22)` : `rgba(${PAPER},0.13)`;
          g.setLineDash(e.dashed ? [3, 4] : []);
          g.beginPath();
          e.pts.forEach((p, i) => (i ? g.lineTo(p.x + 0.5, p.y + 0.5) : g.moveTo(p.x + 0.5, p.y + 0.5)));
          g.stroke();
        });
        g.setLineDash([]);
        // perimeter line through the sentinels
        const sx = byCol(3)[0]?.x ?? 0;
        g.strokeStyle = `rgba(${PAPER},0.08)`;
        g.setLineDash([2, 6]);
        g.beginPath();
        g.moveTo(sx + 0.5, compact ? 8 : y0 - cell);
        g.lineTo(sx + 0.5, compact ? h - 8 : y1 + cell);
        g.stroke();
        g.setLineDash([]);
        g.font = `10px ${getComputedStyle(document.body).getPropertyValue("--font-mono") || "monospace"}`;
        g.fillStyle = `rgba(${PAPER},0.32)`;
        if (!compact) g.fillText("PERIMETER", sx + 8, y1 + cell - 4);
      }

      packets = [];
      if (reduce) seedStatic();
    };

    const pickPath = (): number[] => {
      const sources = nodes.filter((n) => n.kind === "source");
      let cur = sources[Math.floor(Math.random() * sources.length)];
      const path = [cur.id];
      while (cur.kind !== "sink") {
        const opts = (out.get(cur.id) || []).filter((e) => nodes[e.b].kind !== "log");
        if (!opts.length) break;
        const e = opts[Math.floor(Math.random() * opts.length)];
        cur = nodes[e.b];
        path.push(cur.id);
      }
      return path;
    };

    const edgeBetween = (a: number, b: number) => edges.find((e) => e.a === a && e.b === b);

    const spawn = () => {
      packets.push({
        path: pickPath(),
        seg: 0,
        d: 0,
        speed: 70 + Math.random() * 50,
        bad: Math.random() < 0.14,
        state: "move",
        t: 0,
        hist: [],
      });
    };

    const seedStatic = () => {
      for (let i = 0; i < 10; i++) {
        spawn();
        const p = packets[packets.length - 1];
        p.seg = Math.floor(Math.random() * (p.path.length - 1));
        const e = edgeBetween(p.path[p.seg], p.path[p.seg + 1]);
        p.d = e ? Math.random() * e.len : 0;
      }
    };

    const step = (dt: number) => {
      spawnT -= dt;
      if (spawnT <= 0 && packets.length < 26) {
        spawn();
        spawnT = 0.28 + Math.random() * 0.45;
      }
      nodes.forEach((n) => {
        n.pulse = Math.max(0, n.pulse - dt * 1.6);
        n.flag = Math.max(0, n.flag - dt * 0.8);
      });
      for (const p of packets) {
        if (p.state === "inspect") {
          p.t -= dt;
          if (p.t <= 0) {
            const s = nodes[p.path[p.seg + 1]];
            stats.inspected++;
            if (p.bad) {
              p.state = "blocked";
              p.t = 0.9;
              s.flag = 1;
              stats.blocked++;
            } else {
              p.state = "move";
              p.seg++;
              p.d = 0;
            }
          }
          continue;
        }
        if (p.state === "blocked") {
          p.t -= dt;
          if (p.t <= 0) {
            // report to the log node
            const s = p.path[p.seg + 1];
            const log = nodes[nodes.length - 1].id;
            p.path = [s, log];
            p.seg = 0;
            p.d = 0;
            p.state = "report";
            p.speed = 160;
          }
          continue;
        }
        const e = edgeBetween(p.path[p.seg], p.path[p.seg + 1]);
        if (!e) {
          p.state = "done";
          continue;
        }
        p.d += p.speed * dt;
        const pos = pointAt(e.pts, Math.min(p.d, e.len));
        p.hist.push(pos);
        if (p.hist.length > 7) p.hist.shift();
        if (p.d >= e.len) {
          const target = nodes[e.b];
          target.pulse = 1;
          if (p.state === "report") {
            p.state = "done";
            continue;
          }
          if (target.kind === "sentinel") {
            p.state = "inspect";
            p.t = 0.28;
            p.d = e.len;
          } else if (target.kind === "sink") {
            stats.routed++;
            p.state = "done";
          } else {
            p.seg++;
            p.d = 0;
          }
        }
      }
      packets = packets.filter((p) => p.state !== "done");
    };

    const draw = (time: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      if (bg) ctx.drawImage(bg, 0, 0, w, h);
      const mono = getComputedStyle(document.body).getPropertyValue("--font-mono") || "monospace";
      ctx.font = `10px ${mono}`;

      // hover highlight
      let hover: Node | null = null;
      let best = 70 * 70;
      for (const n of nodes) {
        const dx = n.x - pointer.x;
        const dy = n.y - pointer.y;
        const d = dx * dx + dy * dy;
        if (d < best) {
          best = d;
          hover = n;
        }
      }
      if (hover) {
        ctx.strokeStyle = `rgba(${LIME},0.55)`;
        ctx.lineWidth = 1;
        edges.forEach((e) => {
          if (e.a !== hover!.id && e.b !== hover!.id) return;
          ctx.beginPath();
          e.pts.forEach((p, i) => (i ? ctx.lineTo(p.x + 0.5, p.y + 0.5) : ctx.moveTo(p.x + 0.5, p.y + 0.5)));
          ctx.stroke();
        });
      }

      // packets
      for (const p of packets) {
        const color = p.state === "blocked" || p.state === "report" ? ALERT : p.seg >= 3 ? PAPER : LIME;
        for (let i = 0; i < p.hist.length; i++) {
          const a = (i / p.hist.length) * 0.35;
          ctx.fillStyle = `rgba(${color},${a})`;
          ctx.fillRect(p.hist[i].x - 1.5, p.hist[i].y - 1.5, 3, 3);
        }
        const head = p.hist[p.hist.length - 1];
        if (!head) continue;
        ctx.fillStyle = `rgba(${color},1)`;
        ctx.fillRect(head.x - 2.5, head.y - 2.5, 5, 5);
      }

      // nodes
      for (const n of nodes) {
        const hot = hover === n;
        const s = n.kind === "sentinel" ? 7 : n.kind === "log" ? 5 : 4;
        if (n.kind === "source") {
          ctx.strokeStyle = `rgba(${PAPER},${0.6 + n.pulse * 0.4})`;
          ctx.lineWidth = 1;
          ctx.strokeRect(n.x - s + 0.5, n.y - s + 0.5, s * 2, s * 2);
        } else if (n.kind === "process") {
          ctx.fillStyle = `rgba(${LIME},${0.75 + n.pulse * 0.25})`;
          ctx.fillRect(n.x - s, n.y - s, s * 2, s * 2);
          if (n.pulse > 0) {
            ctx.strokeStyle = `rgba(${LIME},${n.pulse * 0.5})`;
            ctx.strokeRect(n.x - s - 4 + 0.5, n.y - s - 4 + 0.5, s * 2 + 8, s * 2 + 8);
          }
        } else if (n.kind === "sentinel") {
          const c = n.flag > 0 ? ALERT : PAPER;
          ctx.strokeStyle = `rgba(${c},${0.7 + n.pulse * 0.3})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(n.x + 0.5, n.y + 0.5, s, 0, Math.PI * 2);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(n.x - s - 4, n.y + 0.5);
          ctx.lineTo(n.x + s + 4, n.y + 0.5);
          ctx.moveTo(n.x + 0.5, n.y - s - 4);
          ctx.lineTo(n.x + 0.5, n.y + s + 4);
          ctx.stroke();
          if (n.pulse > 0 || n.flag > 0) {
            const r = s + (1 - Math.max(n.pulse, n.flag)) * 14;
            ctx.strokeStyle = `rgba(${c},${Math.max(n.pulse, n.flag) * 0.5})`;
            ctx.beginPath();
            ctx.arc(n.x + 0.5, n.y + 0.5, r, 0, Math.PI * 2);
            ctx.stroke();
          }
        } else if (n.kind === "sink") {
          ctx.fillStyle = `rgba(${PAPER},${0.85 + n.pulse * 0.15})`;
          ctx.fillRect(n.x - s, n.y - s, s * 2, s * 2);
        } else {
          ctx.strokeStyle = `rgba(${ALERT},${0.6 + n.pulse * 0.4})`;
          ctx.strokeRect(n.x - s + 0.5, n.y - s + 0.5, s * 2, s * 2);
          ctx.fillStyle = `rgba(${ALERT},${0.3 + n.pulse * 0.7})`;
          ctx.fillRect(n.x - 2, n.y - 2, 4, 4);
        }
        const showLabel = hot || n.kind === "sentinel" || n.kind === "log" || (layout === "wide" && w > 900);
        if (showLabel) {
          ctx.fillStyle = hot ? `rgba(${LIME},1)` : n.kind === "log" ? `rgba(${ALERT},0.75)` : `rgba(${PAPER},0.42)`;
          ctx.fillText(n.label, n.x + 12, n.y - 9);
        }
      }

      // a slow scanning line across the perimeter column: subtle technical activity
      if (!reduce) {
        const sent = nodes.filter((n) => n.kind === "sentinel");
        if (sent.length) {
          const top = Math.min(...sent.map((n) => n.y)) - 30;
          const bot = Math.max(...sent.map((n) => n.y)) + 30;
          const y = top + (((time / 1000) * 40) % (bot - top));
          ctx.fillStyle = `rgba(${PAPER},0.18)`;
          ctx.fillRect(sent[0].x - 12, y, 24, 1);
        }
      }
    };

    const loop = (time: number) => {
      const dt = Math.min(0.05, (time - (last || time)) / 1000);
      last = time;
      step(dt);
      draw(time);
      statT -= dt;
      if (statT <= 0) {
        statsCb.current?.({ ...stats });
        statT = 0.5;
      }
      if (running) raf = requestAnimationFrame(loop);
    };

    const start = () => {
      if (running || reduce) return;
      running = true;
      last = 0;
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    build();
    if (reduce) {
      draw(0);
    } else {
      // warm the system up so the first frame already looks alive
      for (let i = 0; i < 240; i++) step(1 / 30);
      stats.routed = 0;
      stats.inspected = 0;
      stats.blocked = 0;
    }

    const io = new IntersectionObserver(([en]) => (en.isIntersecting && !document.hidden ? start() : stop()), { threshold: 0.01 });
    io.observe(canvas);
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVis);

    let rt = 0;
    const ro = new ResizeObserver(() => {
      clearTimeout(rt);
      rt = window.setTimeout(() => {
        build();
        if (!reduce) for (let i = 0; i < 120; i++) step(1 / 30);
        draw(performance.now());
      }, 120);
    });
    ro.observe(canvas);

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
      if (reduce) draw(0);
    };
    const onLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };
    const host = canvas.parentElement ?? canvas;
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
    };
  }, [layout]);

  return <canvas ref={ref} className="net-canvas" aria-hidden="true" />;
}
