"use client";

import { motion } from "motion/react";

const EASE = [0.16, 1, 0.3, 1] as const;
const BAR_VIEWPORT = { once: true, margin: "0px 0px -8% 0px" };

/* ─── Insider tracking visual ─────────────────────────────────────── */

const INSIDER_ROWS = [
  { co: "Tata Motors", role: "Promoter", side: "BUY", detail: "Tata Sons · 12.4L sh @ ₹948", val: "+₹117.6 Cr" },
  { co: "Waaree Energies", role: "Promoter", side: "BUY", detail: "H. Doshi · 3L sh @ ₹2,460", val: "+₹73.8 Cr" },
  { co: "Piramal Ent.", role: "Director", side: "BUY", detail: "A. Piramal · 80K sh @ ₹1,120", val: "+₹8.96 Cr" },
  { co: "Zomato Ltd", role: "Founder", side: "SELL", detail: "D. Goyal · 50L sh @ ₹216", val: "−₹108 Cr" },
];

export function InsiderVisual() {
  return (
    <div
      className="overflow-hidden rounded-2xl border"
      style={{
        background: "var(--color-paper)",
        borderColor: "var(--color-paper-3)",
        boxShadow: "0 30px 60px -32px rgba(13,13,15,0.18)",
      }}
      data-cursor="hot"
    >
      <div
        className="flex items-center gap-2 border-b px-4 py-3"
        style={{ borderColor: "var(--color-paper-3)" }}
      >
        <FilterChip active>All</FilterChip>
        <FilterChip>Buy</FilterChip>
        <FilterChip>Sell</FilterChip>
        <FilterChip>Promoter</FilterChip>
      </div>
      <div className="px-4 py-2">
        {INSIDER_ROWS.map((r, i) => {
          const isBuy = r.side === "BUY";
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={BAR_VIEWPORT}
              transition={{
                duration: 0.55,
                delay: 0.05 + i * 0.07,
                ease: EASE,
              }}
              className="flex items-center gap-3 border-b py-2.5 last:border-b-0"
              style={{ borderColor: "var(--color-paper-3)" }}
            >
              <div
                className="flex size-7 shrink-0 items-center justify-center rounded-full text-[8.5px] font-bold"
                style={{
                  fontFamily: "var(--font-mono)",
                  background: isBuy
                    ? "rgba(13,138,51,0.10)"
                    : "rgba(196,54,38,0.10)",
                  color: isBuy ? "var(--color-green-deep)" : "#c43626",
                  border: `1px solid ${isBuy ? "rgba(13,138,51,0.25)" : "rgba(196,54,38,0.22)"}`,
                }}
              >
                {r.side}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 text-[12.5px] font-medium text-ink">
                  <span className="truncate">{r.co}</span>
                  <span
                    className="shrink-0 rounded-sm px-1.5 py-[1px] text-[9px]"
                    style={{
                      fontFamily: "var(--font-mono)",
                      background: isBuy
                        ? "rgba(13,138,51,0.08)"
                        : "rgba(196,54,38,0.08)",
                      color: isBuy ? "var(--color-green-deep)" : "#c43626",
                    }}
                  >
                    {r.role}
                  </span>
                </div>
                <div
                  className="mt-0.5 truncate text-[10.5px]"
                  style={{ fontFamily: "var(--font-mono)", color: "var(--color-ink-3)" }}
                >
                  {r.detail}
                </div>
              </div>
              <div
                className="shrink-0 text-right text-[12px] font-medium"
                style={{
                  fontFamily: "var(--font-mono)",
                  color: isBuy ? "var(--color-green-deep)" : "#c43626",
                }}
              >
                {r.val}
              </div>
            </motion.div>
          );
        })}
      </div>
      <div
        className="flex items-center justify-between border-t px-4 py-2.5 text-[10.5px]"
        style={{
          borderColor: "var(--color-paper-3)",
          color: "var(--color-ink-3)",
          fontFamily: "var(--font-mono)",
        }}
      >
        <span>47 transactions this week</span>
        <span>₹840 Cr · BSE + NSE</span>
      </div>
    </div>
  );
}

function FilterChip({
  children,
  active,
}: {
  children: React.ReactNode;
  active?: boolean;
}) {
  return (
    <span
      className="inline-flex h-6 items-center rounded-full border px-2.5 text-[10.5px] font-medium"
      style={{
        background: active ? "var(--color-ink)" : "transparent",
        color: active ? "var(--color-paper)" : "var(--color-ink-2)",
        borderColor: active ? "var(--color-ink)" : "var(--color-paper-3)",
      }}
    >
      {children}
    </span>
  );
}

/* ─── Special situations visual ────────────────────────────────── */

const SITUATIONS = [
  { co: "ITC Hotels", type: "Open Offer", color: "var(--color-violet)", detail: "@ ₹180 · Opens 2 May · Closes 16 May", progress: 0.08, ret: "+12.4%" },
  { co: "TCS", type: "Buyback", color: "var(--color-up)", detail: "@ ₹4,500 · Record 22 May · ₹17,000 Cr", progress: 0.72, ret: "+6.8%" },
  { co: "Jio Financial", type: "Demerger", color: "var(--color-amber)", detail: "Record 10 May · Listing est. June", progress: 0.55, ret: "Watch" },
  { co: "Adani Green", type: "Rights Issue", color: "var(--color-blue)", detail: "@ ₹1,200 · Opens 15 May · 18% disc.", progress: 0.04, ret: "+18%" },
];

