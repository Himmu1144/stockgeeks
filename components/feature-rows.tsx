"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import {
  ScreenerVisual,
  ReportsVisual,
  AlertsVisual,
} from "./feature-visuals";

export function FeatureRows() {
  return (
    <section id="dashboard" className="relative">
      <div
        className="mx-auto px-8 py-16 md:py-24"
        style={{ maxWidth: "var(--container-max)" }}
      >
        <FeatureCard
          tag="Screener"
          title={
            <>
              Find <em className="italic">hidden gems</em> in five filters
            </>
          }
          description="Forty-plus quality, valuation and ownership filters with pre-built views that go from idea to watchlist in minutes."
          visual={<ScreenerVisual />}
          rotate={-0.8}
          stat={{ value: "47+", label: "data points per stock" }}
          bgSvg={<ScreenerBg />}
        />

        <FeatureCard
          tag="Weekly reports"
          title={
            <>
              Deep dives that <em className="italic">save you hours</em>
            </>
          }
          description="Sector analysis, turnaround stories, and valuation frameworks — delivered every Sunday with actionable thesis summaries."
          visual={<ReportsVisual />}
          rotate={0.8}
          stat={{ value: "52", label: "reports this year" }}
          bgSvg={<ReportsBg />}
        />

        <FeatureCard
          tag="Smart alerts"
          title={
            <>
              Know <em className="italic">before the crowd</em> moves
            </>
          }
          description="Real-time notifications for insider clusters, block deal spikes, and corporate actions — delivered to Telegram or email."
          visual={<AlertsVisual />}
          rotate={-0.6}
          stat={{ value: "Daily", label: "BSE & NSE refresh" }}
          bgSvg={<AlertsBg />}
        />
      </div>
    </section>
  );
}

/* ─── Animated Background Screensavers ─────────────────────────── */

function ScreenerBg() {
  return (
    <>
      <svg
        className="absolute inset-0 size-full"
        viewBox="0 0 400 300"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        style={{ opacity: 0.06 }}
      >
        {/* Scanning line moves horizontally */}
        <line x1="0" y1="0" x2="0" y2="300" stroke="var(--color-green-deep)" strokeWidth="1.5">
          <animateTransform attributeName="transform" type="translate" values="0,0;400,0;0,0" dur="8s" repeatCount="indefinite" />
        </line>
        {/* Floating crosshair drifts diagonally */}
        <g>
          <animateTransform attributeName="transform" type="translate" values="80,60;320,240;80,60" dur="12s" repeatCount="indefinite" />
          <circle cx="0" cy="0" r="20" stroke="var(--color-green-deep)" strokeWidth="0.8" fill="none" />
          <circle cx="0" cy="0" r="8" stroke="var(--color-green-deep)" strokeWidth="0.5" fill="none" />
          <line x1="-28" y1="0" x2="28" y2="0" stroke="var(--color-green-deep)" strokeWidth="0.5" />
          <line x1="0" y1="-28" x2="0" y2="28" stroke="var(--color-green-deep)" strokeWidth="0.5" />
        </g>
        {/* Pulsing dots at filter intersections */}
        <circle cx="100" cy="80" r="3" fill="var(--color-green-deep)">
          <animate attributeName="opacity" values="0.2;1;0.2" dur="3s" repeatCount="indefinite" />
          <animate attributeName="r" values="2;4;2" dur="3s" repeatCount="indefinite" />
        </circle>
        <circle cx="300" cy="200" r="3" fill="var(--color-green-deep)">
          <animate attributeName="opacity" values="0.2;1;0.2" dur="3s" begin="1s" repeatCount="indefinite" />
          <animate attributeName="r" values="2;4;2" dur="3s" begin="1s" repeatCount="indefinite" />
        </circle>
        <circle cx="250" cy="100" r="3" fill="var(--color-green-deep)">
          <animate attributeName="opacity" values="0.2;1;0.2" dur="3s" begin="2s" repeatCount="indefinite" />
          <animate attributeName="r" values="2;4;2" dur="3s" begin="2s" repeatCount="indefinite" />
        </circle>
      </svg>
    </>
  );
}

function ReportsBg() {
  return (
    <svg
      className="absolute inset-0 size-full"
      viewBox="0 0 400 300"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
      style={{ opacity: 0.05 }}
    >
      {/* Chart line drawing itself continuously */}
      <polyline
        points="0,200 40,190 80,195 120,170 160,175 200,140 240,155 280,120 320,130 360,100 400,110"
        stroke="var(--color-green-deep)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="600"
        strokeDashoffset="600"
      >
        <animate attributeName="stroke-dashoffset" values="600;0;0;600" dur="6s" repeatCount="indefinite" />
      </polyline>
      {/* Floating page drifts across */}
      <g>
        <animateTransform attributeName="transform" type="translate" values="-60,50;60,-30;-60,50" dur="14s" repeatCount="indefinite" />
        <rect x="160" y="80" width="80" height="110" rx="3" stroke="var(--color-ink)" strokeWidth="0.8" fill="none" />
        <line x1="172" y1="100" x2="228" y2="100" stroke="var(--color-ink)" strokeWidth="0.8" strokeLinecap="round" />
        <line x1="172" y1="112" x2="220" y2="112" stroke="var(--color-ink)" strokeWidth="0.6" strokeLinecap="round" />
        <line x1="172" y1="124" x2="224" y2="124" stroke="var(--color-ink)" strokeWidth="0.6" strokeLinecap="round" />
        <line x1="172" y1="136" x2="216" y2="136" stroke="var(--color-ink)" strokeWidth="0.6" strokeLinecap="round" />
      </g>
      {/* Second page drifts opposite */}
      <g>
        <animateTransform attributeName="transform" type="translate" values="40,-20;-40,40;40,-20" dur="10s" repeatCount="indefinite" />
        <rect x="250" y="140" width="70" height="95" rx="3" stroke="var(--color-ink)" strokeWidth="0.6" fill="none" opacity="0.6" />
      </g>
    </svg>
  );
}

