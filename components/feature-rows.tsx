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
        />
      </div>
    </section>
  );
}

function FeatureCard({
  tag,
  title,
  description,
  visual,
  rotate,
  stat,
}: {
  tag: string;
  title: React.ReactNode;
  description: string;
  visual: React.ReactNode;
  rotate: number;
  stat: { value: string; label: string };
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
        style={{
          background: "var(--color-paper)",
          borderColor: "var(--color-paper-3)",
        }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between border-b px-5 py-4 md:px-7"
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
        <div className="px-5 py-5 md:px-7 md:py-6">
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
