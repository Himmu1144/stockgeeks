"use client";

import { useEffect, useRef, useState } from "react";
import Lottie from "lottie-react";

export function BullWalk() {
  const [animData, setAnimData] = useState<object | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetch("/bull-running.json")
      .then((r) => r.json())
      .then(setAnimData)
      .catch(() => {});
  }, []);

  if (!animData) return null;

  return (
    <div
      ref={containerRef}
      className="bull-walk-container"
      aria-hidden
    >
      <div className="bull-walk-line" />
      <div className="bull-walk-runner">
        <Lottie
          animationData={animData}
          loop
          autoplay
          style={{ width: 150, height: 150 }}
        />
      </div>
      <style>{`
        .bull-walk-container {
          position: relative;
          width: 100%;
          max-width: var(--container-max);
          margin: 0 auto;
          height: 120px;
          pointer-events: none;
          padding: 0 32px;
        }
        .bull-walk-line {
          position: absolute;
          bottom: 20px;
          left: 32px;
          right: 32px;
          height: 1px;
          background: var(--color-paper-3);
        }
        .bull-walk-runner {
          position: absolute;
          bottom: -40px;
          animation: bull-run 10s linear infinite;
        }
        @keyframes bull-run {
          0% { left: 32px; }
          100% { left: calc(100% - 180px); }
        }
        @media (prefers-reduced-motion: reduce) {
          .bull-walk-runner { animation: none; display: none; }
        }
      `}</style>
    </div>
  );
}
