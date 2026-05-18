"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { DashboardPreview } from "./dashboard-preview";
import { MagneticButton } from "./magnetic-button";
import { HeroBgChart } from "./hero-bg-chart";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const previewY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const previewScale = useTransform(scrollYProgress, [0, 1], [1, 0.97]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -30]);

  return (
    <section ref={sectionRef} className="relative overflow-hidden">
      <HeroBgChart />
      <div
        className="relative z-10 mx-auto grid items-center gap-12 px-8 pb-20 pt-16 md:grid-cols-[1.1fr_1fr] md:gap-14 md:pb-24 md:pt-20"
        style={{ maxWidth: "var(--container-max)" }}
      >
        {/* Left: copy + CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          style={{ y: copyY }}
        >
          <div
            className="mb-6 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-medium uppercase tracking-[0.09em]"
            style={{
              background: "var(--color-green-bg)",
              borderColor: "rgba(13, 138, 51, 0.22)",
              color: "var(--color-green-deep)",
            }}
          >
            <span
              className="size-1.5 rounded-full"
              style={{
                background: "var(--color-green-deep)",
                animation: "pulse-dot 2s ease-in-out infinite",
              }}
            />
            Live market intelligence
          </div>

          <h1
            className="text-[clamp(40px,5.4vw,64px)] font-normal leading-[1.04] tracking-[-0.025em] text-ink"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            <SplitLine delay={0}>
              Where{" "}
              <em className="italic" style={{ color: "var(--color-green-deep)" }}>
                smart money
              </em>
            </SplitLine>
            <br />
            <SplitLine delay={0.18}>leaves tracks</SplitLine>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 max-w-[480px] text-[15px] font-light leading-[1.65]"
            style={{ color: "var(--color-ink-2)" }}
          >
            Decoding India&rsquo;s micro &amp; smallcaps, turnarounds and special
            situations. Track insider buying, block deals and corporate
            announcements — built for serious retail investors.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <MagneticButton>
              <a
                href="#newsletter"
                className="group relative inline-flex h-12 items-center overflow-hidden rounded-md px-6 text-[14px] font-medium transition-transform active:scale-[0.98]"
                style={{
                  background: "var(--color-ink)",
                  color: "var(--color-paper)",
                }}
              >
                <span
                  aria-hidden
                  className="absolute inset-0 -z-0 translate-y-full transition-transform duration-300 ease-out group-hover:translate-y-0"
                  style={{ background: "var(--color-green-deep)" }}
                />
                <span className="relative z-10">
                  Start free — no card needed
                </span>
              </a>
            </MagneticButton>

            <a
              href="#dashboard"
              className="group inline-flex h-12 items-center gap-1.5 rounded-md border px-5 text-[13px] transition-colors"
              style={{
                borderColor: "var(--color-paper-3)",
                color: "var(--color-ink-2)",
              }}
            >
              See the dashboard
              <span
                aria-hidden
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              >
                →
              </span>
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2"
          >
            <TrustItem>Data from BSE &amp; NSE</TrustItem>
            <Dot />
            <TrustItem>Updated daily</TrustItem>
            <Dot />
            <TrustItem>12,400+ investors</TrustItem>
          </motion.div>
        </motion.div>

        {/* Right: dashboard preview with parallax + slight scale */}
        <motion.div
          data-cursor="hot"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
          style={{ y: previewY, scale: previewScale }}
        >
          <DashboardPreview />
        </motion.div>
      </div>
    </section>
  );
}

function SplitLine({
  children,
  delay,
}: {
  children: React.ReactNode;
  delay: number;
}) {
  return (
    <span style={{ display: "inline-block", overflow: "hidden" }}>
      <motion.span
        style={{ display: "inline-block" }}
        initial={{ y: "108%" }}
        animate={{ y: "0%" }}
        transition={{
          duration: 0.95,
          delay,
          ease: [0.16, 1, 0.3, 1],
        }}
      >
        {children}
      </motion.span>
    </span>
  );
}

function TrustItem({ children }: { children: React.ReactNode }) {
  return (
    <span
      className="text-[11.5px]"
      style={{ color: "var(--color-ink-3)" }}
    >
      {children}
    </span>
  );
}

function Dot() {
  return (
    <span
      aria-hidden
      className="size-1 rounded-full"
      style={{ background: "var(--color-paper-3)" }}
    />
  );
}
