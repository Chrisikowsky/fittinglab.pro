"use client";

import { useEffect, useRef } from "react";

export function AcousticCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let animationFrameId = 0;
    let width = 0;
    let height = 0;
    let time = 0;

    const pointer = { x: 0.5, y: 0.5, targetX: 0.5, targetY: 0.5 };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.height === 0 || rect.width === 0) return;
      pointer.targetX = (e.clientX - rect.left) / rect.width;
      pointer.targetY = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    // Offizielle Markenfarben: Teal (#329ebf), Hellblau (#6f9bd4), Blau (#3a6297)
    const waves = [
      { freq: 0.0055, speed: 0.012, amp: 42, color: "rgba(50, 158, 191, 0.24)", width: 1.4, phase: 0 },
      { freq: 0.0082, speed: -0.009, amp: 28, color: "rgba(111, 155, 212, 0.22)", width: 1.1, phase: 1.7 },
      { freq: 0.0038, speed: 0.007, amp: 56, color: "rgba(58, 98, 151, 0.13)", width: 1.1, phase: 3.1 },
    ];

    const render = () => {
      pointer.x += (pointer.targetX - pointer.x) * 0.04;
      pointer.y += (pointer.targetY - pointer.y) * 0.04;

      ctx.clearRect(0, 0, width, height);

      const centerY = height * 0.62;

      // Hairline reference axis in Brand Navy (#253c59)
      ctx.beginPath();
      ctx.strokeStyle = "rgba(37, 60, 89, 0.06)";
      ctx.setLineDash([3, 9]);
      ctx.moveTo(0, centerY);
      ctx.lineTo(width, centerY);
      ctx.stroke();
      ctx.setLineDash([]);

      for (const w of waves) {
        ctx.beginPath();
        ctx.strokeStyle = w.color;
        ctx.lineWidth = w.width;

        const step = 6;
        for (let x = 0; x <= width + step; x += step) {
          const normX = x / Math.max(width, 1);
          const edgeEnvelope = Math.sin(normX * Math.PI);
          const distToCursor = Math.abs(normX - pointer.x);
          const cursorBoost = 1 + Math.exp(-distToCursor * distToCursor * 22) * 0.45;

          const y =
            centerY +
            Math.sin(x * w.freq + time * (w.speed * 60) + w.phase) *
              w.amp *
              edgeEnvelope *
              cursorBoost;

          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.stroke();
      }

      if (!prefersReducedMotion) {
        time += 0.016;
        animationFrameId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
