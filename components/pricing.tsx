import { InView } from "./in-view";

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

        <div className="mt-14 grid items-stretch gap-4 md:grid-cols-3">
          {PLANS.map((p, i) => (
            <InView key={p.name} delay={i * 0.08} className="flex">
              <PlanCard plan={p} />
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

function PlanCard({ plan }: { plan: (typeof PLANS)[number] }) {
  const featured = plan.featured;

  return (
    <div
      className="relative flex w-full flex-col rounded-2xl border p-7 transition-transform duration-300"
      style={{
        background: featured ? "var(--color-ink)" : "var(--color-paper)",
        borderColor: featured ? "var(--color-ink)" : "var(--color-paper-3)",
        color: featured ? "var(--color-paper)" : undefined,
        transform: featured ? "translateY(-6px)" : undefined,
        boxShadow: featured
          ? "0 30px 80px -20px rgba(13,13,15,0.5), 0 0 0 1px rgba(13,138,51,0.45), 0 0 60px -10px rgba(13,138,51,0.35)"
          : "0 20px 40px -28px rgba(13,13,15,0.12)",
      }}
    >
      {featured && (
        <span
          className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full px-3 py-1 text-[10px] font-medium uppercase tracking-[0.1em]"
          style={{
            background: "var(--color-green-deep)",
            color: "var(--color-paper)",
          }}
        >
          Most popular
        </span>
      )}

      <div
        className="text-[11px] font-medium uppercase tracking-[0.12em]"
        style={{
          color: featured ? "var(--color-green)" : "var(--color-green-deep)",
        }}
      >
        {plan.name}
      </div>

      <div className="mt-4 flex items-baseline gap-1.5">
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
          className="mt-1.5 text-[10.5px]"
          style={{
            fontFamily: "var(--font-mono)",
            color: featured ? "var(--color-green)" : "var(--color-green-deep)",
          }}
        >
          {plan.annual}
        </div>
      )}

      <p
        className="mt-4 text-[13px] leading-[1.55]"
        style={{
          color: featured ? "rgba(246,245,240,0.72)" : "var(--color-ink-2)",
        }}
      >
        {plan.desc}
      </p>

      <ul className="mt-6 flex flex-1 flex-col gap-2.5">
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
                background: featured ? "rgba(26,255,92,0.18)" : "var(--color-green-bg)",
              }}
            >
              <span
                aria-hidden
                className="size-1 rounded-full"
                style={{
                  background: featured ? "var(--color-green)" : "var(--color-green-deep)",
                }}
              />
            </span>
            {f}
          </li>
        ))}
      </ul>

      <a
        href="#newsletter"
        className="group relative mt-7 inline-flex h-11 items-center justify-center overflow-hidden rounded-md text-[13px] font-medium transition-transform active:scale-[0.98]"
        style={{
          background: featured ? "var(--color-paper)" : "var(--color-ink)",
          color: featured ? "var(--color-ink)" : "var(--color-paper)",
        }}
      >
        <span
          aria-hidden
          className="absolute inset-0 -z-0 translate-y-full transition-transform duration-300 ease-out group-hover:translate-y-0"
          style={{
            background: featured ? "var(--color-green)" : "var(--color-green-deep)",
          }}
        />
        <span className="relative z-10">{plan.cta}</span>
      </a>
    </div>
  );
}