function AlertsBg() {
  return (
    <svg
      className="absolute inset-0 size-full"
      viewBox="0 0 400 300"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
      style={{ opacity: 0.06 }}
    >
      {/* Radar ping — expanding rings */}
      <circle cx="320" cy="80" r="10" stroke="var(--color-green-deep)" strokeWidth="1" fill="none">
        <animate attributeName="r" values="10;80" dur="3s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.8;0" dur="3s" repeatCount="indefinite" />
      </circle>
      <circle cx="320" cy="80" r="10" stroke="var(--color-green-deep)" strokeWidth="1" fill="none">
        <animate attributeName="r" values="10;80" dur="3s" begin="1s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.8;0" dur="3s" begin="1s" repeatCount="indefinite" />
      </circle>
      <circle cx="320" cy="80" r="10" stroke="var(--color-green-deep)" strokeWidth="1" fill="none">
        <animate attributeName="r" values="10;80" dur="3s" begin="2s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.8;0" dur="3s" begin="2s" repeatCount="indefinite" />
      </circle>
      {/* Second ping bottom-left */}
      <circle cx="80" cy="230" r="8" stroke="var(--color-ink)" strokeWidth="0.8" fill="none">
        <animate attributeName="r" values="8;60" dur="4s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.6;0" dur="4s" repeatCount="indefinite" />
      </circle>
      <circle cx="80" cy="230" r="8" stroke="var(--color-ink)" strokeWidth="0.8" fill="none">
        <animate attributeName="r" values="8;60" dur="4s" begin="2s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.6;0" dur="4s" begin="2s" repeatCount="indefinite" />
      </circle>
      {/* Traveling dot — like a notification being delivered */}
      <circle cx="0" cy="150" r="3" fill="var(--color-green-deep)">
        <animate attributeName="cx" values="0;400" dur="5s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0;1;1;0" dur="5s" repeatCount="indefinite" />
      </circle>
    </svg>
  );
}

function FeatureCard({
  tag,
  title,
  description,
  visual,
  rotate,
  stat,
  bgSvg,
}: {
  tag: string;
  title: React.ReactNode;
  description: string;
  visual: React.ReactNode;
  rotate: number;
  stat: { value: string; label: string };
  bgSvg: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 0.5, 1], [120, 0, -40]);
  const scale = useTransform(scrollYProgress, [0, 0.4, 0.6, 1], [0.92, 1, 1, 0.97]);
  const rotateX = useTransform(scrollYProgress, [0, 0.4, 1], [6, 0, -2]);
  const shadow = useTransform(
    scrollYProgress,
    [0, 0.35, 0.65, 1],
    [
      "0 4px 12px -4px rgba(13,13,15,0.04)",
      "0 40px 80px -24px rgba(13,13,15,0.18)",
      "0 40px 80px -24px rgba(13,13,15,0.18)",
      "0 4px 12px -4px rgba(13,13,15,0.04)",
    ]
  );

  // Background SVG slow drift
  const bgY = useTransform(scrollYProgress, [0, 1], [20, -20]);
  const bgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.05, 1, 1.05]);

  return (
    <motion.div
      ref={ref}
      style={{ y, scale, rotateX, boxShadow: shadow, rotate, perspective: "1200px" }}
      className="mb-20 last:mb-0 overflow-hidden rounded-2xl border md:mb-28"
      data-cursor="hot"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
    >
      <div
        className="relative"
        style={{
          background: "var(--color-paper)",
          borderColor: "var(--color-paper-3)",
        }}
      >
        {/* Background SVG with scroll drift */}
        <motion.div
          className="pointer-events-none absolute inset-0 overflow-hidden"
          style={{ y: bgY, scale: bgScale }}
          aria-hidden
        >
          {bgSvg}
        </motion.div>
        {/* Header */}
        <div
          className="relative z-10 flex items-center justify-between border-b px-5 py-4 md:px-7"
          style={{ borderColor: "var(--color-paper-3)" }}
        >
          <div className="flex items-center gap-3">
            <span
              className="text-[10px] font-medium uppercase tracking-[0.12em]"
              style={{ color: "var(--color-green-deep)" }}
            >
              {tag}
            </span>
            <h3
              className="text-[clamp(18px,2.4vw,24px)] font-normal tracking-[-0.02em] text-ink"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              {title}
            </h3>
          </div>
          <div className="hidden items-center gap-2 md:flex">
            <span
              className="text-[20px] font-medium tracking-[-0.02em]"
              style={{ fontFamily: "var(--font-mono)", color: "var(--color-ink)" }}
            >
              {stat.value}
            </span>
            <span
              className="text-[10px] uppercase tracking-[0.06em]"
              style={{ color: "var(--color-ink-3)" }}
            >
              {stat.label}
            </span>
          </div>
        </div>

        {/* Description + Visual */}
        <div className="relative z-10 px-5 py-5 md:px-7 md:py-6">
          <p
            className="mb-5 max-w-[520px] text-[13.5px] font-light leading-[1.65]"
            style={{ color: "var(--color-ink-2)" }}
          >
            {description}
          </p>
          {visual}
        </div>
      </div>
    </motion.div>
  );
}
