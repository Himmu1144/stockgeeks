import { INSIDER_FEED } from "@/lib/market-data";

export function DashboardPreview() {
  return (
    <div
      className="relative overflow-hidden rounded-[14px] border p-[14px]"
      style={{
        background: "rgb(11, 12, 15)",
        color: "rgba(255, 255, 255, 0.92)",
        borderColor: "rgba(255, 255, 255, 0.08)",
        boxShadow:
          "0 32px 70px -30px rgba(13,13,15,0.55), 0 12px 28px -10px rgba(13,13,15,0.25)",
      }}
    >
      {/* Top bar */}
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <LogoMark />
          <span
            className="rounded-[3px] border px-1.5 py-[3px] text-[9px] tracking-[0.18em]"
            style={{
              fontFamily: "var(--font-mono)",
              color: "rgba(255,255,255,0.3)",
              borderColor: "rgba(255,255,255,0.08)",
            }}
          >
            DESK · LIVE
          </span>
        </div>
        <span
          className="flex items-center gap-1.5 text-[10px] tracking-[0.18em]"
          style={{
            fontFamily: "var(--font-mono)",
            color: "rgba(255,255,255,0.55)",
          }}
        >
          <PulseDot />
          REAL-TIME
        </span>
      </div>

      {/* Metric grid */}
      <div
        className="mb-2.5 grid grid-cols-[1.4fr_1fr_1fr] overflow-hidden rounded-lg border"
        style={{
          gap: "1px",
          background: "rgba(255,255,255,0.08)",
          borderColor: "rgba(255,255,255,0.08)",
        }}
      >
        <NiftyCard />
        <SentimentCard />
        <FiiCard />
      </div>

      {/* Insider feed */}
      <div
        className="rounded-lg border p-[6px_12px]"
        style={{
          background: "rgba(255,255,255,0.02)",
          borderColor: "rgba(255,255,255,0.08)",
        }}
      >
        <div className="flex items-center justify-between pb-1">
          <span
            className="text-[8px] tracking-[0.2em]"
            style={{
              fontFamily: "var(--font-mono)",
              color: "rgba(255,255,255,0.55)",
            }}
          >
            INSIDERS · LAST 24H
          </span>
          <span
            className="text-[8px] tracking-[0.1em]"
            style={{
              fontFamily: "var(--font-mono)",
              color: "rgb(26, 255, 92)",
            }}
          >
            NET +₹191 Cr · 24H
          </span>
        </div>
        <div className="relative" style={{ height: 130, overflow: "hidden" }}>
          {INSIDER_FEED.slice(0, 3).map((row, i) => {
            const isBuy = row.type === "BUY";
            const idx = String(INSIDER_FEED.slice(0, 3).length - i).padStart(2, "0");
            return (
              <div
                key={i}
                className="grid items-center gap-2 rounded-md px-1.5 py-2"
                style={{
                  gridTemplateColumns: "16px 1fr auto auto",
                  borderBottom:
                    i < 2 ? "1px solid rgba(255,255,255,0.08)" : "none",
                }}
              >
                <span
                  className="text-[8px]"
                  style={{
                    fontFamily: "var(--font-mono)",
                    color: "rgba(255,255,255,0.3)",
                  }}
                >
                  {idx}
                </span>
                <div style={{ minWidth: 0 }}>
                  <div
                    className="text-[11.5px] font-medium"
                    style={{ color: "rgba(255,255,255,0.92)" }}
                  >
                    {row.company}
                  </div>
                  <div
                    className="text-[8px] tracking-[0.14em]"
                    style={{
                      fontFamily: "var(--font-mono)",
                      color: "rgba(255,255,255,0.3)",
                    }}
                  >
                    {row.ticker} · {row.role} · {row.time}
                  </div>
                </div>
                <span
                  className="rounded-[3px] px-1.5 py-[2px] text-[8.5px] font-semibold tracking-[0.16em]"
                  style={{
                    fontFamily: "var(--font-mono)",
                    background: isBuy
                      ? "rgba(26,255,92,0.16)"
                      : "rgba(255,77,106,0.14)",
                    color: isBuy ? "rgb(26,255,92)" : "rgb(255,77,106)",
                  }}
                >
                  {row.type}
                </span>
                <span
                  className="text-right text-[11px] tabular-nums"
                  style={{
                    fontFamily: "var(--font-mono)",
                    color: isBuy ? "rgb(26,255,92)" : "rgb(255,77,106)",
                    minWidth: 72,
                  }}
                >
                  {row.value}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom mini cards */}
      <div className="mt-2.5 flex gap-2">
        <div
          className="flex flex-1 items-center justify-between rounded-lg border px-2.5 py-2"
          style={{
            background: "rgba(26,255,92,0.05)",
            borderColor: "rgba(26,255,92,0.18)",
          }}
        >
          <span className="text-[10.5px]" style={{ color: "rgba(255,255,255,0.92)" }}>
            <span
              className="mr-1 text-[14px]"
              style={{ fontFamily: "var(--font-mono)", color: "rgb(26,255,92)" }}
            >
              12
            </span>
            block deals
          </span>
          <span
            className="text-[9px] tracking-[0.1em]"
            style={{ fontFamily: "var(--font-mono)", color: "rgba(255,255,255,0.55)" }}
          >
            ₹4,200 Cr
          </span>
        </div>
        <div
          className="flex flex-1 items-center justify-between rounded-lg border px-2.5 py-2"
          style={{
            background: "rgba(255,255,255,0.03)",
            borderColor: "rgba(255,255,255,0.08)",
          }}
        >
          <span className="text-[10.5px]" style={{ color: "rgba(255,255,255,0.92)" }}>
            <span
              className="mr-1 text-[14px]"
              style={{ fontFamily: "var(--font-mono)", color: "rgba(255,255,255,0.92)" }}
            >
              3
            </span>
            special situations
          </span>
          <span
            className="text-[9px] tracking-[0.1em]"
            style={{ fontFamily: "var(--font-mono)", color: "rgba(255,255,255,0.55)" }}
          >
            ACTIVE
          </span>
        </div>
      </div>
    </div>
  );
}

function LogoMark() {
  return (
    <span
      className="inline-flex items-center gap-1.5 text-[10.5px] font-bold tracking-[0.14em]"
      style={{ color: "#fff" }}
    >
      <svg
        width="16.5"
        height="16.5"
        viewBox="0 0 28 28"
        fill="none"
        aria-hidden
      >
        <path
          d="M5 8 L11.5 19 L14 15.5 L16.5 19 L23 8"
          stroke="#1AFF5C"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span>STOCK&nbsp;GEEKS</span>
    </span>
  );
}

function PulseDot() {
  return (
    <span className="relative inline-flex size-2">
      <span
        className="absolute inset-0 rounded-full"
        style={{
          background: "rgb(26,255,92)",
          animation: "pulse-dot 1.6s ease-out infinite",
        }}
      />
      <span
        className="absolute inset-[2px] rounded-full"
        style={{
          background: "rgb(26,255,92)",
          boxShadow: "0 0 8px rgb(26,255,92)",
        }}
      />
    </span>
  );
}

function NiftyCard() {
  return (
    <div className="p-[10px_12px]" style={{ background: "rgb(11,12,15)" }}>
      <div
        className="text-[8px] tracking-[0.18em]"
        style={{ fontFamily: "var(--font-mono)", color: "rgba(255,255,255,0.3)" }}
      >
        NIFTY 50
      </div>
      <div className="mt-0.5 flex items-baseline gap-1.5">
        <span
          className="text-[18px] tabular-nums"
          style={{ fontFamily: "var(--font-mono)", color: "rgba(255,255,255,0.92)" }}
        >
          22,463.10
        </span>
        <span
          className="text-[10px]"
          style={{ fontFamily: "var(--font-mono)", color: "rgb(26,255,92)" }}
        >
          +0.74%
        </span>
      </div>
      <div className="mt-1">
        <svg width="100%" height="22" viewBox="0 0 220 26" className="block">
          <polyline
            points="0,26 0,24 17,21 34,22.5 51,18 68,19.6 85,15.2 102,16.7 118,12.3 135,10.8 152,7.9 169,9.3 186,4.9 203,6.4 220,2 220,26"
            fill="#1AFF5C"
            opacity="0.13"
            stroke="none"
          />
          <polyline
            points="0,24 17,21 34,22.5 51,18 68,19.6 85,15.2 102,16.7 118,12.3 135,10.8 152,7.9 169,9.3 186,4.9 203,6.4 220,2"
            fill="none"
            stroke="#1AFF5C"
            strokeWidth="1.6"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </div>
  );
}

function SentimentCard() {
  return (
    <div className="p-[10px_12px]" style={{ background: "rgb(11,12,15)" }}>
      <div
        className="text-[8px] tracking-[0.18em]"
        style={{ fontFamily: "var(--font-mono)", color: "rgba(255,255,255,0.3)" }}
      >
        SENTIMENT
      </div>
      <div className="mt-0.5 flex items-baseline gap-1.5">
        <span
          className="text-[18px]"
          style={{ fontFamily: "var(--font-mono)", color: "rgba(255,255,255,0.92)" }}
        >
          62
        </span>
        <span
          className="text-[9px] tracking-[0.12em]"
          style={{ fontFamily: "var(--font-mono)", color: "rgb(26,255,92)" }}
        >
          GREED
        </span>
      </div>
      <div className="mt-2">
        <div
          className="relative h-1.5 overflow-hidden rounded-full"
          style={{
            background:
              "linear-gradient(90deg, rgb(255,77,106) 0%, rgb(255,170,60) 35%, rgb(255,216,74) 50%, rgb(111,223,126) 70%, rgb(26,255,92) 100%)",
          }}
        >
          <div
            className="absolute -top-[3px] -bottom-[3px] w-[2px]"
            style={{
              left: "62%",
              background: "#fff",
              boxShadow: "0 0 0 2px rgba(0,0,0,0.6)",
            }}
          />
        </div>
        <div
          className="mt-1 flex justify-between text-[8px] tracking-[0.1em]"
          style={{ fontFamily: "var(--font-mono)", color: "rgba(255,255,255,0.3)" }}
        >
          <span>FEAR</span>
          <span>NEUTRAL</span>
          <span>GREED</span>
        </div>
      </div>
    </div>
  );
}

function FiiCard() {
  return (
    <div className="p-[10px_12px]" style={{ background: "rgb(11,12,15)" }}>
      <div
        className="text-[8px] tracking-[0.18em]"
        style={{ fontFamily: "var(--font-mono)", color: "rgba(255,255,255,0.3)" }}
      >
        FII FLOW
      </div>
      <div className="mt-0.5 flex items-baseline gap-1">
        <span
          className="text-[18px] tabular-nums"
          style={{ fontFamily: "var(--font-mono)", color: "rgb(26,255,92)" }}
        >
          +₹2,340
        </span>
        <span
          className="text-[10px]"
          style={{ fontFamily: "var(--font-mono)", color: "rgba(255,255,255,0.55)" }}
        >
          Cr
        </span>
      </div>
      <div
        className="mt-1.5 text-[8.5px] tracking-[0.1em]"
        style={{ fontFamily: "var(--font-mono)", color: "rgba(255,255,255,0.3)" }}
      >
        5D NET{" "}
        <span style={{ color: "rgb(26,255,92)" }}>+₹8,120 Cr</span>
      </div>
    </div>
  );
}
