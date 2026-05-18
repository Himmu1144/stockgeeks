// A faint stylised chart line that drifts horizontally behind the hero copy.
// Rendered inside the Hero component so it stays scoped to that section.
export function HeroBgChart() {
  return (
    <div className="hero-bg-chart" aria-hidden>
      <svg
        viewBox="0 0 1600 400"
        preserveAspectRatio="none"
        className="hero-bg-chart-svg"
      >
        <defs>
          <linearGradient id="hero-chart-fade" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="var(--color-green-deep)" stopOpacity="0" />
            <stop offset="20%" stopColor="var(--color-green-deep)" stopOpacity="1" />
            <stop offset="80%" stopColor="var(--color-green-deep)" stopOpacity="1" />
            <stop offset="100%" stopColor="var(--color-green-deep)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <polyline
          fill="none"
          stroke="url(#hero-chart-fade)"
          strokeWidth="1.4"
          points="0,260 80,240 160,275 240,220 320,235 400,180 480,205 560,155 640,170 720,130 800,150 880,108 960,128 1040,82 1120,100 1200,62 1280,80 1360,46 1440,62 1520,30 1600,42"
        />
        <polyline
          fill="none"
          stroke="url(#hero-chart-fade)"
          strokeWidth="0.9"
          points="0,300 80,290 160,310 240,272 320,288 400,238 480,260 560,212 640,232 720,184 800,205 880,158 960,178 1040,128 1120,148 1200,108 1280,128 1360,86 1440,108 1520,72 1600,92"
        />
      </svg>
      <style>{`
        .hero-bg-chart {
          position: absolute;
          inset: 0;
          z-index: 0;
          pointer-events: none;
          opacity: 0.085;
          overflow: hidden;
          mask-image: linear-gradient(to bottom, black 30%, transparent 100%);
          -webkit-mask-image: linear-gradient(to bottom, black 30%, transparent 100%);
        }
        .hero-bg-chart-svg {
          position: absolute;
          inset: 0;
          width: 110%;
          height: 100%;
          animation: hero-chart-drift 38s ease-in-out infinite alternate;
          will-change: transform;
        }
        @keyframes hero-chart-drift {
          from { transform: translateX(-3%); }
          to { transform: translateX(0%); }
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-bg-chart-svg { animation: none; }
        }
      `}</style>
    </div>
  );
}
