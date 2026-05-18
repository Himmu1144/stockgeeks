"use client";

import { useEffect, useRef } from "react";

const MONEY_SVG = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><rect x="1" y="4" width="22" height="16" rx="2" stroke="var(--color-green-deep)" stroke-width="1.5" fill="rgba(13,138,51,0.1)"/><circle cx="12" cy="12" r="4" stroke="var(--color-green-deep)" stroke-width="1.2" fill="rgba(13,138,51,0.15)"/><path d="M12 9.5v5M13.5 10.5c0 0-0.8-0.7-1.5-0.7s-1.5 0.5-1.5 1.2 0.7 1.1 1.5 1.3 1.5 0.6 1.5 1.3-0.8 1.2-1.5 1.2-1.5-0.7-1.5-0.7" stroke="var(--color-green-deep)" stroke-width="1" stroke-linecap="round"/><circle cx="4.5" cy="12" r="1" fill="var(--color-green-deep)" opacity="0.4"/><circle cx="19.5" cy="12" r="1" fill="var(--color-green-deep)" opacity="0.4"/></svg>`;

interface Particle {
  el: HTMLSpanElement;
  x: number;
  y: number;
  vx: number;
  vy: number;
  rotation: number;
  rotationSpeed: number;
  swayPhase: number;
  swaySpeed: number;
  swayAmp: number;
  life: number;
  maxLife: number;
}

export function Cursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (reduce || coarse) return;

    document.documentElement.classList.add("has-custom-cursor");

    let mx = 0,
      my = 0;
    let rx = 0,
      ry = 0;
    let visible = false;

    let emitLast = 0;
    let emitX = 0,
      emitY = 0;

    const particles: Particle[] = [];
    const GRAVITY = 0.12;
    const MAX_PARTICLES = 24;

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    let raf = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 16.67, 2.5);
      lastTime = now;

      rx = lerp(rx, mx, 0.22);
      ry = lerp(ry, my, 0.22);

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
        ringRef.current.style.opacity = visible ? "0.85" : "0";
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
        dotRef.current.style.opacity = visible ? "1" : "0";
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life += dt;

        if (p.life >= p.maxLife) {
          p.el.remove();
          particles.splice(i, 1);
          continue;
        }

        p.vy += GRAVITY * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.swayPhase += p.swaySpeed * dt;
        p.rotation += p.rotationSpeed * dt;

        const swayOffset = Math.sin(p.swayPhase) * p.swayAmp;
        const progress = p.life / p.maxLife;
        const opacity = progress < 0.1
          ? progress / 0.1
          : 1 - Math.pow((progress - 0.1) / 0.9, 1.8);
        const scale = 0.6 + 0.4 * (1 - progress * 0.5);

        p.el.style.transform = `translate3d(${p.x + swayOffset}px, ${p.y}px, 0) translate(-50%, -50%) rotate(${p.rotation}deg) scale(${scale})`;
        p.el.style.opacity = `${Math.max(0, opacity * 0.85)}`;
      }

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const spawnNote = (x: number, y: number) => {
      const trail = trailRef.current;
      if (!trail) return;

      if (particles.length >= MAX_PARTICLES) {
        const oldest = particles.shift();
        oldest?.el.remove();
      }

      const el = document.createElement("span");
      el.className = "trail-note";
      el.innerHTML = MONEY_SVG;
      trail.appendChild(el);

      particles.push({
        el,
        x,
        y,
        vx: (Math.random() - 0.5) * 0.8,
        vy: -0.5 + Math.random() * 0.3,
        rotation: (Math.random() - 0.5) * 20,
        rotationSpeed: (Math.random() - 0.5) * 3,
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: 0.06 + Math.random() * 0.04,
        swayAmp: 12 + Math.random() * 18,
        life: 0,
        maxLife: 90 + Math.random() * 40,
      });
    };

    const onMove = (e: MouseEvent) => {
      if (!visible) {
        visible = true;
        rx = e.clientX;
        ry = e.clientY;
      }
      mx = e.clientX;
      my = e.clientY;

      const now = performance.now();
      if (now - emitLast < 50) return;
      const dx = mx - emitX;
      const dy = my - emitY;
      if (dx * dx + dy * dy < 28) return;
      emitLast = now;
      emitX = mx;
      emitY = my;

      spawnNote(mx, my);
    };

    const onLeave = () => {
      visible = false;
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseout", (e) => {
      if (!e.relatedTarget) onLeave();
    });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.documentElement.classList.remove("has-custom-cursor");
      particles.forEach((p) => p.el.remove());
    };
  }, []);

  return (
    <>
      <div
        ref={trailRef}
        aria-hidden
        className="cursor-trail-layer"
      />
      <div ref={ringRef} className="cursor-ring" aria-hidden />
      <div ref={dotRef} className="cursor-dot" aria-hidden />
      <style>{`
        html.has-custom-cursor,
        html.has-custom-cursor * {
          cursor: none;
        }
        html.has-custom-cursor input,
        html.has-custom-cursor textarea,
        html.has-custom-cursor select {
          cursor: text;
        }

        .cursor-trail-layer {
          position: fixed;
          inset: 0;
          z-index: 9997;
          pointer-events: none;
          overflow: hidden;
        }
        .cursor-ring {
          position: fixed;
          top: 0;
          left: 0;
          width: 30px;
          height: 30px;
          border: 1.5px solid var(--color-green-deep);
          border-radius: 9999px;
          pointer-events: none;
          z-index: 9998;
          opacity: 0;
          will-change: transform, opacity;
          transition: opacity 200ms ease-out;
        }
        .cursor-dot {
          position: fixed;
          top: 0;
          left: 0;
          width: 5px;
          height: 5px;
          background: var(--color-green);
          border-radius: 9999px;
          pointer-events: none;
          z-index: 10000;
          opacity: 0;
          will-change: transform, opacity;
          box-shadow: 0 0 6px rgba(26, 255, 92, 0.55);
          transition: opacity 150ms ease-out;
        }
        .trail-note {
          position: fixed;
          top: 0;
          left: 0;
          line-height: 0;
          pointer-events: none;
          will-change: transform, opacity;
        }

        @media (prefers-reduced-motion: reduce) {
          .cursor-ring,
          .cursor-dot,
          .cursor-trail-layer {
            display: none;
          }
          html.has-custom-cursor,
          html.has-custom-cursor * {
            cursor: auto;
          }
        }
      `}</style>
    </>
  );
}
