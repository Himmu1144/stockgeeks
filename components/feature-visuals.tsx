"use client";

import { motion } from "motion/react";

const EASE = [0.16, 1, 0.3, 1] as const;
const BAR_VIEWPORT = { once: true, margin: "0px 0px -8% 0px" };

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
      className="overflow-hidden rounded-xl border"
      style={{
        background: "var(--color-paper-2)",
        borderColor: "var(--color-paper-3)",
      }}
    >
      <div
        className="flex flex-wrap items-center gap-1.5 border-b px-4 py-3"
        style={{ borderColor: "var(--color-paper-3)" }}
      >
        <FilterChip active shimmer>Promoter &gt; 30%</FilterChip>
        <FilterChip active shimmer delay={0.3}>ROE &gt; 15%</FilterChip>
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
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={BAR_VIEWPORT}
            transition={{ duration: 0.5, delay: 0.05 + i * 0.06, ease: EASE }}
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
                style={{ background: "var(--color-paper-3)" }}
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
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ─── Reports visual ──────────────────────────────────────────── */

const REPORTS = [
  { title: "EV Supply Chain — Deep Dive", date: "12 May", tag: "Sector", pages: 24, read: "8 min" },
  { title: "Waaree Energies — Turnaround Thesis", date: "5 May", tag: "Stock", pages: 18, read: "6 min" },
  { title: "Demerger Playbook 2025", date: "28 Apr", tag: "Strategy", pages: 32, read: "12 min" },
  { title: "Micro-cap Screener Framework", date: "21 Apr", tag: "Framework", pages: 14, read: "5 min" },
];

export function ReportsVisual() {
  return (
    <div
      className="overflow-hidden rounded-xl border"
      style={{
        background: "var(--color-paper-2)",
        borderColor: "var(--color-paper-3)",
      }}
    >
      <div
        className="flex items-center justify-between border-b px-4 py-2.5"
        style={{ borderColor: "var(--color-paper-3)" }}
      >
        <div className="flex items-center gap-2">
          <span
            className="size-1.5 rounded-full"
            style={{ background: "var(--color-green-deep)" }}
          />
          <span
            className="text-[10px] font-medium uppercase tracking-[0.08em]"
            style={{ fontFamily: "var(--font-mono)", color: "var(--color-ink-3)" }}
          >
            Latest Reports
          </span>
        </div>
        <span
          className="text-[10px]"
          style={{ fontFamily: "var(--font-mono)", color: "var(--color-ink-3)" }}
        >
          Delivered Sundays
        </span>
      </div>
      <div className="px-4 py-1">
        {REPORTS.map((r, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={BAR_VIEWPORT}
            transition={{ duration: 0.5, delay: 0.08 + i * 0.08, ease: EASE }}
            className="flex items-center gap-3 border-b py-3 last:border-b-0"
            style={{ borderColor: "var(--color-paper-3)" }}
          >
            {/* Thumbnail placeholder */}
            <div
              className="flex size-10 shrink-0 items-center justify-center rounded-lg"
              style={{ background: "var(--color-paper-3)" }}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <rect x="2" y="1" width="12" height="14" rx="1.5" stroke="var(--color-ink-3)" strokeWidth="1.2" />
                <line x1="5" y1="5" x2="11" y2="5" stroke="var(--color-ink-3)" strokeWidth="1" strokeLinecap="round" />
                <line x1="5" y1="7.5" x2="9" y2="7.5" stroke="var(--color-ink-3)" strokeWidth="1" strokeLinecap="round" />
                <line x1="5" y1="10" x2="10" y2="10" stroke="var(--color-ink-3)" strokeWidth="1" strokeLinecap="round" />
              </svg>
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="truncate text-[12.5px] font-medium text-ink">
                  {r.title}
                </span>
                <span
                  className="shrink-0 rounded-sm px-1.5 py-[1px] text-[8.5px] uppercase tracking-[0.06em]"
                  style={{
                    fontFamily: "var(--font-mono)",
                    background: "rgba(13,138,51,0.08)",
                    color: "var(--color-green-deep)",
                  }}
                >
                  {r.tag}
                </span>
              </div>
              <div
                className="mt-0.5 flex items-center gap-3 text-[10px]"
                style={{ fontFamily: "var(--font-mono)", color: "var(--color-ink-3)" }}
              >
                <span>{r.date}</span>
                <span>{r.pages} pages</span>
                <span>{r.read} read</span>
              </div>
            </div>
            <div
              className="shrink-0 text-[10px] font-medium"
              style={{ color: "var(--color-green-deep)" }}
            >
              Read →
            </div>
          </motion.div>
        ))}
      </div>
      <div
        className="flex items-center justify-between border-t px-4 py-2.5"
        style={{ borderColor: "var(--color-paper-3)", color: "var(--color-ink-3)" }}
      >
        <span className="text-[10px]" style={{ fontFamily: "var(--font-mono)" }}>
          52 reports · 2025
        </span>
        <span className="text-[10px]" style={{ fontFamily: "var(--font-mono)" }}>
          Avg. 22 pages · 7 min read
        </span>
      </div>
    </div>
  );
}

/* ─── Alerts visual ───────────────────────────────────────────── */

