"use client";

import { useEffect, useRef } from "react";
import { CANDLES } from "@/lib/market-data";

// Signature animation: a thin candlestick chart at the top of the viewport.
// All candles are drawn at low opacity; as the user scrolls, candles
// progressively "light up" left-to-right — using a masked overlay.
export function ScrollProgress() {
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ticking = false;

    const update = () => {
      const el = overlayRef.current;
      if (!el) return;
      const max =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      el.style.transform = `translate3d(${pct * 100}%, 0, 0)`;
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", update);
    };
  }, []);

  // Layout candles across a 1000-unit-wide viewBox
  const totalWidth = 1000;
  const bandWidth = totalWidth / CANDLES.length;
  const candleBodyW = bandWidth * 0.55;
  const innerH = 14;
  const padY = 1;

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-x-0 top-0 z-50"
      style={{ height: "14px" }}
    >
      {/* Base layer: faded candles (full width, low contrast) */}
      <svg
        viewBox={`0 0 ${totalWidth} ${innerH}`}
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
        style={{ opacity: 0.16 }}
      >
        {renderCandles(CANDLES, bandWidth, candleBodyW, innerH, padY)}
      </svg>

      {/* Bright layer: same candles, revealed by an overlay that hides
          the unscrolled portion. The overlay slides right as you scroll. */}
      <div className="absolute inset-0 overflow-hidden">
        <svg
          viewBox={`0 0 ${totalWidth} ${innerH}`}
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          {renderCandles(CANDLES, bandWidth, candleBodyW, innerH, padY)}
        </svg>
        <div
          ref={overlayRef}
          className="absolute inset-y-0 left-0 right-0 will-change-transform"
          style={{
            background:
              "linear-gradient(to right, var(--color-paper) 0%, var(--color-paper) 92%, rgba(246,245,240,0) 100%)",
            transform: "translate3d(0%, 0, 0)",
          }}
        />
      </div>
    </div>
  );
}

function renderCandles(
  candles: typeof CANDLES,
  bandWidth: number,
  bodyW: number,
  innerH: number,
  padY: number,
) {
  // Normalize 0–100 → innerH range (inverted: lower OHLC = higher y)
  const toY = (v: number) => padY + (1 - v / 100) * (innerH - padY * 2);

  return candles.map((c, i) => {
    const xCenter = i * bandWidth + bandWidth / 2;
    const isUp = c.c >= c.o;
    const color = isUp ? "var(--color-green-deep)" : "#c43626";
    const bodyTop = toY(Math.max(c.o, c.c));
    const bodyBot = toY(Math.min(c.o, c.c));
    const wickTop = toY(c.h);
    const wickBot = toY(c.l);

    return (
      <g key={i}>
        <line
          x1={xCenter}
          x2={xCenter}
          y1={wickTop}
          y2={wickBot}
          stroke={color}
          strokeWidth={1}
        />
        <rect
          x={xCenter - bodyW / 2}
          y={bodyTop}
          width={bodyW}
          height={Math.max(1.2, bodyBot - bodyTop)}
          fill={color}
        />
      </g>
    );
  });
}
