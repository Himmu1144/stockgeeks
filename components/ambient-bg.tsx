// Full-page ambient background. Three layers:
//   1. Dot-matrix grid that slowly drifts upward
//   2. SVG fractal-noise overlay (multiply blend) for analog texture
// The hero chart-line silhouette lives inside the Hero component
// so it sits inside the hero region only.

export function AmbientBg() {
  return (
    <>
      <div className="ambient-dots" aria-hidden />
      <div className="ambient-noise" aria-hidden />
      <style>{`
        .ambient-dots {
          position: fixed;
          inset: -60px;
          z-index: 0;
          pointer-events: none;
          background-image:
            radial-gradient(circle at center, rgba(13, 13, 15, 0.16) 1px, transparent 1.4px);
          background-size: 22px 22px;
          mask-image: radial-gradient(ellipse 80% 55% at 50% 28%, black 0%, transparent 78%);
          -webkit-mask-image: radial-gradient(ellipse 80% 55% at 50% 28%, black 0%, transparent 78%);
          animation: dots-drift 50s linear infinite;
          will-change: transform;
        }
        @keyframes dots-drift {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(0, -22px, 0); }
        }
        .ambient-noise {
          position: fixed;
          inset: 0;
          z-index: 0;
          pointer-events: none;
          opacity: 0.045;
          background-image: url("data:image/svg+xml;utf8,%3Csvg viewBox='0 0 240 240' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
          background-size: 240px 240px;
          mix-blend-mode: multiply;
        }
        @media (prefers-reduced-motion: reduce) {
          .ambient-dots { animation: none; }
        }
      `}</style>
    </>
  );
}
