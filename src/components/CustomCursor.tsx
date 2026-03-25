"use client";

import { useEffect, useRef, useState } from "react";

type Point = { x: number; y: number };

const TRAIL_COUNT = 6;

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [pos, setPos] = useState<Point>({ x: 0, y: 0 });
  const [trail, setTrail] = useState<Point[]>(
    Array.from({ length: TRAIL_COUNT }, () => ({ x: 0, y: 0 })),
  );

  const rafRef = useRef<number | null>(null);
  const targetRef = useRef<Point>({ x: 0, y: 0 });

  useEffect(() => {
    const canUse =
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setEnabled(canUse);
    if (!canUse) return;

    document.body.classList.add("custom-cursor-active");

    const onMove = (e: MouseEvent) => {
      targetRef.current = { x: e.clientX, y: e.clientY };
      const t = e.target as HTMLElement | null;
      const interactive = !!t?.closest(
        'a, button, [role="button"], input, textarea, select, [data-cursor="interactive"]',
      );
      setHovering(interactive);
    };
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    const animate = () => {
      setPos((prev) => ({
        x: prev.x + (targetRef.current.x - prev.x) * 0.35,
        y: prev.y + (targetRef.current.y - prev.y) * 0.35,
      }));

      setTrail((prev) => {
        const next = [...prev];
        next[0] = {
          x: next[0].x + (targetRef.current.x - next[0].x) * 0.25,
          y: next[0].y + (targetRef.current.y - next[0].y) * 0.25,
        };
        for (let i = 1; i < next.length; i++) {
          next[i] = {
            x: next[i].x + (next[i - 1].x - next[i].x) * 0.25,
            y: next[i].y + (next[i - 1].y - next[i].y) * 0.25,
          };
        }
        return next;
      });

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.body.classList.remove("custom-cursor-active");
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      {trail.map((p, idx) => (
        <div
          key={`trail-${idx}`}
          className="custom-cursor-trail"
          style={
            {
              transform: `translate(${p.x}px, ${p.y}px)`,
              opacity: (TRAIL_COUNT - idx) / (TRAIL_COUNT * 1.8),
              "--trail-scale": `${1 - idx * 0.12}`,
            } as React.CSSProperties
          }
        />
      ))}

      <div
        className={`custom-cursor-core ${hovering ? "is-hover" : ""} ${pressed ? "is-pressed" : ""}`}
        style={{ transform: `translate(${pos.x}px, ${pos.y}px)` }}
      />
    </>
  );
}