const ALERTS = [
  { time: "2m ago", type: "Insider Cluster", msg: "3 promoters bought TATAMOTORS in last 48h — ₹312 Cr total", priority: "high" },
  { time: "18m ago", type: "Block Deal Spike", msg: "HDFCBANK — ₹840 Cr institutional print detected", priority: "high" },
  { time: "1h ago", type: "Corporate Action", msg: "ITC Hotels — Open offer @ ₹180 opens tomorrow", priority: "medium" },
  { time: "3h ago", type: "Watchlist", msg: "ZOMATO crossed ₹220 — your target alert triggered", priority: "low" },
  { time: "5h ago", type: "Insider", msg: "Founder sell: D. Goyal — 50L shares @ ₹216", priority: "medium" },
];

export function AlertsVisual() {
  return (
    <div
      className="overflow-hidden rounded-xl border"
      style={{
        background: "var(--color-paper-2)",
        borderColor: "var(--color-paper-3)",
      }}
    >
      <div
        className="flex items-center justify-between border-b px-4 py-2.5"
        style={{ borderColor: "var(--color-paper-3)" }}
      >
        <div className="flex items-center gap-2">
          <span
            className="size-1.5 animate-pulse rounded-full"
            style={{ background: "#ef4444" }}
          />
          <span
            className="text-[10px] font-medium uppercase tracking-[0.08em]"
            style={{ fontFamily: "var(--font-mono)", color: "var(--color-ink-3)" }}
          >
            Live Alerts
          </span>
        </div>
        <div className="flex items-center gap-2">
          <ChannelBadge>Telegram</ChannelBadge>
          <ChannelBadge>Email</ChannelBadge>
        </div>
      </div>
      <div className="px-4 py-1">
        {ALERTS.map((a, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={BAR_VIEWPORT}
            transition={{ duration: 0.5, delay: 0.05 + i * 0.07, ease: EASE }}
            className={`flex items-start gap-3 border-b py-3 last:border-b-0 ${i === 0 ? "alert-row-flash" : ""}`}
            style={{ borderColor: "var(--color-paper-3)" }}
          >
            <PriorityDot priority={a.priority} />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span
                  className="shrink-0 rounded-sm px-1.5 py-[1px] text-[8.5px] uppercase tracking-[0.06em]"
                  style={{
                    fontFamily: "var(--font-mono)",
                    background: a.priority === "high"
                      ? "rgba(239,68,68,0.08)"
                      : "rgba(13,138,51,0.08)",
                    color: a.priority === "high" ? "#dc2626" : "var(--color-green-deep)",
                  }}
                >
                  {a.type}
                </span>
                <span
                  className="text-[9.5px]"
                  style={{ fontFamily: "var(--font-mono)", color: "var(--color-ink-4)" }}
                >
                  {a.time}
                </span>
              </div>
              <p
                className="mt-1 text-[12px] leading-[1.5] text-ink"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                {a.msg}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
      <div
        className="flex items-center justify-between border-t px-4 py-2.5"
        style={{ borderColor: "var(--color-paper-3)", color: "var(--color-ink-3)" }}
      >
        <span className="text-[10px]" style={{ fontFamily: "var(--font-mono)" }}>
          12,400+ investors alerted daily
        </span>
        <span className="text-[10px]" style={{ fontFamily: "var(--font-mono)" }}>
          Avg delivery: &lt;30s
        </span>
      </div>
      <style>{`
        .alert-row-flash {
          animation: alert-flash 4s ease-in-out infinite;
        }
        @keyframes alert-flash {
          0%, 85%, 100% { background: transparent; }
          90% { background: rgba(239,68,68,0.04); }
        }
      `}</style>
    </div>
  );
}

/* ─── Shared small components ─────────────────────────────────── */

function FilterChip({
  children,
  active,
  shimmer,
  delay = 0,
}: {
  children: React.ReactNode;
  active?: boolean;
  shimmer?: boolean;
  delay?: number;
}) {
  return (
    <span
      className={`inline-flex h-6 items-center rounded-full border px-2.5 text-[10.5px] font-medium ${shimmer ? "filter-chip-shimmer" : ""}`}
      style={{
        background: active ? "var(--color-ink)" : "transparent",
        color: active ? "var(--color-paper)" : "var(--color-ink-2)",
        borderColor: active ? "var(--color-ink)" : "var(--color-paper-3)",
        animationDelay: shimmer ? `${delay}s` : undefined,
      }}
    >
      {children}
      {shimmer && (
        <style>{`
          .filter-chip-shimmer {
            position: relative;
            overflow: hidden;
          }
          .filter-chip-shimmer::after {
            content: '';
            position: absolute;
            inset: 0;
            background: linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.15) 50%, transparent 100%);
            animation: chip-shimmer 3s ease-in-out infinite;
            animation-delay: inherit;
          }
          @keyframes chip-shimmer {
            0%, 100% { transform: translateX(-100%); }
            50% { transform: translateX(100%); }
          }
        `}</style>
      )}
    </span>
  );
}

function ChannelBadge({ children }: { children: React.ReactNode }) {
  return (
    <span
      className="inline-flex h-5 items-center rounded-full border px-2 text-[9px] font-medium uppercase tracking-[0.06em]"
      style={{
        borderColor: "var(--color-paper-3)",
        color: "var(--color-ink-3)",
      }}
    >
      {children}
    </span>
  );
}

function PriorityDot({ priority }: { priority: string }) {
  const color =
    priority === "high"
      ? "#ef4444"
      : priority === "medium"
        ? "var(--color-amber)"
        : "var(--color-ink-4)";
  return (
    <span
      className="mt-1.5 size-2 shrink-0 rounded-full"
      style={{ background: color }}
    />
  );
}
