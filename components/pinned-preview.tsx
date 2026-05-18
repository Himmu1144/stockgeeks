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
      <PhaseLabel>Insider buying — today</PhaseLabel>
      <div className="flex flex-col">
        {INSIDER_FEED.map((r, i) => {
          const isBuy = r.type === "BUY";
          return (
            <div
              key={i}
              className="flex items-center gap-2 py-2"
              style={{
                borderBottom:
                  i === INSIDER_FEED.length - 1
                    ? "none"
                    : "1px solid rgba(255,255,255,0.04)",
              }}
            >
              <div
                className="flex size-7 shrink-0 items-center justify-center rounded-full border text-[8px] font-bold"
                style={{
                  fontFamily: "var(--font-mono)",
                  background: isBuy
                    ? "rgba(34,232,92,0.10)"
                    : "rgba(248,113,113,0.10)",
                  borderColor: isBuy
                    ? "rgba(34,232,92,0.22)"
                    : "rgba(248,113,113,0.22)",
                  color: isBuy ? "var(--color-up)" : "var(--color-down)",
                }}
              >
                {r.type}
              </div>
              <div className="min-w-0 flex-1">
                <div
                  className="flex items-center gap-2 text-[12px] font-medium"
                  style={{ color: "rgba(208,203,192,0.95)" }}
                >
                  <span className="truncate">{r.company}</span>
                  <span
                    className="shrink-0 rounded-sm px-1.5 py-[1px] text-[8.5px]"
                    style={{
                      fontFamily: "var(--font-mono)",
                      background: isBuy
                        ? "rgba(34,232,92,0.10)"
                        : "rgba(248,113,113,0.10)",
                      color: isBuy
                        ? "var(--color-up)"
                        : "var(--color-down)",
                    }}
                  >
                    {r.role}
                  </span>
                </div>
                <div
                  className="mt-0.5 truncate text-[10px]"
                  style={{
                    fontFamily: "var(--font-mono)",
                    color: "rgba(255,255,255,0.36)",
                  }}
                >
                  {r.detail}
                </div>
              </div>
              <div
                className="shrink-0 text-right text-[12px] font-medium"
                style={{
                  fontFamily: "var(--font-mono)",
                  color: isBuy ? "var(--color-up)" : "var(--color-down)",
                }}
              >
                {r.value}
              </div>
            </div>
          );
        })}
      </div>
      <div
        className="mt-3 text-[10.5px]"
        style={{
          fontFamily: "var(--font-mono)",
          color: "rgba(255,255,255,0.42)",
        }}
      >
        47 transactions this week · ₹840 Cr tracked
      </div>
    </div>
  );
}

/* ─── Phase 1: Block deals ─────────────────────────────────── */

function BlockDealsPhase() {
  const deals = [
    { co: "Reliance Ind.", side: "BUY", detail: "Inst. Buy · 22.4L sh @ ₹2,940", val: "₹659 Cr" },
    { co: "HDFC Bank", side: "BUY", detail: "Accum. · 35.0L sh @ ₹1,468", val: "₹514 Cr" },
    { co: "Adani Ports", side: "SELL", detail: "Offload · 18.2L sh @ ₹1,265", val: "₹230 Cr" },
    { co: "ICICI Bank", side: "BUY", detail: "Inst. Buy · 12.4L sh @ ₹1,098", val: "₹136 Cr" },
  ];
  return (
    <div>
      <PhaseLabel>Block deals — today · 12 prints · ₹4,200 Cr</PhaseLabel>
      <div className="flex flex-col">
        {deals.map((d, i) => {
          const isBuy = d.side === "BUY";
          return (
            <div
              key={i}
              className="flex items-center gap-2 py-2"
              style={{
                borderBottom:
                  i === deals.length - 1
                    ? "none"
                    : "1px solid rgba(255,255,255,0.04)",
              }}
            >
              <span
                className="shrink-0 rounded-sm px-1.5 py-[2px] text-[9px] font-medium"
                style={{
                  fontFamily: "var(--font-mono)",
                  background: isBuy
                    ? "rgba(34,232,92,0.10)"
                    : "rgba(248,113,113,0.10)",
                  color: isBuy ? "var(--color-up)" : "var(--color-down)",
                }}
              >
                {d.side}
              </span>
              <div className="min-w-0 flex-1">
                <div
                  className="text-[12px] font-medium"
                  style={{ color: "rgba(208,203,192,0.95)" }}
                >
                  {d.co}
                </div>
                <div
                  className="mt-0.5 truncate text-[10px]"
                  style={{
                    fontFamily: "var(--font-mono)",
                    color: "rgba(255,255,255,0.36)",
                  }}
                >
                  {d.detail}
                </div>
              </div>
              <div
                className="shrink-0 text-right text-[12px] font-medium"
                style={{
                  fontFamily: "var(--font-mono)",
                  color: "rgba(208,203,192,0.95)",
                }}
              >
                {d.val}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ─── Phase 2: Special situations ──────────────────────────── */

function SpecialSitsPhase() {
  const items = [
    { co: "ITC Hotels", type: "Open Offer", color: "var(--color-violet)", detail: "@ ₹180 · Opens 2 May · Closes 16 May", progress: 0.1, ret: "+12.4%" },
    { co: "TCS", type: "Buyback", color: "var(--color-up)", detail: "@ ₹4,500 · Record 22 May", progress: 0.72, ret: "+6.8%" },
    { co: "Jio Financial", type: "Demerger", color: "var(--color-amber)", detail: "Record 10 May · List June", progress: 0.55, ret: "Watch" },
    { co: "Adani Green", type: "Rights Issue", color: "var(--color-blue)", detail: "@ ₹1,200 · 18% disc.", progress: 0.05, ret: "+18%" },
  ];
  return (
    <div>
      <PhaseLabel>Special situations — 4 active</PhaseLabel>
      <div className="flex flex-col gap-1">
        {items.map((it, i) => (
          <div
            key={i}
            className="py-2"
            style={{
              borderBottom:
                i === items.length - 1
                  ? "none"
                  : "1px solid rgba(255,255,255,0.04)",
            }}
          >
            <div className="flex items-center gap-2">
              <span
                className="size-2 shrink-0 rounded-full"
                style={{ background: it.color }}
              />
              <span
                className="flex-1 truncate text-[12px] font-medium"
                style={{ color: "rgba(208,203,192,0.95)" }}
              >
                {it.co}
              </span>
              <span
                className="text-[9px] uppercase tracking-[0.08em]"
                style={{ fontFamily: "var(--font-mono)", color: it.color }}
              >
                {it.type}
              </span>
              <span
                className="ml-2 shrink-0 text-[11px] font-medium"
                style={{
                  fontFamily: "var(--font-mono)",
                  color:
                    it.ret === "Watch"
                      ? "rgba(255,255,255,0.55)"
                      : "var(--color-up)",
                }}
              >
                {it.ret}
              </span>
            </div>
            <div
              className="mt-1 text-[9.5px]"
              style={{
                fontFamily: "var(--font-mono)",
                color: "rgba(255,255,255,0.36)",
              }}
            >
              {it.detail}
            </div>
            <div
              className="mt-1.5 h-[3px] overflow-hidden rounded-full"
              style={{ background: "rgba(255,255,255,0.06)" }}
            >
              <div
                className="h-full rounded-full"
                style={{
                  width: `${Math.round(it.progress * 100)}%`,
                  background: it.color,
                }}
              />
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
