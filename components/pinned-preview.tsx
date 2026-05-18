"use client";

import { useEffect, useRef, useState } from "react";
import { INSIDER_FEED } from "@/lib/market-data";

// Signature #2: a brief pinned moment between the hero and stats strip.
// The dashboard preview "pins" as the user scrolls, while its content
// crossfades through 3 distinct views — insider feed, block deals,
// special situations — each with its own caption.

const PHASES = [
  {
    eyebrow: "Insider buying — live",
    title: "Promoters move first.",
    titleEm: " So do you.",
    sub: "Every BSE / NSE filing categorised, scored and surfaced within minutes.",
  },
  {
    eyebrow: "Block & bulk deals — today",
    title: "Big money leaves",
    titleEm: " big footprints.",
    sub: "Live trade log with size, side and signal interpretation per print.",
  },
  {
    eyebrow: "Special situations — active",
    title: "Three weeks of edge,",
    titleEm: " one feed.",
    sub: "Open offers, buybacks, demergers and rights — with timelines and returns.",
  },
];

export function PinnedPreview() {
  const wrapRef = useRef<HTMLElement>(null);
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    let raf = 0;
    const update = () => {
      const rect = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      if (total <= 0) return;
      const progress = Math.max(0, Math.min(1, -rect.top / total));
      const p = Math.min(
        PHASES.length - 1,
        Math.floor(progress * PHASES.length * 0.999),
      );
      setPhase(p);
      raf = 0;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <section
      ref={wrapRef}
      className="relative"
      style={{ height: "260vh" }}
      aria-label="Dashboard preview"
    >
      <div className="sticky top-0 flex h-screen items-center">
        {/* Background phase SVG */}
        <PhaseIcon phase={phase} />
        <div
          className="mx-auto grid w-full grid-cols-1 items-center gap-10 px-8 md:grid-cols-[1.1fr_1fr] md:gap-14"
          style={{ maxWidth: "var(--container-max)" }}
        >
          {/* Left: cycling copy */}
          <div className="relative h-[200px] md:h-[260px]">
            {PHASES.map((p, i) => (
              <div
                key={i}
                className="absolute inset-0 flex flex-col justify-center transition-[opacity,transform] duration-500 ease-out"
                style={{
                  opacity: phase === i ? 1 : 0,
                  transform:
                    phase === i
                      ? "translateY(0)"
                      : phase > i
                        ? "translateY(-16px)"
                        : "translateY(16px)",
                  pointerEvents: phase === i ? "auto" : "none",
                }}
              >
                <div
                  className="text-[10.5px] font-medium uppercase tracking-[0.12em]"
                  style={{ color: "var(--color-green-deep)" }}
                >
                  {p.eyebrow}
                </div>
                <h3
                  className="mt-3 text-[clamp(28px,3.6vw,44px)] font-normal leading-[1.08] tracking-[-0.02em] text-ink"
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  {p.title}
                  <em
                    className="italic"
                    style={{ color: "var(--color-green-deep)" }}
                  >
                    {p.titleEm}
                  </em>
                </h3>
                <p
                  className="mt-4 max-w-md text-[14px] font-light leading-[1.7]"
                  style={{ color: "var(--color-ink-2)" }}
                >
                  {p.sub}
                </p>
              </div>
            ))}

            {/* Progress dots */}
            <div
              className="absolute bottom-0 left-0 flex gap-2"
              aria-hidden
            >
              {PHASES.map((_, i) => (
                <span
                  key={i}
                  className="h-1 rounded-full transition-all duration-300"
                  style={{
                    width: phase === i ? 28 : 14,
                    background:
                      phase === i
                        ? "var(--color-green-deep)"
                        : "var(--color-paper-3)",
                  }}
                />
              ))}
            </div>
          </div>

          {/* Right: dashboard card with phase-swapping content */}
          <div className="relative" data-cursor="hot">
            <div
              className="relative overflow-hidden rounded-2xl border p-4 shadow-[0_30px_60px_-20px_rgba(11,12,15,0.55),0_8px_24px_-8px_rgba(11,12,15,0.35)]"
              style={{
                background: "var(--color-terminal)",
                borderColor: "rgba(255,255,255,0.06)",
                minHeight: 360,
              }}
            >
              {/* Top bar shared across phases */}
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span
                    className="inline-flex items-center gap-1.5 text-[10.5px] font-bold tracking-[0.14em]"
                    style={{ color: "#fff" }}
                  >
                    <svg width="16.5" height="16.5" viewBox="0 0 28 28" fill="none" aria-hidden>
                      <path d="M5 8 L11.5 19 L14 15.5 L16.5 19 L23 8" stroke="#1AFF5C" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    STOCK&nbsp;GEEKS
                  </span>
                  <span
                    className="rounded-[3px] border px-1.5 py-[3px] text-[9px] tracking-[0.18em]"
                    style={{
                      fontFamily: "var(--font-mono)",
                      color: "rgba(255,255,255,0.3)",
                      borderColor: "rgba(255,255,255,0.08)",
                    }}
                  >
                    DESK · LIVE
                  </span>
                </div>
                <span
                  className="flex items-center gap-1.5 text-[10px] tracking-[0.18em]"
                  style={{
                    fontFamily: "var(--font-mono)",
                    color: "rgba(255,255,255,0.55)",
                  }}
                >
                  <span className="relative inline-flex size-2">
                    <span
                      className="absolute inset-0 rounded-full"
                      style={{ background: "rgb(26,255,92)", animation: "pulse-dot 1.6s ease-out infinite" }}
                    />
                    <span
                      className="absolute inset-[2px] rounded-full"
                      style={{ background: "rgb(26,255,92)", boxShadow: "0 0 8px rgb(26,255,92)" }}
                    />
                  </span>
                  REAL-TIME
                </span>
              </div>

              {/* Phase content */}
              <div className="relative min-h-[300px]">
                <PhasePanel active={phase === 0}>
                  <InsiderPhase />
                </PhasePanel>
                <PhasePanel active={phase === 1}>
                  <BlockDealsPhase />
                </PhasePanel>
                <PhasePanel active={phase === 2}>
                  <SpecialSitsPhase />
                </PhasePanel>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function PhasePanel({
  active,
  children,
}: {
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <div
      className="absolute inset-0 transition-opacity duration-500 ease-out"
      style={{
        opacity: active ? 1 : 0,
        pointerEvents: active ? "auto" : "none",
      }}
    >
      {children}
    </div>
  );
}

/* ─── Phase 0: Insider feed ───────────────────────────────────── */

function InsiderPhase() {
  return (
    <div>
      <div className="flex items-center justify-between pb-2.5 mb-1" style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
        <span className="text-[9px] tracking-[0.2em]" style={{ fontFamily: "var(--font-mono)", color: "rgba(255,255,255,0.5)" }}>
          INSIDER BUYING · TODAY
        </span>
        <span className="text-[9px] tracking-[0.1em]" style={{ fontFamily: "var(--font-mono)", color: "rgb(26,255,92)" }}>
          NET +₹83.4 Cr
        </span>
      </div>
      <div className="flex flex-col">
        {INSIDER_FEED.map((r, i) => {
          const isBuy = r.type === "BUY";
          const idx = String(INSIDER_FEED.length - i).padStart(2, "0");
          return (
            <div
              key={i}
              className="grid items-center gap-2.5 py-2.5"
              style={{
                gridTemplateColumns: "18px 1fr auto auto",
                borderBottom: i === INSIDER_FEED.length - 1 ? "none" : "1px solid rgba(255,255,255,0.06)",
              }}
            >
              <span className="text-[8px]" style={{ fontFamily: "var(--font-mono)", color: "rgba(255,255,255,0.25)" }}>
                {idx}
              </span>
              <div style={{ minWidth: 0 }}>
                <div className="text-[12.5px] font-medium" style={{ color: "rgba(255,255,255,0.92)" }}>
                  {r.company}
                </div>
                <div className="text-[8.5px] tracking-[0.12em]" style={{ fontFamily: "var(--font-mono)", color: "rgba(255,255,255,0.3)" }}>
                  {r.ticker} · {r.role} · {r.time}
                </div>
              </div>
              <span
                className="rounded-[3px] px-1.5 py-[2px] text-[8.5px] font-semibold tracking-[0.14em]"
                style={{
                  fontFamily: "var(--font-mono)",
                  background: isBuy ? "rgba(26,255,92,0.14)" : "rgba(255,77,106,0.12)",
                  color: isBuy ? "rgb(26,255,92)" : "rgb(255,77,106)",
                }}
              >
                {r.type}
              </span>
              <span
                className="text-right text-[12px] tabular-nums"
                style={{
                  fontFamily: "var(--font-mono)",
                  color: isBuy ? "rgb(26,255,92)" : "rgb(255,77,106)",
                  minWidth: 80,
                }}
              >
                {r.value}
              </span>
            </div>
          );
        })}
      </div>
      <div
        className="mt-3 flex items-center justify-between rounded-lg px-3 py-2"
        style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}
      >
        <span className="text-[9.5px]" style={{ fontFamily: "var(--font-mono)", color: "rgba(255,255,255,0.4)" }}>
          47 transactions this week
        </span>
        <span className="text-[9.5px]" style={{ fontFamily: "var(--font-mono)", color: "rgba(255,255,255,0.4)" }}>
          ₹840 Cr tracked
        </span>
      </div>
    </div>
  );
}

/* ─── Phase 1: Block deals ─────────────────────────────────── */

function BlockDealsPhase() {
  const deals = [
    { co: "Reliance Ind.", ticker: "RELIANCE", side: "BUY", detail: "Inst. Buy · 22.4L sh @ ₹2,940", val: "₹659 Cr", time: "10:42" },
    { co: "HDFC Bank", ticker: "HDFCBANK", side: "BUY", detail: "Accum. · 35.0L sh @ ₹1,468", val: "₹514 Cr", time: "11:15" },
    { co: "Adani Ports", ticker: "ADANIPORTS", side: "SELL", detail: "Offload · 18.2L sh @ ₹1,265", val: "₹230 Cr", time: "13:20" },
    { co: "ICICI Bank", ticker: "ICICIBANK", side: "BUY", detail: "Inst. Buy · 12.4L sh @ ₹1,098", val: "₹136 Cr", time: "14:05" },
  ];
  return (
    <div>
      <div className="flex items-center justify-between pb-2.5 mb-1" style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
        <span className="text-[9px] tracking-[0.2em]" style={{ fontFamily: "var(--font-mono)", color: "rgba(255,255,255,0.5)" }}>
          BLOCK DEALS · TODAY
        </span>
        <span className="flex items-center gap-3">
          <span className="text-[9px] tracking-[0.1em]" style={{ fontFamily: "var(--font-mono)", color: "rgba(255,255,255,0.4)" }}>
            12 PRINTS
          </span>
          <span className="text-[9px] tracking-[0.1em]" style={{ fontFamily: "var(--font-mono)", color: "rgb(26,255,92)" }}>
            ₹4,200 Cr
          </span>
        </span>
      </div>
      <div className="flex flex-col">
        {deals.map((d, i) => {
          const isBuy = d.side === "BUY";
          return (
            <div
              key={i}
              className="grid items-center gap-2.5 py-2.5"
              style={{
                gridTemplateColumns: "auto 1fr auto auto",
                borderBottom: i === deals.length - 1 ? "none" : "1px solid rgba(255,255,255,0.06)",
              }}
            >
              <span
                className="rounded-[3px] px-1.5 py-[2px] text-[8.5px] font-semibold tracking-[0.14em]"
                style={{
                  fontFamily: "var(--font-mono)",
                  background: isBuy ? "rgba(26,255,92,0.14)" : "rgba(255,77,106,0.12)",
                  color: isBuy ? "rgb(26,255,92)" : "rgb(255,77,106)",
                }}
              >
                {d.side}
              </span>
              <div style={{ minWidth: 0 }}>
                <div className="text-[12.5px] font-medium" style={{ color: "rgba(255,255,255,0.92)" }}>
                  {d.co}
                </div>
                <div className="text-[8.5px] tracking-[0.12em]" style={{ fontFamily: "var(--font-mono)", color: "rgba(255,255,255,0.3)" }}>
                  {d.ticker} · {d.detail}
                </div>
              </div>
              <span className="text-[8px] tracking-[0.1em]" style={{ fontFamily: "var(--font-mono)", color: "rgba(255,255,255,0.25)" }}>
                {d.time}
              </span>
              <span
                className="text-right text-[12px] font-medium tabular-nums"
                style={{ fontFamily: "var(--font-mono)", color: "rgba(255,255,255,0.88)", minWidth: 72 }}
              >
                {d.val}
              </span>
            </div>
          );
        })}
      </div>
      <div
        className="mt-3 flex items-center gap-2"
      >
        <div className="flex-1 rounded-lg px-3 py-2" style={{ background: "rgba(26,255,92,0.05)", border: "1px solid rgba(26,255,92,0.15)" }}>
          <span className="text-[9.5px]" style={{ fontFamily: "var(--font-mono)", color: "rgb(26,255,92)" }}>8 BUY</span>
          <span className="text-[9.5px] ml-2" style={{ fontFamily: "var(--font-mono)", color: "rgba(255,255,255,0.4)" }}>₹3,180 Cr</span>
        </div>
        <div className="flex-1 rounded-lg px-3 py-2" style={{ background: "rgba(255,77,106,0.04)", border: "1px solid rgba(255,77,106,0.12)" }}>
          <span className="text-[9.5px]" style={{ fontFamily: "var(--font-mono)", color: "rgb(255,77,106)" }}>4 SELL</span>
          <span className="text-[9.5px] ml-2" style={{ fontFamily: "var(--font-mono)", color: "rgba(255,255,255,0.4)" }}>₹1,020 Cr</span>
        </div>
      </div>
    </div>
  );
}

/* ─── Phase 2: Special situations ──────────────────────────── */

function SpecialSitsPhase() {
  const items = [
    { co: "ITC Hotels", type: "Open Offer", color: "var(--color-violet)", detail: "@ ₹180 · Opens 2 May · Closes 16 May", progress: 0.1, ret: "+12.4%", status: "UPCOMING" },
    { co: "TCS", type: "Buyback", color: "var(--color-up)", detail: "@ ₹4,500 · Record 22 May · ₹17,000 Cr", progress: 0.72, ret: "+6.8%", status: "OPEN" },
    { co: "Jio Financial", type: "Demerger", color: "var(--color-amber)", detail: "Record 10 May · Listing est. June", progress: 0.55, ret: "Watch", status: "PENDING" },
    { co: "Adani Green", type: "Rights Issue", color: "var(--color-blue)", detail: "@ ₹1,200 · Opens 15 May · 18% disc.", progress: 0.05, ret: "+18%", status: "UPCOMING" },
  ];
  return (
    <div>
      <div className="flex items-center justify-between pb-2.5 mb-1" style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
        <span className="text-[9px] tracking-[0.2em]" style={{ fontFamily: "var(--font-mono)", color: "rgba(255,255,255,0.5)" }}>
          SPECIAL SITUATIONS · ACTIVE
        </span>
        <span className="text-[9px] tracking-[0.1em]" style={{ fontFamily: "var(--font-mono)", color: "rgba(255,255,255,0.4)" }}>
          4 OPPORTUNITIES
        </span>
      </div>
      <div className="flex flex-col">
        {items.map((it, i) => (
          <div
            key={i}
            className="py-2.5"
            style={{ borderBottom: i === items.length - 1 ? "none" : "1px solid rgba(255,255,255,0.06)" }}
          >
            <div className="flex items-center gap-2.5">
              <span
                className="size-2.5 shrink-0 rounded-full"
                style={{ background: it.color, boxShadow: `0 0 6px ${it.color}` }}
              />
              <span className="flex-1 truncate text-[12.5px] font-medium" style={{ color: "rgba(255,255,255,0.92)" }}>
                {it.co}
              </span>
              <span
                className="rounded-[3px] px-1.5 py-[2px] text-[8px] font-semibold tracking-[0.12em]"
                style={{ fontFamily: "var(--font-mono)", color: it.color, background: "rgba(255,255,255,0.04)" }}
              >
                {it.type.toUpperCase()}
              </span>
              <span
                className="rounded-[3px] px-1.5 py-[2px] text-[8px] tracking-[0.1em]"
                style={{ fontFamily: "var(--font-mono)", color: "rgba(255,255,255,0.35)", border: "1px solid rgba(255,255,255,0.08)" }}
              >
                {it.status}
              </span>
            </div>
            <div className="mt-1.5 flex items-center gap-3 pl-5">
              <div className="flex-1">
                <div className="text-[9px] tracking-[0.1em]" style={{ fontFamily: "var(--font-mono)", color: "rgba(255,255,255,0.35)" }}>
                  {it.detail}
                </div>
                <div className="mt-1.5 h-[3px] overflow-hidden rounded-full" style={{ background: "rgba(255,255,255,0.06)" }}>
                  <div className="h-full rounded-full" style={{ width: `${Math.round(it.progress * 100)}%`, background: it.color }} />
                </div>
              </div>
              <span
                className="shrink-0 text-[12px] font-medium tabular-nums"
                style={{
                  fontFamily: "var(--font-mono)",
                  color: it.ret === "Watch" ? "rgba(255,255,255,0.5)" : "rgb(26,255,92)",
                }}
              >
                {it.ret}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PhaseLabel({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="mb-2 text-[9.5px] uppercase tracking-[0.1em]"
      style={{
        fontFamily: "var(--font-mono)",
        color: "rgba(255,255,255,0.32)",
      }}
    >
      {children}
    </div>
  );
}

function PhaseIcon({ phase }: { phase: number }) {
  return (
    <div className="pointer-events-none absolute inset-0 flex items-start justify-start overflow-hidden" style={{ paddingTop: "8vh", paddingLeft: "5vw" }}>
      {/* Phase 0: Candlestick bars rising */}
      <svg
        viewBox="0 0 200 200"
        className="absolute h-[50vh] w-[50vh] transition-opacity duration-700"
        style={{ opacity: phase === 0 ? 0.07 : 0 }}
        fill="none"
        stroke="var(--color-green-deep)"
        strokeWidth="1.2"
        strokeLinecap="round"
      >
        <line x1="40" y1="140" x2="40" y2="60" />
        <rect x="34" y="80" width="12" height="40" rx="1" />
        <line x1="75" y1="150" x2="75" y2="50" />
        <rect x="69" y="70" width="12" height="50" rx="1" />
        <line x1="110" y1="130" x2="110" y2="40" />
        <rect x="104" y="55" width="12" height="45" rx="1" />
        <line x1="145" y1="120" x2="145" y2="30" />
        <rect x="139" y="42" width="12" height="48" rx="1" />
        <line x1="40" y1="160" x2="165" y2="160" strokeWidth="0.6" strokeDasharray="3 3" />
        <polyline points="34,145 69,125 104,100 139,78" strokeWidth="0.8" strokeDasharray="4 2" />
      </svg>

      {/* Phase 1: Stacked block prints */}
      <svg
        viewBox="0 0 200 200"
        className="absolute h-[50vh] w-[50vh] transition-opacity duration-700"
        style={{ opacity: phase === 1 ? 0.07 : 0 }}
        fill="none"
        stroke="var(--color-green-deep)"
        strokeWidth="1.2"
        strokeLinecap="round"
      >
        <rect x="30" y="40" width="100" height="18" rx="2" />
        <rect x="30" y="66" width="75" height="18" rx="2" />
        <rect x="30" y="92" width="120" height="18" rx="2" />
        <rect x="30" y="118" width="55" height="18" rx="2" />
        <rect x="30" y="144" width="90" height="18" rx="2" />
        <line x1="150" y1="35" x2="150" y2="170" strokeWidth="0.6" strokeDasharray="3 3" />
        <circle cx="150" cy="49" r="3" />
        <circle cx="150" cy="101" r="3" />
        <circle cx="150" cy="153" r="3" />
        <path d="M160 45 L172 49 L160 53" strokeWidth="0.8" />
        <path d="M160 97 L172 101 L160 105" strokeWidth="0.8" />
      </svg>

      {/* Phase 2: Timeline with nodes */}
      <svg
        viewBox="0 0 200 200"
        className="absolute h-[50vh] w-[50vh] transition-opacity duration-700"
        style={{ opacity: phase === 2 ? 0.07 : 0 }}
        fill="none"
        stroke="var(--color-green-deep)"
        strokeWidth="1.2"
        strokeLinecap="round"
      >
        <line x1="50" y1="30" x2="50" y2="170" />
        <circle cx="50" cy="50" r="5" />
        <circle cx="50" cy="95" r="5" />
        <circle cx="50" cy="140" r="5" />
        <line x1="58" y1="50" x2="90" y2="50" />
        <line x1="58" y1="95" x2="90" y2="95" />
        <line x1="58" y1="140" x2="90" y2="140" />
        <rect x="92" y="40" width="60" height="20" rx="3" />
        <rect x="92" y="85" width="48" height="20" rx="3" />
        <rect x="92" y="130" width="70" height="20" rx="3" />
        <path d="M155 50 L168 50 L168 95 L155 95" strokeWidth="0.7" strokeDasharray="3 2" />
        <line x1="168" y1="72" x2="180" y2="72" strokeWidth="0.7" />
        <polygon points="178,69 183,72 178,75" strokeWidth="0.6" />
      </svg>
    </div>
  );
}
