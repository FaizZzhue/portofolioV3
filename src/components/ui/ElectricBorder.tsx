"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useReducedMotion } from "framer-motion";
import { sampleRoundedRectPoint } from "@/lib/geometry";
import { cn } from "@/lib/utils";

export interface ElectricBorderProps {
  children: ReactNode;
  color?: string;
  speed?: number;
  chaos?: number;
  thickness?: number;
  borderRadius?: number;
  intensity?: number;
  className?: string;
}

export const ElectricBorder = ({ children, color = "#ec4899", speed = 0.9, chaos = 0.38, thickness = 1.8, borderRadius = 24, intensity = 0.75, className }: ElectricBorderProps) => {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas || prefersReducedMotion) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const pad = 10;
    let width = 1;
    let height = 1;

    const syncSize = () => {
      const rect = host.getBoundingClientRect();
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = (width + pad * 2) * dpr;
      canvas.height = (height + pad * 2) * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    syncSize();
    const observer = new ResizeObserver(syncSize);
    observer.observe(host);

    const steps = 110;
    const startTime = performance.now();
    let rafId = 0;

    const drawFrame = (now: number) => {
      const elapsed = ((now - startTime) * 0.001) * speed;
      ctx.clearRect(0, 0, width + pad * 2, height + pad * 2);

      const radius = Math.min(borderRadius, width / 2, height / 2);
      const amp = 4.8 * chaos * intensity;

      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const pt = sampleRoundedRectPoint(t, pad, pad, width, height, radius);
        const wave =
          Math.sin(t * Math.PI * 16 + elapsed * 4.4) * 0.55 +
          Math.sin(t * Math.PI * 34 - elapsed * 6.8) * 0.3 +
          Math.cos(t * Math.PI * 52 + elapsed * 9.2) * 0.15;
        const jitter = wave * amp;
        const px = pt.x + pt.nx * jitter;
        const py = pt.y + pt.ny * jitter;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();

      ctx.save();
      ctx.globalAlpha = 0.45 * intensity;
      ctx.strokeStyle = color;
      ctx.lineWidth = thickness * 2.4;
      ctx.shadowColor = color;
      ctx.shadowBlur = 12 * intensity;
      ctx.stroke();

      ctx.globalAlpha = 0.92 * intensity;
      ctx.lineWidth = thickness;
      ctx.shadowBlur = 6 * intensity;
      ctx.stroke();

      ctx.globalAlpha = 0.55 * intensity;
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = Math.max(0.75, thickness * 0.42);
      ctx.shadowBlur = 0;
      ctx.stroke();
      ctx.restore();

      rafId = window.requestAnimationFrame(drawFrame);
    };

    rafId = window.requestAnimationFrame(drawFrame);

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [color, speed, chaos, thickness, borderRadius, intensity, prefersReducedMotion]);

  return (
    <div ref={hostRef} style={{ borderRadius: `${borderRadius}px` }} className={cn("relative", className)}>
      {prefersReducedMotion ? (
        <div
          aria-hidden="true"
          style={{ borderRadius: `${borderRadius}px`, borderColor: color, opacity: intensity }}
          className="pointer-events-none absolute inset-0 z-20 border-2"
        />
      ) : (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          style={{ inset: "-10px", width: "calc(100% + 20px)", height: "calc(100% + 20px)" }}
          className="pointer-events-none absolute z-20 block"
        />
      )}
      {children}
    </div>
  );
};
