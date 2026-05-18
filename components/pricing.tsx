"use client";

import { useRef, useState, useCallback } from "react";
import { motion, useSpring, useTransform, MotionValue } from "motion/react";
import { InView } from "./in-view";

const SPRING = { stiffness: 200, damping: 22, mass: 0.6 };
const MAX_TILT = 6;

const PLANS = [
  {
    name: "Free",
    price: "₹0",
    period: "forever",
    desc: "The brief — a weekly market read and a taste of the dashboard.",
    features: [
      "Weekly newsletter — every Friday",
      "3 insider deals per week",
      "Market sentiment & sector overview",
      "1 weekly report per month",
      "Basic watchlist (5 stocks)",
      "Community access — read only",
    ],
    cta: "Join waitlist",
    featured: false,
  },
  {
    name: "Pro",
    price: "₹999",
    period: "per month",
    annual: "₹699/mo billed annually · save 30%",
    desc: "The full dashboard, every insider deal, every special situation.",
    features: [
      "Unlimited insider deals + early alerts",
      "Full block & bulk deals tracker",
      "Special situations with arbitrage estimates",
      "40+ filter screener",
      "All weekly reports + archive",
    ],
    cta: "Join waitlist",
    featured: true,
  },
  {
    name: "Elite",
    price: "₹1,999",
    period: "per month",
    annual: "₹1,399/mo billed annually · save 30%",
    desc: "Everything in Pro, plus courses, community and live access.",
    features: [
      "Everything in Pro",
      "All 3 courses included (₹14,997 value)",
      "Private Discord + Telegram",
      "Quarterly live Q&A and portfolio review",
      "15% referral commission",
    ],
    cta: "Join waitlist",
    featured: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="relative">
      <div
        className="mx-auto px-8 py-20 md:py-24"
        style={{ maxWidth: "var(--container-max)" }}
      >
        <div className="mx-auto max-w-2xl text-center">
          <div
            className="text-[10.5px] font-medium uppercase tracking-[0.12em]"
            style={{ color: "var(--color-green-deep)" }}
          >
            Pricing — launching soon
          </div>
          <h2
            className="mt-3 text-[clamp(28px,3.6vw,42px)] font-normal leading-[1.1] tracking-[-0.02em] text-ink"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            Three tiers. <em className="italic">One promise.</em>
          </h2>
          <p
            className="mt-4 text-[14px] font-light"
            style={{ color: "var(--color-ink-2)" }}
          >
            Join the waitlist below — first 500 members get founding pricing for life.
          </p>
        </div>

        <div className="mt-14 grid items-stretch gap-6 md:grid-cols-3">
          {PLANS.map((p, i) => (
            <InView key={p.name} delay={i * 0.08} className="flex">
              <PlanCard plan={p} index={i} />
            </InView>
          ))}
        </div>

        <p
          className="mt-6 text-center text-[11px]"
          style={{ color: "var(--color-ink-3)" }}
        >
          30-day money-back guarantee. Cancel anytime. No credit card to join the waitlist.
        </p>
      </div>
    </section>
  );
}

