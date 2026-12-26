"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { Color, Mesh, Program, Renderer, Triangle } from "ogl";
import { MOLTEN_METAL_FRAGMENT_SHADER, MOLTEN_METAL_VERTEX_SHADER } from "@/constants/shaders";
import { useHydratedTheme } from "@/hooks/useHydratedTheme";
import { cn } from "@/lib/utils";

export interface MoltenMetalProps {
  isDark?: boolean;
  speed?: number;
  scale?: number;
  className?: string;
}

export const MoltenMetal = ({ isDark = false, speed = 0.55, scale = 2.4, className }: MoltenMetalProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { mounted } = useHydratedTheme();

  useEffect(() => {
    if (!mounted || prefersReducedMotion) return;
    const container = containerRef.current;
    if (!container) return;

    let renderer: Renderer;
    try {
      renderer = new Renderer({
        alpha: false,
        antialias: false,
        dpr: Math.min(window.devicePixelRatio || 1, 1.5),
      });
    } catch {
      return;
    }

    const { gl } = renderer;
    gl.canvas.style.width = "100%";
    gl.canvas.style.height = "100%";
    gl.canvas.style.display = "block";
    container.appendChild(gl.canvas);

    const palette = isDark
      ? { a: "#0b060a", b: "#320d24", c: "#be185d", spec: "#f9a8d4" }
      : { a: "#fff7fb", b: "#f5d0e6", c: "#ec4899", spec: "#ffffff" };

    const program = new Program(gl, {
      vertex: MOLTEN_METAL_VERTEX_SHADER,
      fragment: MOLTEN_METAL_FRAGMENT_SHADER,
      uniforms: {
        uTime: { value: 0 },
        uResolution: { value: [container.clientWidth || 1, container.clientHeight || 1] },
        uColorA: { value: new Color(palette.a) },
        uColorB: { value: new Color(palette.b) },
        uColorC: { value: new Color(palette.c) },
        uSpecular: { value: new Color(palette.spec) },
        uSpeed: { value: speed },
        uScale: { value: scale },
      },
    });

    const mesh = new Mesh(gl, { geometry: new Triangle(gl), program });

    const resize = () => {
      const width = Math.max(container.clientWidth, 1);
      const height = Math.max(container.clientHeight, 1);
      renderer.setSize(width, height);
      program.uniforms.uResolution.value = [width, height];
    };

    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    let frameId = 0;
    let isVisible = true;
    const startTime = performance.now();

    const renderFrame = (now: number) => {
      if (!isVisible) {
        frameId = 0;
        return;
      }
      program.uniforms.uTime.value = (now - startTime) * 0.001;
      renderer.render({ scene: mesh });
      frameId = window.requestAnimationFrame(renderFrame);
    };

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isVisible = Boolean(entry?.isIntersecting);
        if (isVisible && frameId === 0) {
          frameId = window.requestAnimationFrame(renderFrame);
        }
      },
      { threshold: 0.01 },
    );
    intersectionObserver.observe(container);

    frameId = window.requestAnimationFrame(renderFrame);

    return () => {
      if (frameId !== 0) window.cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      if (gl.canvas.parentNode === container) {
        container.removeChild(gl.canvas);
      }
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, [mounted, prefersReducedMotion, isDark, speed, scale]);

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 z-0 overflow-hidden",
        isDark
          ? "bg-gradient-to-br from-[#0b060a] via-[#260b1b] to-[#12070f]"
          : "bg-gradient-to-br from-[#fff7fb] via-[#fce7f3] to-[#f9a8d4]/60",
        className,
      )}
    >
      <div ref={containerRef} className="h-full w-full" />
      <div
        className={cn(
          "absolute inset-0",
          isDark
            ? "bg-gradient-to-b from-[#09090b]/55 via-[#09090b]/35 to-[#09090b]/60"
            : "bg-gradient-to-b from-white/55 via-white/35 to-[#fff5f9]/60",
        )}
      />
    </div>
  );
};
