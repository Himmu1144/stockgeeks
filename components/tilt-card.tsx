"use client";

import { useRef, useState, useCallback } from "react";
import { motion, useSpring, useTransform, MotionValue } from "motion/react";

const SPRING = { stiffness: 260, damping: 24, mass: 0.8 };
const MAX_TILT = 14;

function useSmooth(value: number) {
  const spring = useSpring(value, SPRING);
  spring.set(value);
  return spring;
}

export function TiltCard({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState(false);
  const [pos, setPos] = useState({ rx: 0, ry: 0, px: 0.5, py: 0.5 });

  const rotX = useSmooth(hover ? pos.rx : 0);
  const rotY = useSmooth(hover ? pos.ry : 0);
  const glareX = useSmooth(hover ? pos.px : 0.5);
  const glareY = useSmooth(hover ? pos.py : 0.5);

  const shadowX = useTransform(rotY as MotionValue<number>, [-MAX_TILT, MAX_TILT], [12, -12]);
  const shadowY = useTransform(rotX as MotionValue<number>, [-MAX_TILT, MAX_TILT], [-12, 12]);

  const onMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (py - 0.5) * -MAX_TILT * 2;
    const ry = (px - 0.5) * MAX_TILT * 2;
    setPos({ rx, ry, px, py });
  }, []);

  const onEnter = useCallback(() => setHover(true), []);
  const onLeave = useCallback(() => setHover(false), []);

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      style={{ perspective: "900px" }}
    >
      <motion.div
        style={{
          rotateX: rotX as MotionValue<number>,
          rotateY: rotY as MotionValue<number>,
          transformStyle: "preserve-3d",
        }}
        className="relative"
      >
        {children}
        <GlareLayer x={glareX as MotionValue<number>} y={glareY as MotionValue<number>} visible={hover} />
        <DynamicShadow x={shadowX} y={shadowY} visible={hover} />
      </motion.div>
    </div>
  );
}

function GlareLayer({ x, y, visible }: { x: MotionValue<number>; y: MotionValue<number>; visible: boolean }) {
  const bgX = useTransform(x, [0, 1], [0, 100]);
  const bgY = useTransform(y, [0, 1], [0, 100]);

  return (
    <motion.div
      className="pointer-events-none absolute inset-0 rounded-2xl overflow-hidden"
      style={{
        opacity: visible ? 0.12 : 0,
        background: useTransform(
          [bgX, bgY] as MotionValue<number>[],
          ([bx, by]: number[]) =>
            `radial-gradient(circle at ${bx}% ${by}%, rgba(255,255,255,0.8) 0%, transparent 60%)`
        ),
        transition: "opacity 0.3s ease-out",
      }}
    />
  );
}

function DynamicShadow({ x, y, visible }: { x: MotionValue<number>; y: MotionValue<number>; visible: boolean }) {
  return (
    <motion.div
      className="pointer-events-none absolute inset-0 -z-10 rounded-2xl"
      style={{
        opacity: visible ? 1 : 0.6,
        boxShadow: useTransform(
          [x, y] as MotionValue<number>[],
          ([sx, sy]: number[]) =>
            `${sx}px ${sy}px 40px -8px rgba(13,13,15,0.22), 0 8px 24px -12px rgba(13,13,15,0.12)`
        ),
        transition: "opacity 0.3s ease-out",
      }}
    />
  );
}
