"use client";

import { useState, useRef, useEffect, useCallback } from "react";

const TESTIMONIALS = [
  { quote: "Spotted a promoter buying cluster in the EV supply chain 3 weeks before the sector re-rated.", name: "Rahul S.", role: "Smallcap investor", city: "Bengaluru" },
  { quote: "Made 14% on the TCS buyback arb in six weeks — the timeline and risk flags made it easy.", name: "Anika M.", role: "PMS analyst", city: "Mumbai" },
  { quote: "I go from idea to conviction in ten minutes instead of two hours of switching between tabs.", name: "Karan D.", role: "Retail trader", city: "Pune" },
  { quote: "The screener found me 3 low-debt compounders I'd never heard of. Two are up 40% since.", name: "Priya R.", role: "Angel investor", city: "Delhi" },
  { quote: "Open offer alerts alone have paid for my subscription ten times over.", name: "Vikram T.", role: "Full-time trader", city: "Chennai" },
  { quote: "Finally a platform that treats retail investors like professionals, not beginners.", name: "Sneha K.", role: "CA & investor", city: "Hyderabad" },
  { quote: "The block deal tracker caught a ₹200 Cr institutional entry that nobody was talking about.", name: "Arjun P.", role: "Fund manager", city: "Mumbai" },
  { quote: "Sunday reports are the best 7 minutes of my week. Actionable, concise, no filler.", name: "Meera J.", role: "Startup founder", city: "Bangalore" },
];

const REAL_POSITIONS = [
  { top: "2%", left: "4%", rotate: -4, z: 10 },
  { top: "8%", left: "28%", rotate: 3, z: 12 },
  { top: "0%", left: "52%", rotate: -2, z: 11 },
  { top: "5%", left: "76%", rotate: 5, z: 10 },
  { top: "42%", left: "8%", rotate: 3, z: 11 },
  { top: "38%", left: "34%", rotate: -5, z: 12 },
  { top: "44%", left: "56%", rotate: 2, z: 10 },
  { top: "40%", left: "78%", rotate: -3, z: 11 },
];

const NPC_CARDS = [
  { top: "-5%", left: "-2%", rotate: 5, z: 2 },
  { top: "-3%", left: "20%", rotate: -6, z: 1 },
  { top: "-4%", left: "42%", rotate: 7, z: 2 },
  { top: "-2%", left: "64%", rotate: -4, z: 1 },
  { top: "-5%", left: "84%", rotate: 6, z: 2 },
  { top: "15%", left: "5%", rotate: -8, z: 2 },
  { top: "12%", left: "30%", rotate: 5, z: 1 },
  { top: "18%", left: "54%", rotate: -6, z: 2 },
  { top: "14%", left: "76%", rotate: 7, z: 1 },
  { top: "10%", left: "92%", rotate: -5, z: 2 },
  { top: "32%", left: "-4%", rotate: 6, z: 1 },
  { top: "35%", left: "18%", rotate: -7, z: 2 },
  { top: "30%", left: "40%", rotate: 4, z: 1 },
  { top: "33%", left: "62%", rotate: -8, z: 2 },
  { top: "36%", left: "85%", rotate: 5, z: 1 },
  { top: "50%", left: "8%", rotate: -5, z: 2 },
  { top: "48%", left: "32%", rotate: 8, z: 1 },
  { top: "52%", left: "55%", rotate: -6, z: 2 },
  { top: "50%", left: "78%", rotate: 4, z: 1 },
  { top: "46%", left: "94%", rotate: -7, z: 2 },
  { top: "66%", left: "-2%", rotate: 7, z: 1 },
  { top: "68%", left: "22%", rotate: -5, z: 2 },
  { top: "64%", left: "46%", rotate: 6, z: 1 },
  { top: "70%", left: "68%", rotate: -8, z: 2 },
  { top: "66%", left: "88%", rotate: 5, z: 1 },
];

const REPEL_RADIUS = 200;
const REPEL_STRENGTH = 70;