function PlanCard({ plan, index }: { plan: (typeof PLANS)[number]; index: number }) {
  const featured = plan.featured;
  const cardRef = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState(false);
  const [pos, setPos] = useState({ rx: 0, ry: 0, px: 0.5, py: 0.5 });

  const rotX = useSpring(hover ? pos.rx : 0, SPRING);
  rotX.set(hover ? pos.rx : 0);
  const rotY = useSpring(hover ? pos.ry : 0, SPRING);
  rotY.set(hover ? pos.ry : 0);
  const glareX = useSpring(hover ? pos.px : 0.5, SPRING);
  glareX.set(hover ? pos.px : 0.5);
  const glareY = useSpring(hover ? pos.py : 0.5, SPRING);
  glareY.set(hover ? pos.py : 0.5);

  const onMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setPos({
      rx: (py - 0.5) * -MAX_TILT * 2,
      ry: (px - 0.5) * MAX_TILT * 2,
      px,
      py,
    });
  }, []);

  const glareBgX = useTransform(glareX as MotionValue<number>, [0, 1], [0, 100]);
  const glareBgY = useTransform(glareY as MotionValue<number>, [0, 1], [0, 100]);

  return (
    <div
      ref={cardRef}
      onMouseMove={onMove}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{ perspective: "800px" }}
    >
      <motion.div
        className="pricing-card relative flex w-full flex-col rounded-2xl border p-7"
        style={{
          rotateX: rotX as MotionValue<number>,
          rotateY: rotY as MotionValue<number>,
          transformStyle: "preserve-3d",
          background: featured ? "var(--color-ink)" : "var(--color-paper)",
          borderColor: featured ? "var(--color-ink)" : "var(--color-paper-3)",
          color: featured ? "var(--color-paper)" : undefined,
          boxShadow: featured
            ? "0 30px 80px -20px rgba(13,13,15,0.5), 0 0 0 1px rgba(13,138,51,0.45), 0 0 60px -10px rgba(13,138,51,0.35)"
            : "0 20px 40px -28px rgba(13,13,15,0.12)",
        }}
      >
        {/* Glare layer */}
        <motion.div
          className="pointer-events-none absolute inset-0 rounded-2xl"
          style={{
            opacity: hover ? 0.1 : 0,
            background: useTransform(
              [glareBgX, glareBgY] as MotionValue<number>[],
              ([bx, by]: number[]) =>
                `radial-gradient(circle at ${bx}% ${by}%, rgba(255,255,255,0.9) 0%, transparent 55%)`
            ),
            transition: "opacity 0.3s ease-out",
          }}
        />

        {/* Background screensaver */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl" aria-hidden>
          <PricingBg index={index} featured={featured} />
        </div>
      {featured && (
        <span
          className="absolute -top-3 left-1/2 z-10 -translate-x-1/2 rounded-full px-3 py-1 text-[10px] font-medium uppercase tracking-[0.1em]"
          style={{
            background: "var(--color-green-deep)",
            color: "var(--color-paper)",
          }}
        >
          Most popular
        </span>
      )}

      <div
        className="relative z-10 text-[11px] font-medium uppercase tracking-[0.12em]"
        style={{
          color: featured ? "var(--color-green-deep)" : "var(--color-green-deep)",
        }}
      >
        {plan.name}
      </div>

      <div className="relative z-10 mt-4 flex items-baseline gap-1.5">
        <span
          className="text-[36px] leading-none tracking-[-0.025em]"
          style={{
            fontFamily: "var(--font-serif)",
            color: featured ? "var(--color-paper)" : "var(--color-ink)",
          }}
        >
          {plan.price}
        </span>
        <span
          className="text-[12px]"
          style={{
            color: featured ? "rgba(246,245,240,0.55)" : "var(--color-ink-3)",
          }}
        >
          / {plan.period}
        </span>
      </div>

      {plan.annual && (
        <div
          className="relative z-10 mt-1.5 text-[10.5px]"
          style={{
            fontFamily: "var(--font-mono)",
            color: "var(--color-green-deep)",
          }}
        >
          {plan.annual}
        </div>
      )}

      <p
        className="relative z-10 mt-4 text-[13px] leading-[1.55]"
        style={{
          color: featured ? "rgba(246,245,240,0.72)" : "var(--color-ink-2)",
        }}
      >
        {plan.desc}
      </p>

      <ul className="relative z-10 mt-6 flex flex-1 flex-col gap-2.5">
        {plan.features.map((f) => (
          <li
            key={f}
            className="flex items-start gap-2.5 text-[12.5px]"
            style={{
              color: featured ? "rgba(246,245,240,0.85)" : "var(--color-ink-2)",
            }}
          >
            <span
              aria-hidden
              className="mt-[5px] inline-flex size-3 shrink-0 items-center justify-center rounded-full"
              style={{
                background: featured ? "rgba(13,138,51,0.22)" : "var(--color-green-bg)",
              }}
            >
              <span
                aria-hidden
                className="size-1 rounded-full"
                style={{ background: "var(--color-green-deep)" }}
              />
            </span>
            {f}
          </li>
        ))}
      </ul>

      <a
        href="#newsletter"
        className="relative z-10 mt-7 inline-flex h-11 items-center justify-center rounded-md text-[13px] font-medium transition-colors duration-200 active:scale-[0.98]"
        style={{
          background: featured ? "var(--color-paper)" : "var(--color-ink)",
          color: featured ? "var(--color-ink)" : "var(--color-paper)",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = "var(--color-green-deep)";
          e.currentTarget.style.color = "var(--color-paper)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = featured ? "var(--color-paper)" : "var(--color-ink)";
          e.currentTarget.style.color = featured ? "var(--color-ink)" : "var(--color-paper)";
        }}
      >
        {plan.cta}
      </a>

      </motion.div>
    </div>
  );
}

