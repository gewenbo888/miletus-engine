"use client";
import { useEffect, useRef } from "react";

// A slow celestial-navigation field: drifting stars, a faint constellation grid,
// and an occasional sweep — the sky the Milesians learned to read.
export function StarField() {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    let raf = 0, t = 0;
    let stars: { x: number; y: number; r: number; tw: number; sp: number }[] = [];

    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      c.width = window.innerWidth * dpr;
      c.height = window.innerHeight * dpr;
      c.style.width = window.innerWidth + "px";
      c.style.height = window.innerHeight + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.floor((window.innerWidth * window.innerHeight) / 9000);
      stars = Array.from({ length: count }).map(() => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: Math.random() * 1.3 + 0.2,
        tw: Math.random() * Math.PI * 2,
        sp: 0.004 + Math.random() * 0.01,
      }));
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      const w = window.innerWidth, h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        s.tw += s.sp;
        const a = 0.25 + (Math.sin(s.tw) * 0.5 + 0.5) * 0.6;
        const gold = s.r > 1.1;
        ctx.beginPath();
        ctx.fillStyle = gold ? `rgba(201,162,75,${a})` : `rgba(160,210,220,${a})`;
        ctx.arc(s.x + Math.sin(t / 900 + s.y) * 0.4, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      t++;
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className="fixed inset-0 -z-10 pointer-events-none opacity-70"
    />
  );
}