export function SocialProof() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const npcRefs = useRef<(HTMLDivElement | null)[]>([]);
  const mouseRef = useRef({ x: -9999, y: -9999 });
  const offsetsRef = useRef<{ x: number; y: number }[]>(NPC_CARDS.map(() => ({ x: 0, y: 0 })));
  const rafRef = useRef<number>(0);

  const timeRef = useRef(0);

  const animate = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;

    timeRef.current += 0.01;
    const t = timeRef.current;

    const rect = container.getBoundingClientRect();
    const mx = mouseRef.current.x - rect.left;
    const my = mouseRef.current.y - rect.top;

    for (let i = 0; i < NPC_CARDS.length; i++) {
      const el = npcRefs.current[i];
      if (!el) continue;

      const elRect = el.getBoundingClientRect();
      const cx = elRect.left + elRect.width / 2 - rect.left;
      const cy = elRect.top + elRect.height / 2 - rect.top;

      const dx = cx - mx;
      const dy = cy - my;
      const dist = Math.sqrt(dx * dx + dy * dy);

      // Ambient floating drift (unique per card, slower + wider)
      const phase = i * 2.1;
      const floatX = Math.sin(t * 0.6 + phase) * 25 + Math.cos(t * 0.3 + phase * 1.4) * 10;
      const floatY = Math.cos(t * 0.5 + phase * 0.8) * 18 + Math.sin(t * 0.25 + phase * 1.7) * 8;

      // Repulsion from cursor
      let repelX = 0;
      let repelY = 0;

      if (dist < REPEL_RADIUS && dist > 0) {
        const force = (1 - dist / REPEL_RADIUS) * REPEL_STRENGTH;
        repelX = (dx / dist) * force;
        repelY = (dy / dist) * force;
      }

      const targetX = floatX + repelX;
      const targetY = floatY + repelY;

      // Lerp towards target
      offsetsRef.current[i].x += (targetX - offsetsRef.current[i].x) * 0.12;
      offsetsRef.current[i].y += (targetY - offsetsRef.current[i].y) * 0.12;

      const ox = offsetsRef.current[i].x;
      const oy = offsetsRef.current[i].y;
      const rot = NPC_CARDS[i].rotate + Math.sin(t * 0.2 + phase) * 2;

      el.style.transform = `translate(${ox}px, ${oy}px) rotate(${rot}deg)`;
    }

    rafRef.current = requestAnimationFrame(animate);
  }, []);

  useEffect(() => {
    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [animate]);

  const onMouseMove = useCallback((e: React.MouseEvent) => {
    mouseRef.current = { x: e.clientX, y: e.clientY };
  }, []);

  const onMouseLeave = useCallback(() => {
    mouseRef.current = { x: -9999, y: -9999 };
  }, []);

  return (
    <section
      className="relative w-full overflow-hidden border-y"
      style={{
        background: "var(--color-paper-2)",
        borderColor: "var(--color-paper-3)",
      }}
    >
      <div
        className="mx-auto px-8 py-12 md:py-14"
        style={{ maxWidth: "var(--container-max)" }}
      >
        {/* Header */}
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <div
            className="text-[10.5px] font-medium uppercase tracking-[0.12em]"
            style={{ color: "var(--color-green-deep)" }}
          >
            From the community
          </div>
          <h2
            className="mt-3 text-[clamp(24px,3.2vw,36px)] font-normal leading-[1.15] tracking-[-0.02em] text-ink"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            <em className="italic">Real signals</em>, real returns.
          </h2>
        </div>

        {/* Jumbled billboard */}
        <div
          ref={containerRef}
          className="relative mx-auto"
          style={{ height: "300px", maxWidth: "960px" }}
          onMouseMove={onMouseMove}
          onMouseLeave={onMouseLeave}
          data-cursor="hot"
        >
          {/* NPC cards — repelled by cursor */}
          {NPC_CARDS.map((pos, i) => (
            <div
              key={`npc-${i}`}
              ref={(el) => { npcRefs.current[i] = el; }}
              className="absolute h-[90px] w-[180px] rounded-lg border will-change-transform"
              style={{
                top: pos.top,
                left: pos.left,
                zIndex: pos.z,
                transform: `rotate(${pos.rotate}deg)`,
                background: "var(--color-paper)",
                borderColor: "var(--color-paper-3)",
                opacity: 0.4,
                transition: "none",
              }}
            >
              <div className="p-3">
                <div className="h-[6px] w-[75%] rounded-full" style={{ background: "var(--color-paper-3)" }} />
                <div className="mt-1.5 h-[6px] w-[60%] rounded-full" style={{ background: "var(--color-paper-3)" }} />
                <div className="mt-1.5 h-[6px] w-[50%] rounded-full" style={{ background: "var(--color-paper-3)" }} />
                <div className="mt-3 flex items-center gap-1.5">
                  <div className="size-4 rounded-full" style={{ background: "var(--color-paper-3)" }} />
                  <div className="h-[5px] w-[40px] rounded-full" style={{ background: "var(--color-paper-3)" }} />
                </div>
              </div>
            </div>
          ))}

          {/* Real testimonial cards — on top, hoverable */}
          {TESTIMONIALS.map((t, i) => {
            const pos = REAL_POSITIONS[i];
            const isHovered = hoveredIdx === i;

            return (
              <div
                key={i}
                className="absolute w-[200px] cursor-default rounded-lg border p-4 md:w-[220px]"
                onMouseEnter={() => setHoveredIdx(i)}
                onMouseLeave={() => setHoveredIdx(null)}
                style={{
                  top: pos.top,
                  left: pos.left,
                  zIndex: isHovered ? 30 : pos.z,
                  transform: `rotate(${isHovered ? 0 : pos.rotate}deg) scale(${isHovered ? 1.08 : 1}) translateY(${isHovered ? -10 : 0}px)`,
                  background: "var(--color-paper)",
                  borderColor: isHovered ? "var(--color-green-deep)" : "var(--color-paper-3)",
                  boxShadow: isHovered
                    ? "0 24px 48px -12px rgba(13,13,15,0.2), 0 0 0 1px rgba(13,138,51,0.2)"
                    : "0 2px 8px -2px rgba(13,13,15,0.07)",
                  transition: "transform 0.3s cubic-bezier(0.16,1,0.3,1), box-shadow 0.3s ease, border-color 0.25s ease",
                }}
              >
                <p
                  className="text-[11px] leading-[1.55]"
                  style={{
                    fontFamily: "var(--font-serif)",
                    color: "var(--color-ink-2)",
                    fontStyle: "italic",
                  }}
                >
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-3 flex items-center gap-2">
                  <div
                    className="flex size-5 items-center justify-center rounded-full text-[8px] font-medium"
                    style={{ background: "var(--color-ink)", color: "var(--color-paper)" }}
                  >
                    {t.name[0]}
                  </div>
                  <div>
                    <div className="text-[10px] font-medium text-ink">{t.name}</div>
                    <div className="text-[9px]" style={{ color: "var(--color-ink-3)" }}>
                      {t.role}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Credibility strip */}
        <div
          className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 border-t pt-5 text-[11px]"
          style={{ borderColor: "var(--color-paper-3)", color: "var(--color-ink-3)" }}
        >
          <CredItem value="12,400+" label="Active investors" />
          <Dot />
          <CredItem value="4.8/5" label="Rating" />
          <Dot />
          <CredItem value="94%" label="Annual renewal" />
          <Dot />
          <CredItem value="₹840 Cr" label="Tracked / month" />
        </div>
      </div>
    </section>
  );
}

function CredItem({ value, label }: { value: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className="font-medium text-ink" style={{ fontFamily: "var(--font-mono)" }}>{value}</span>
      <span>{label}</span>
    </span>
  );
}

function Dot() {
  return (
    <span aria-hidden className="hidden size-1 rounded-full md:inline-block" style={{ background: "var(--color-paper-3)" }} />
  );
}