function PricingBg({ index, featured }: { index: number; featured: boolean }) {
  const color = featured ? "rgba(246,245,240,0.04)" : "rgba(13,138,51,0.04)";
  const stroke = featured ? "rgba(246,245,240,0.08)" : "rgba(13,138,51,0.08)";

  if (index === 0) {
    // Free — slow floating circles
    return (
      <svg className="absolute inset-0 size-full" viewBox="0 0 200 400" fill="none" preserveAspectRatio="xMidYMid slice">
        <circle cx="40" cy="80" r="30" stroke={stroke} strokeWidth="0.8">
          <animateTransform attributeName="transform" type="translate" values="0,0;20,30;0,0" dur="12s" repeatCount="indefinite" />
        </circle>
        <circle cx="160" cy="200" r="20" stroke={stroke} strokeWidth="0.6">
          <animateTransform attributeName="transform" type="translate" values="0,0;-15,-25;0,0" dur="10s" repeatCount="indefinite" />
        </circle>
        <circle cx="80" cy="320" r="40" stroke={stroke} strokeWidth="0.8">
          <animateTransform attributeName="transform" type="translate" values="0,0;25,-20;0,0" dur="14s" repeatCount="indefinite" />
        </circle>
        <circle cx="150" cy="60" r="15" fill={color}>
          <animate attributeName="opacity" values="0.3;1;0.3" dur="5s" repeatCount="indefinite" />
        </circle>
      </svg>
    );
  }

  if (index === 1) {
    // Pro — rising bars / momentum lines
    return (
      <svg className="absolute inset-0 size-full" viewBox="0 0 200 400" fill="none" preserveAspectRatio="xMidYMid slice">
        <line x1="30" y1="400" x2="30" y2="300" stroke={stroke} strokeWidth="2" strokeLinecap="round">
          <animate attributeName="y2" values="400;280;400" dur="6s" repeatCount="indefinite" />
        </line>
        <line x1="60" y1="400" x2="60" y2="320" stroke={stroke} strokeWidth="2" strokeLinecap="round">
          <animate attributeName="y2" values="400;240;400" dur="7s" begin="0.5s" repeatCount="indefinite" />
        </line>
        <line x1="90" y1="400" x2="90" y2="340" stroke={stroke} strokeWidth="2" strokeLinecap="round">
          <animate attributeName="y2" values="400;200;400" dur="5s" begin="1s" repeatCount="indefinite" />
        </line>
        <line x1="120" y1="400" x2="120" y2="310" stroke={stroke} strokeWidth="2" strokeLinecap="round">
          <animate attributeName="y2" values="400;260;400" dur="8s" begin="0.3s" repeatCount="indefinite" />
        </line>
        <line x1="150" y1="400" x2="150" y2="350" stroke={stroke} strokeWidth="2" strokeLinecap="round">
          <animate attributeName="y2" values="400;220;400" dur="6.5s" begin="0.8s" repeatCount="indefinite" />
        </line>
        <line x1="170" y1="400" x2="170" y2="360" stroke={stroke} strokeWidth="2" strokeLinecap="round">
          <animate attributeName="y2" values="400;250;400" dur="7.5s" begin="1.2s" repeatCount="indefinite" />
        </line>
        {/* Diagonal momentum line */}
        <line x1="0" y1="350" x2="200" y2="50" stroke={stroke} strokeWidth="0.8" strokeDasharray="8 6">
          <animateTransform attributeName="transform" type="translate" values="0,20;0,-20;0,20" dur="10s" repeatCount="indefinite" />
        </line>
      </svg>
    );
  }

  // Elite — orbiting diamond shapes
  return (
    <svg className="absolute inset-0 size-full" viewBox="0 0 200 400" fill="none" preserveAspectRatio="xMidYMid slice">
      <g>
        <animateTransform attributeName="transform" type="rotate" values="0 100 200;360 100 200" dur="20s" repeatCount="indefinite" />
        <rect x="85" y="100" width="30" height="30" rx="2" stroke={stroke} strokeWidth="0.8" transform="rotate(45 100 115)" />
      </g>
      <g>
        <animateTransform attributeName="transform" type="rotate" values="360 100 200;0 100 200" dur="16s" repeatCount="indefinite" />
        <rect x="75" y="250" width="20" height="20" rx="1" stroke={stroke} strokeWidth="0.6" transform="rotate(45 85 260)" />
      </g>
      <g>
        <animateTransform attributeName="transform" type="rotate" values="0 100 200;360 100 200" dur="24s" repeatCount="indefinite" />
        <rect x="130" y="180" width="24" height="24" rx="2" stroke={stroke} strokeWidth="0.7" transform="rotate(45 142 192)" />
      </g>
      <circle cx="100" cy="200" r="60" stroke={stroke} strokeWidth="0.5" strokeDasharray="4 8">
        <animate attributeName="opacity" values="0.3;0.8;0.3" dur="8s" repeatCount="indefinite" />
      </circle>
    </svg>
  );
}
