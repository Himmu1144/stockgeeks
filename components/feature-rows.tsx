import { InView } from "./in-view";
import {
  InsiderVisual,
  SpecialSitsVisual,
  ScreenerVisual,
} from "./feature-visuals";

// Three alternating feature rows: Insider tracking, Special situations, Screener.
// Each has a copy block on one side and an animated data visual on the other.

export function FeatureRows() {
  return (
    <section id="dashboard" className="relative">
      <div
        className="mx-auto px-8"
        style={{ maxWidth: "var(--container-max)" }}
      >
        <FeatureRow
          tag="Insider tracking"
          title={
            <>
              See <em className="italic">who&rsquo;s buying</em>,
              <br /> not what&rsquo;s trending
            </>
          }
          body="Live feed of every promoter, director and founder transaction filed with the exchanges. Filter by role, signal type and rupee size — and spot accumulation clusters before they make headlines."
          bullets={[
            "Promoter, director and founder filings categorized automatically",
            "BUY / SELL signal interpretation, not raw filings",
            "Filter by role, deal size, or company in a single click",
          ]}
          visual={<InsiderVisual />}
          align="left"
        />

        <FeatureRow
          tag="Special situations"
          title={
            <>
              Track every <em className="italic">arbitrage</em>
              <br /> on the street
            </>
          }
          body="Open offers, buybacks, demergers, rights issues — with timelines, key dates, estimated arbitrage returns and risk flags. The kind of corner-of-the-market opportunities serious investors actually trade."
          bullets={[
            "Estimated arbitrage return per situation",
            "Timeline to record / closing date",
            "Risk flags, ratio, eligibility — pre-computed",
          ]}
          visual={<SpecialSitsVisual />}
          align="right"
        />

        <FeatureRow
          tag="Screener"
          title={
            <>
              Find <em className="italic">hidden gems</em>
              <br /> in five filters
            </>
          }
          body="Forty-plus quality, valuation and ownership filters. Pre-built views like &lsquo;Cheap quality&rsquo;, &lsquo;Promoter accumulation&rsquo; and &lsquo;Low-debt compounder&rsquo; let you go from idea to a working watchlist in minutes."
          bullets={[
            "Quality score with a colour-coded breakdown",
            "Promoter holding, debt and earnings trends",
            "Pre-built views you can clone and customise",
          ]}
          visual={<ScreenerVisual />}
          align="left"
        />
      </div>
    </section>
  );
}

function FeatureRow({
  tag,
  title,
  body,
  bullets,
  visual,
  align,
}: {
  tag: string;
  title: React.ReactNode;
  body: string;
  bullets: string[];
  visual: React.ReactNode;
  align: "left" | "right";
}) {
  return (
    <div
      className="grid items-center gap-12 border-b py-20 md:grid-cols-2 md:gap-14 md:py-24"
      style={{ borderColor: "var(--color-paper-3)" }}
    >
      <InView className={align === "right" ? "md:order-2" : ""}>
        <div
          className="mb-3 text-[10.5px] font-medium uppercase tracking-[0.12em]"
          style={{ color: "var(--color-green-deep)" }}
        >
          {tag}
        </div>
        <h3
          className="text-[clamp(26px,3.4vw,38px)] font-normal leading-[1.1] tracking-[-0.02em] text-ink"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          {title}
        </h3>
        <p
          className="mt-4 max-w-[460px] text-[14px] font-light leading-[1.7]"
          style={{ color: "var(--color-ink-2)" }}
        >
          {body}
        </p>
        <ul className="mt-5 flex flex-col gap-2">
          {bullets.map((b) => (
            <li
              key={b}
              className="flex items-start gap-2.5 text-[13px]"
              style={{ color: "var(--color-ink-2)" }}
            >
              <span
                aria-hidden
                className="mt-[7px] inline-flex size-2 shrink-0 rounded-full border"
                style={{
                  background: "var(--color-green-bg)",
                  borderColor: "rgba(13,138,51,0.4)",
                }}
              />
              {b}
            </li>
          ))}
        </ul>
      </InView>
      <InView
        delay={0.08}
        className={align === "right" ? "md:order-1" : ""}
      >
        {visual}
      </InView>
    </div>
  );
}
