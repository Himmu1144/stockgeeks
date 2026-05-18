import { InView } from "./in-view";

const TESTIMONIALS = [
  {
    quote:
      "I spotted a promoter buying cluster in the EV supply chain three weeks before the sector re-rated.",
    name: "Rahul S.",
    role: "Smallcap investor, Bengaluru",
    initial: "R",
  },
  {
    quote:
      "Made 14% on the TCS buyback arb in six weeks — the timeline and risk flags made it easy.",
    name: "Anika M.",
    role: "PMS analyst, Mumbai",
    initial: "A",
  },
  {
    quote:
      "I go from idea to conviction in ten minutes instead of two hours of switching between tabs.",
    name: "Karan D.",
    role: "Retail trader, Pune",
    initial: "K",
  },
];

export function SocialProof() {
  return (
    <section
      className="w-full border-y"
      style={{
        background: "var(--color-paper-2)",
        borderColor: "var(--color-paper-3)",
      }}
    >
      <div
        className="mx-auto px-8 py-20 md:py-24"
        style={{ maxWidth: "var(--container-max)" }}
      >
        <div className="mx-auto max-w-2xl text-center">
          <div
            className="text-[10.5px] font-medium uppercase tracking-[0.12em]"
            style={{ color: "var(--color-green-deep)" }}
          >
            What people are saying
          </div>
          <h2
            className="mt-3 text-[clamp(24px,3.2vw,36px)] font-normal leading-[1.15] tracking-[-0.02em] text-ink"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            <em className="italic">Sharper signals</em>, less noise.
          </h2>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <InView key={i} delay={i * 0.08} className="flex">
              <div
                className="flex w-full flex-col rounded-xl border p-6"
                style={{
                  background: "var(--color-paper)",
                  borderColor: "var(--color-paper-3)",
                }}
              >
              <div className="mb-3 flex gap-1">
                {[0, 1, 2, 3, 4].map((s) => (
                  <Star key={s} />
                ))}
              </div>
              <p
                className="flex-1 text-[15px] italic leading-[1.55]"
                style={{
                  fontFamily: "var(--font-serif)",
                  color: "var(--color-ink-2)",
                }}
              >
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="mt-5 flex items-center gap-3">
                <div
                  className="flex size-9 items-center justify-center rounded-full text-[12px] font-medium"
                  style={{
                    background: "var(--color-ink)",
                    color: "var(--color-paper)",
                  }}
                >
                  {t.initial}
                </div>
                <div>
                  <div className="text-[12.5px] font-medium text-ink">{t.name}</div>
                  <div className="text-[10.5px]" style={{ color: "var(--color-ink-3)" }}>
                    {t.role}
                  </div>
                </div>
              </div>
              </div>
            </InView>
          ))}
        </div>

        <div
          className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 border-t pt-6 text-[11px]"
          style={{
            borderColor: "var(--color-paper-3)",
            color: "var(--color-ink-3)",
          }}
        >
          <CredItem value="12,400+" label="Active investors" />
          <Dot />
          <CredItem value="4.8/5" label="Rating" />
          <Dot />
          <CredItem value="94%" label="Annual renewal" />
          <Dot />
          <CredItem value="₹840 Cr" label="Tracked / month" />
        </div>
      </div>
    </section>
  );
}

function Star() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="var(--color-amber)" aria-hidden>
      <path d="M12 .587l3.668 7.568L24 9.75l-6 5.853L19.336 24 12 19.897 4.664 24 6 15.603 0 9.75l8.332-1.595L12 .587z" />
    </svg>
  );
}

function CredItem({ value, label }: { value: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span
        className="font-medium text-ink"
        style={{ fontFamily: "var(--font-mono)" }}
      >
        {value}
      </span>
      <span>{label}</span>
    </span>
  );
}

function Dot() {
  return (
    <span
      aria-hidden
      className="hidden size-1 rounded-full md:inline-block"
      style={{ background: "var(--color-paper-3)" }}
    />
  );
}