export function SpecialSitsVisual() {
  return (
    <div
      className="overflow-hidden rounded-2xl border"
      style={{
        background: "var(--color-paper)",
        borderColor: "var(--color-paper-3)",
        boxShadow: "0 30px 60px -32px rgba(13,13,15,0.18)",
      }}
      data-cursor="hot"
    >
      {SITUATIONS.map((it, i) => (
        <div
          key={i}
          className="border-b px-4 py-3.5 last:border-b-0"
          style={{ borderColor: "var(--color-paper-3)" }}
        >
          <div className="flex items-start gap-3">
            <div
              className="mt-1 size-2.5 shrink-0 rounded-full"
              style={{ background: it.color }}
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 text-[13px] font-medium text-ink">
                <span className="truncate">{it.co}</span>
                <span
                  className="shrink-0 rounded-sm px-1.5 py-[1px] text-[9px] uppercase tracking-[0.08em]"
                  style={{
                    fontFamily: "var(--font-mono)",
                    color: it.color,
                    background: "rgba(0,0,0,0.04)",
                  }}
                >
                  {it.type}
                </span>
              </div>
              <div
                className="mt-0.5 text-[10.5px]"
                style={{ fontFamily: "var(--font-mono)", color: "var(--color-ink-3)" }}
              >
                {it.detail}
              </div>
              <div className="mt-2 flex items-center gap-3">
                <div
                  className="relative h-1 flex-1 overflow-hidden rounded-full"
                  style={{ background: "var(--color-paper-2)" }}
                >
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${Math.round(it.progress * 100)}%` }}
                    viewport={BAR_VIEWPORT}
                    transition={{
                      duration: 1.1,
                      delay: 0.2 + i * 0.1,
                      ease: EASE,
                    }}
                    className="absolute inset-y-0 left-0 rounded-full"
                    style={{ background: it.color }}
                  />
                </div>
                <span
                  className="shrink-0 text-[11px] font-medium"
                  style={{
                    fontFamily: "var(--font-mono)",
                    color: it.ret === "Watch" ? "var(--color-ink-3)" : "var(--color-green-deep)",
                  }}
                >
                  {it.ret}
                </span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ─── Screener visual ─────────────────────────────────────────── */

const SCREENER_ROWS = [
  { co: "Persistent Sys.", pe: "31.4", roe: "24%", promo: "31.2%", score: 86 },
  { co: "Coforge", pe: "28.1", roe: "21%", promo: "0.0%", score: 81 },
  { co: "KPIT Tech", pe: "44.6", roe: "27%", promo: "39.6%", score: 74 },
  { co: "Cyient", pe: "22.8", roe: "16%", promo: "23.0%", score: 67 },
  { co: "RateGain", pe: "39.1", roe: "13%", promo: "55.4%", score: 58 },
];

export function ScreenerVisual() {
  const scoreColor = (s: number) => {
    if (s >= 80) return "var(--color-green-deep)";
    if (s >= 65) return "var(--color-amber)";
    return "var(--color-blue)";
  };

  return (
    <div
      className="overflow-hidden rounded-2xl border"
      style={{
        background: "var(--color-paper)",
        borderColor: "var(--color-paper-3)",
        boxShadow: "0 30px 60px -32px rgba(13,13,15,0.18)",
      }}
      data-cursor="hot"
    >
      <div
        className="flex flex-wrap items-center gap-1.5 border-b px-4 py-3"
        style={{ borderColor: "var(--color-paper-3)" }}
      >
        <FilterChip active>Promoter &gt; 30%</FilterChip>
        <FilterChip active>ROE &gt; 15%</FilterChip>
        <FilterChip>P/E &lt; 30</FilterChip>
        <FilterChip>Debt / Eq &lt; 0.5</FilterChip>
      </div>
      <div className="px-4">
        <div
          className="grid grid-cols-[1.4fr_0.6fr_0.6fr_0.7fr_0.8fr] gap-2 border-b py-2 text-[9.5px] uppercase tracking-[0.08em]"
          style={{
            borderColor: "var(--color-paper-3)",
            color: "var(--color-ink-3)",
            fontFamily: "var(--font-mono)",
          }}
        >
          <span>Company</span>
          <span className="text-right">P/E</span>
          <span className="text-right">ROE</span>
          <span className="text-right">Promo</span>
          <span>Quality</span>
        </div>
        {SCREENER_ROWS.map((r, i) => (
          <div
            key={i}
            className="grid grid-cols-[1.4fr_0.6fr_0.6fr_0.7fr_0.8fr] items-center gap-2 border-b py-2.5 last:border-b-0"
            style={{ borderColor: "var(--color-paper-3)" }}
          >
            <span className="truncate text-[12.5px] font-medium text-ink">
              {r.co}
            </span>
            <span
              className="text-right text-[11.5px]"
              style={{ fontFamily: "var(--font-mono)", color: "var(--color-ink-2)" }}
            >
              {r.pe}
            </span>
            <span
              className="text-right text-[11.5px]"
              style={{ fontFamily: "var(--font-mono)", color: "var(--color-ink-2)" }}
            >
              {r.roe}
            </span>
            <span
              className="text-right text-[11.5px]"
              style={{ fontFamily: "var(--font-mono)", color: "var(--color-ink-2)" }}
            >
              {r.promo}
            </span>
            <div className="flex items-center gap-2">
              <div
                className="h-1.5 flex-1 overflow-hidden rounded-full"
                style={{ background: "var(--color-paper-2)" }}
              >
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${r.score}%` }}
                  viewport={BAR_VIEWPORT}
                  transition={{
                    duration: 1.0,
                    delay: 0.18 + i * 0.08,
                    ease: EASE,
                  }}
                  className="h-full rounded-full"
                  style={{ background: scoreColor(r.score) }}
                />
              </div>
              <span
                className="text-[10.5px] font-medium"
                style={{ fontFamily: "var(--font-mono)", color: scoreColor(r.score) }}
              >
                {r.score}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
