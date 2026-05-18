import { INSIDER_FEED } from "@/lib/market-data";

export function DashboardPreview() {
  return (
    <div
      className="relative overflow-hidden rounded-2xl border p-4 shadow-[0_30px_60px_-20px_rgba(11,12,15,0.55),0_8px_24px_-8px_rgba(11,12,15,0.35)]"
      style={{
        background: "var(--color-terminal)",
        borderColor: "rgba(255,255,255,0.06)",
      }}
    >
      {/* Top bar */}
      <div className="mb-3 flex items-center justify-between">
        <div
          className="text-[13px]"
          style={{ fontFamily: "var(--font-serif)", color: "rgba(208,203,192,0.95)" }}
        >
          Stock<span style={{ color: "var(--color-green)" }}>Geeks</span>
        </div>
        <div
          className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.08em]"
          style={{ fontFamily: "var(--font-mono)", color: "var(--color-green)" }}
        >
          <span
            className="size-1.5 rounded-full"
            style={{
              background: "var(--color-green)",
              animation: "pulse-dot 2s ease-in-out infinite",
            }}
          />
          Live
        </div>
      </div>

      {/* Metric cards */}
      <div className="mb-3 grid grid-cols-3 gap-1.5">
        <MetricCard label="Nifty 50" value="22,463" sub="+164 · +0.74%" tone="up" />
        <SentimentCard />
        <MetricCard label="FII Flow" value="+₹2,340 Cr" sub="DII +₹810 Cr" tone="up" />
      </div>

      {/* Insider feed */}
      <div
        className="mb-2 text-[9.5px] uppercase tracking-[0.1em]"
        style={{ fontFamily: "var(--font-mono)", color: "rgba(255,255,255,0.32)" }}
      >
        Insider buying — today
      </div>
      <div className="flex flex-col">
        {INSIDER_FEED.map((row, i) => (
          <InsiderRow key={i} row={row} last={i === INSIDER_FEED.length - 1} />
        ))}
      </div>

      {/* Mini cards */}
      <div className="mt-3 grid grid-cols-2 gap-1.5">
        <MiniCard
          label="Block deals today"
          value="12 deals"
          sub="₹4,200 Cr moved"
        />
        <MiniCard
          label="Special situations"
          value="3 active"
          sub="Open offer · Buyback · Demerger"
        />
      </div>
    </div>
  );
}

function MetricCard({
  label,
  value,
  sub,
  tone = "up",
}: {
  label: string;
  value: string;
  sub: string;
  tone?: "up" | "down" | "neutral";
}) {
  const valueColor =
    tone === "up"
      ? "var(--color-up)"
      : tone === "down"
        ? "var(--color-down)"
        : "rgba(232,228,217,0.92)";

  return (
    <div
      className="rounded-lg border px-3 py-2.5"
      style={{
        background: "var(--color-terminal-2)",
        borderColor: "var(--color-terminal-3)",
      }}
    >
      <div
        className="mb-1 text-[8.5px] uppercase tracking-[0.08em]"
        style={{ fontFamily: "var(--font-mono)", color: "rgba(255,255,255,0.32)" }}
      >
        {label}
      </div>
      <div
        className="text-[14px] font-medium leading-tight"
        style={{ fontFamily: "var(--font-mono)", color: valueColor }}
      >
        {value}
      </div>
      <div
        className="mt-0.5 text-[9px]"
        style={{ fontFamily: "var(--font-mono)", color: "rgba(255,255,255,0.36)" }}
      >
        {sub}
      </div>
    </div>
  );
}

function SentimentCard() {
  return (
    <div
      className="rounded-lg border px-3 py-2.5"
      style={{
        background: "var(--color-terminal-2)",
        borderColor: "var(--color-terminal-3)",
      }}
    >
      <div
        className="mb-1 text-[8.5px] uppercase tracking-[0.08em]"
        style={{ fontFamily: "var(--font-mono)", color: "rgba(255,255,255,0.32)" }}
      >
        Sentiment
      </div>
      <div
        className="text-[11.5px] font-medium leading-tight"
        style={{ fontFamily: "var(--font-mono)", color: "var(--color-blue)" }}
      >
        62 — Greed
      </div>
      <div className="relative mt-1.5 h-[5px] overflow-hidden rounded-full">
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, #f43f5e 0%, #f59e0b 45%, #22e85c 100%)",
          }}
        />
        <div
          className="absolute -top-[2px] h-[9px] w-[2px] rounded-sm"
          style={{ background: "#fff", left: "62%", transform: "translateX(-50%)" }}
        />
      </div>
    </div>
  );
}

function InsiderRow({
  row,
  last,
}: {
  row: (typeof INSIDER_FEED)[number];
  last: boolean;
}) {
  const isBuy = row.type === "BUY";
  return (
    <div
      className="flex items-center gap-2 py-1.5"
      style={{
        borderBottom: last ? "none" : "1px solid rgba(255,255,255,0.04)",
      }}
    >
      <div
        className="flex size-6 shrink-0 items-center justify-center rounded-full border text-[7px] font-bold"
        style={{
          fontFamily: "var(--font-mono)",
          background: isBuy
            ? "rgba(34,232,92,0.10)"
            : "rgba(248,113,113,0.10)",
          borderColor: isBuy
            ? "rgba(34,232,92,0.22)"
            : "rgba(248,113,113,0.22)",
          color: isBuy ? "var(--color-up)" : "var(--color-down)",
        }}
      >
        {row.type}
      </div>
      <div className="min-w-0 flex-1">
        <div
          className="flex items-center gap-1.5 text-[10.5px] font-medium"
          style={{ color: "rgba(208,203,192,0.95)" }}
        >
          <span className="truncate">{row.company}</span>
          <span
            className="shrink-0 rounded-sm px-1 py-[1px] text-[7.5px]"
            style={{
              fontFamily: "var(--font-mono)",
              background: isBuy
                ? "rgba(34,232,92,0.10)"
                : "rgba(248,113,113,0.10)",
              color: isBuy ? "var(--color-up)" : "var(--color-down)",
            }}
          >
            {row.role}
          </span>
        </div>
        <div
          className="mt-0.5 truncate text-[8.5px]"
          style={{ fontFamily: "var(--font-mono)", color: "rgba(255,255,255,0.36)" }}
        >
          {row.detail}
        </div>
      </div>
      <div
        className="shrink-0 text-right text-[10.5px] font-medium"
        style={{
          fontFamily: "var(--font-mono)",
          color: isBuy ? "var(--color-up)" : "var(--color-down)",
        }}
      >
        {row.value}
      </div>
    </div>
  );
}

function MiniCard({
  label,
  value,
  sub,
}: {
  label: string;
  value: string;
  sub: string;
}) {
  return (
    <div
      className="rounded-lg border px-3 py-2.5"
      style={{
        background: "var(--color-terminal-2)",
        borderColor: "var(--color-terminal-3)",
      }}
    >
      <div
        className="mb-1 text-[8.5px] uppercase tracking-[0.08em]"
        style={{ fontFamily: "var(--font-mono)", color: "rgba(255,255,255,0.32)" }}
      >
        {label}
      </div>
      <div
        className="text-[12px] font-medium leading-tight"
        style={{ color: "rgba(208,203,192,0.95)" }}
      >
        {value}
      </div>
      <div
        className="mt-0.5 text-[8.5px]"
        style={{ fontFamily: "var(--font-mono)", color: "rgba(255,255,255,0.36)" }}
      >
        {sub}
      </div>
    </div>
  );
}
