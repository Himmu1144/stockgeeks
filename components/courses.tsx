import { InView } from "./in-view";

const COURSES = [
  {
    level: "Beginner",
    name: "Fundamental Analysis",
    desc: "Read a balance sheet like you read a Twitter thread. Find quality before the screener tells you.",
    price: "₹4,999",
    lessons: "18 lessons · 6 hours",
    accent: "var(--color-up)",
  },
  {
    level: "Intermediate",
    name: "Special Situations Masterclass",
    desc: "Open offers, buybacks, demergers, rights — the playbook for arbitrage and corporate-action trades.",
    price: "₹5,999",
    lessons: "22 lessons · 9 hours",
    accent: "var(--color-violet)",
  },
  {
    level: "Advanced",
    name: "Tracking Smart Money",
    desc: "Decode insider filings, promoter accumulation patterns, and what FII / DII flow really means.",
    price: "₹3,999",
    lessons: "14 lessons · 5 hours",
    accent: "var(--color-blue)",
  },
];

export function Courses() {
  return (
    <section
      id="courses"
      className="relative"
      style={{ background: "var(--color-terminal)" }}
    >
      <div
        className="mx-auto px-8 py-20 md:py-28"
        style={{ maxWidth: "var(--container-max)" }}
      >
        <div className="mx-auto max-w-2xl text-center">
          <div
            className="text-[10.5px] font-medium uppercase tracking-[0.12em]"
            style={{ color: "var(--color-green)" }}
          >
            Courses
          </div>
          <h2
            className="mt-3 text-[clamp(28px,3.6vw,42px)] font-normal leading-[1.1] tracking-[-0.02em]"
            style={{
              fontFamily: "var(--font-serif)",
              color: "var(--color-paper)",
            }}
          >
            Learn the <em className="italic">way smart money</em> actually works
          </h2>
          <p
            className="mt-4 text-[14px] font-light"
            style={{ color: "rgba(246,245,240,0.62)" }}
          >
            Three courses, written and recorded by working investors — not influencers.
          </p>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {COURSES.map((c, i) => (
            <InView key={i} delay={i * 0.08} className="flex">
              <div
                className="group flex w-full flex-col overflow-hidden rounded-2xl border transition-transform duration-300 hover:-translate-y-1"
                style={{
                  background: "var(--color-terminal-2)",
                  borderColor: "var(--color-terminal-3)",
                }}
              >
              {/* Accent stripe */}
              <div
                className="h-1 w-full"
                style={{ background: c.accent }}
                aria-hidden
              />

              <div className="flex flex-1 flex-col p-6">
                <div
                  className="text-[10px] font-medium uppercase tracking-[0.12em]"
                  style={{
                    color: c.accent,
                    fontFamily: "var(--font-mono)",
                  }}
                >
                  {c.level}
                </div>
                <h3
                  className="mt-3 text-[20px] leading-[1.15] tracking-[-0.01em]"
                  style={{
                    fontFamily: "var(--font-serif)",
                    color: "var(--color-paper)",
                  }}
                >
                  {c.name}
                </h3>
                <p
                  className="mt-3 flex-1 text-[12.5px] leading-[1.6]"
                  style={{ color: "rgba(246,245,240,0.65)" }}
                >
                  {c.desc}
                </p>
                <div
                  className="mt-5 flex items-end justify-between border-t pt-4"
                  style={{ borderColor: "var(--color-terminal-3)" }}
                >
                  <div>
                    <div
                      className="text-[18px] leading-none"
                      style={{
                        fontFamily: "var(--font-serif)",
                        color: "var(--color-paper)",
                      }}
                    >
                      {c.price}
                    </div>
                    <div
                      className="mt-1 text-[10px]"
                      style={{
                        color: "rgba(246,245,240,0.45)",
                        fontFamily: "var(--font-mono)",
                      }}
                    >
                      {c.lessons}
                    </div>
                  </div>
                  <a
                    href="#newsletter"
                    className="rounded-md border px-3 py-1.5 text-[11px] transition-colors"
                    style={{
                      borderColor: "var(--color-terminal-3)",
                      color: "rgba(246,245,240,0.75)",
                    }}
                  >
                    Notify me →
                  </a>
                </div>
              </div>
              </div>
            </InView>
          ))}
        </div>

        <p
          className="mt-10 text-center text-[12px]"
          style={{
            color: "rgba(246,245,240,0.55)",
            fontFamily: "var(--font-mono)",
          }}
        >
          All three included with the <span style={{ color: "var(--color-green)" }}>Elite</span>{" "}
          plan · ₹14,997 value
        </p>
      </div>
    </section>
  );
}
