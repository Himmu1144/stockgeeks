import { TICKERS } from "@/lib/market-data";

export function TickerBar() {
  // Double the array to enable seamless infinite loop
  const items = [...TICKERS, ...TICKERS];

  return (
    <div
      className="relative w-full overflow-hidden border-y"
      style={{
        background: "var(--color-terminal)",
        borderColor: "rgba(255,255,255,0.04)",
      }}
    >
      <div className="ticker-track flex w-max gap-10 py-2 will-change-transform">
        {items.map((t, i) => (
          <div
            key={i}
            className="flex shrink-0 items-center gap-2 text-[11px] tracking-wide"
          >
            <span
              className="font-mono"
              style={{ color: "rgba(255,255,255,0.42)" }}
            >
              {t.symbol}
            </span>
            <span
              className="font-mono"
              style={{ color: "rgba(232,228,217,0.92)" }}
            >
              {t.value}
            </span>
            <span
              className="font-mono"
              style={{
                color:
                  t.direction === "up"
                    ? "var(--color-up)"
                    : "var(--color-down)",
              }}
            >
              {t.changePct}
            </span>
          </div>
        ))}
      </div>

      {/* Edge fade — softens the wrap, makes the loop feel less mechanical */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 w-16"
        style={{
          background: "linear-gradient(to right, var(--color-terminal), transparent)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 w-16"
        style={{
          background: "linear-gradient(to left, var(--color-terminal), transparent)",
        }}
      />

      <style>{`
        .ticker-track {
          animation: ticker-scroll 56s linear infinite;
        }
        .ticker-track:hover {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .ticker-track {
            animation: none;
            transform: none;
          }
        }
      `}</style>
    </div>
  );
}
