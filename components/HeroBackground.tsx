'use client';

import { useEffect, useRef } from 'react';

const COLORS = ['#5fe8d6', '#f5b335', '#ff8a6b'];
const GLYPHS = ['১', '২', '৩', '+', '−', '×', '÷', 'A', 'B', 'C', 'অ', 'আ', 'ক', '?', '◆', '▲', '●', '■'];

type Node = { x: number; y: number; vx: number; vy: number; r: number; c: string; pulse: number };
type Glyph = { x: number; y: number; vx: number; vy: number; ch: string; size: number; rot: number; vr: number; c: string };

/** ব্রেন-এক্সারসাইজের ভাব: নিউরনের মতো জ্বলে ওঠা বিন্দু আর রেখা, সাথে ভেসে থাকা সংখ্যা, বর্ণ ও আকার */
export function HeroBackground() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !host || !ctx) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0, h = 0, raf = 0, nodes: Node[] = [], glyphs: Glyph[] = [];
    const rand = (a: number, b: number) => a + Math.random() * (b - a);
    const pick = <T,>(arr: T[]) => arr[Math.floor(Math.random() * arr.length)];

    const setup = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = host.clientWidth; h = host.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(70, Math.round((w * h) / 15000));
      nodes = Array.from({ length: count }, () => ({
        x: rand(0, w), y: rand(0, h), vx: rand(-0.25, 0.25), vy: rand(-0.25, 0.25),
        r: rand(1.4, 3), c: pick(COLORS), pulse: rand(0, Math.PI * 2),
      }));
      const gcount = w < 640 ? 9 : 16;
      glyphs = Array.from({ length: gcount }, () => ({
        x: rand(0, w), y: rand(0, h), vx: rand(-0.18, 0.18), vy: rand(-0.3, -0.08),
        ch: pick(GLYPHS), size: rand(18, 40), rot: rand(-0.5, 0.5), vr: rand(-0.004, 0.004), c: pick(COLORS),
      }));
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      const link = w < 640 ? 100 : 135;

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < link) {
            ctx.strokeStyle = a.c;
            ctx.globalAlpha = (1 - d / link) * 0.28;
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
      }
      for (const n of nodes) {
        const glow = 0.55 + 0.45 * Math.sin(t / 900 + n.pulse);
        ctx.globalAlpha = 0.25 * glow;
        ctx.fillStyle = n.c;
        ctx.beginPath(); ctx.arc(n.x, n.y, n.r * 3.2, 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = 0.9 * glow;
        ctx.beginPath(); ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2); ctx.fill();
      }
      for (const g of glyphs) {
        ctx.save();
        ctx.translate(g.x, g.y); ctx.rotate(g.rot);
        ctx.globalAlpha = 0.16;
        ctx.fillStyle = g.c;
        ctx.font = `600 ${g.size}px var(--font-fredoka), var(--font-hind), sans-serif`;
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(g.ch, 0, 0);
        ctx.restore();
      }
      ctx.globalAlpha = 1;
    };

    const step = (t: number) => {
      for (const n of nodes) {
        n.x += n.vx; n.y += n.vy;
        if (n.x < -10) n.x = w + 10; else if (n.x > w + 10) n.x = -10;
        if (n.y < -10) n.y = h + 10; else if (n.y > h + 10) n.y = -10;
      }
      for (const g of glyphs) {
        g.x += g.vx; g.y += g.vy; g.rot += g.vr;
        if (g.y < -50) { g.y = h + 50; g.x = rand(0, w); g.ch = pick(GLYPHS); }
        if (g.x < -50) g.x = w + 50; else if (g.x > w + 50) g.x = -50;
      }
      draw(t);
      raf = requestAnimationFrame(step);
    };

    setup();
    if (reduce) draw(0); else raf = requestAnimationFrame(step);

    const ro = new ResizeObserver(() => { setup(); if (reduce) draw(0); });
    ro.observe(host);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute -left-24 -top-24 h-[420px] w-[420px] rounded-full bg-[#5fe8d6]/15 blur-3xl" />
      <div className="absolute -bottom-32 right-0 h-[460px] w-[460px] rounded-full bg-[#f5b335]/15 blur-3xl" />
      <div className="absolute left-1/3 top-1/2 h-[320px] w-[320px] rounded-full bg-[#ff8a6b]/10 blur-3xl" />
      <canvas ref={ref} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
