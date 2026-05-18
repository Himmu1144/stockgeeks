import { CountUp } from "./count-up";

export function StatsStrip() {
  return (
    <section
      className="w-full border-y"
      style={{
        background: "var(--color-paper-2)",
        borderColor: "var(--color-paper-3)",
      }}
    >
      <div
        className="mx-auto grid grid-cols-2 gap-y-6 px-8 py-7 md:grid-cols-4 md:gap-y-0"
        style={{ maxWidth: "var(--container-max)" }}
      >
        <Stat
          number={
            <CountUp
              to={12400}
              suffix="+"
              className="text-[30px] leading-[1.1] tracking-[-0.02em]"
            />
          }
          label="Investors on platform"
        />
        <Stat
          number={
            <CountUp
              to={840}
              prefix="₹"
              suffix=" Cr+"
              className="text-[30px] leading-[1.1] tracking-[-0.02em]"
            />
          }
          label="Insider deals tracked / mo"
        />
        <Stat
          number={
            <CountUp
              to={47}
              suffix="+"
              className="text-[30px] leading-[1.1] tracking-[-0.02em]"
            />
          }
          label="Data points per stock"
        />
        <Stat
          number={
            <span className="text-[30px] leading-[1.1] tracking-[-0.02em]">
              Daily
            </span>
          }
          label="BSE & NSE refresh"
        />
      </div>
    </section>
  );
}

function Stat({
  number,
  label,
}: {
  number: React.ReactNode;
  label: string;
}) {
  return (
    <div
      className="flex flex-col items-center text-center md:border-l md:first:border-l-0"
      style={{ borderColor: "var(--color-paper-3)" }}
    >
      <div
        className="text-ink"
        style={{ fontFamily: "var(--font-serif)" }}
      >
        {number}
      </div>
      <div
        className="mt-1 text-[11px] uppercase tracking-[0.08em]"
        style={{ color: "var(--color-ink-3)" }}
      >
        {label}
      </div>
    </div>
  );
}
