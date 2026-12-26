"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Mesh, Program, Renderer, Texture, Triangle } from "ogl";
import { cn } from "@/lib/utils";
import type { MorphSlidePalette } from "@/types/about-bento";
import "@/components/ui/MorphSlider.css";

export type MorphTransition = "melt" | "ripple" | "shear" | "swirl";

const TRANSITION_MODE_ID: Record<MorphTransition, number> = {
  melt: 0,
  ripple: 1,
  shear: 2,
  swirl: 3,
};

const VERTEX_SHADER = `
  attribute vec2 uv;
  attribute vec2 position;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision highp float;
  uniform sampler2D uTex1;
  uniform sampler2D uTex2;
  uniform float uProgress;
  uniform float uTime;
  uniform float uIntensity;
  uniform float uAberration;
  uniform float uDrift;
  uniform float uScale;
  uniform float uMode;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  void main() {
    vec2 uv = vUv;
    float n1 = noise(uv * uScale + vec2(uTime * uDrift * 0.25, uTime * uDrift * 0.16));
    float n2 = noise(uv * uScale * 1.4 - vec2(uTime * uDrift * 0.14, uTime * uDrift * 0.22));
    float peak = sin(uProgress * 3.14159265) * uIntensity;
    vec2 idleDrift = vec2(n1 - 0.5, n2 - 0.5) * 0.024;
    vec2 disp = vec2(0.0);
    float maskBias = n1 * 0.28;

    if (uMode < 0.5) {
      // melt
      disp = vec2(n1 - 0.5, n2 - 0.5) * peak * 0.24;
    } else if (uMode < 1.5) {
      // ripple
      vec2 centered = uv - 0.5;
      float dist = length(centered);
      float ring = sin(dist * 24.0 - uProgress * 10.0) * exp(-dist * 2.2);
      disp = normalize(centered + 0.0001) * ring * peak * 0.14;
      maskBias = dist * 0.45;
    } else if (uMode < 2.5) {
      // shear
      float bands = sin(uv.y * 16.0 + n1 * 3.0);
      disp = vec2(bands * peak * 0.18, (n2 - 0.5) * peak * 0.05);
      maskBias = (uv.x * 0.32 + n1 * 0.16);
    } else {
      // swirl
      vec2 centered = uv - 0.5;
      float dist = length(centered);
      float angle = peak * 2.2 * exp(-dist * 2.4);
      float s = sin(angle);
      float c = cos(angle);
      vec2 rotated = vec2(centered.x * c - centered.y * s, centered.x * s + centered.y * c);
      disp = (rotated - centered);
      maskBias = dist * 0.36;
    }

    float ab = peak * uAberration * 0.025;
    vec2 uv1 = clamp(uv + idleDrift + disp * (1.0 - uProgress), 0.0, 1.0);
    vec2 uv2 = clamp(uv + idleDrift - disp * uProgress, 0.0, 1.0);

    vec3 c1 = vec3(
      texture2D(uTex1, clamp(uv1 + vec2(ab, 0.0), 0.0, 1.0)).r,
      texture2D(uTex1, uv1).g,
      texture2D(uTex1, clamp(uv1 - vec2(ab, 0.0), 0.0, 1.0)).b
    );

    vec3 c2 = vec3(
      texture2D(uTex2, clamp(uv2 + vec2(ab, 0.0), 0.0, 1.0)).r,
      texture2D(uTex2, uv2).g,
      texture2D(uTex2, clamp(uv2 - vec2(ab, 0.0), 0.0, 1.0)).b
    );

    float mixMask = smoothstep(0.0, 1.0, uProgress * 1.32 - maskBias);
    gl_FragColor = vec4(mix(c1, c2, mixMask), 1.0);
  }
`;

const hexToTransparent = (hex: string) => {
  const clean = hex.replace("#", "");
  const r = Number.parseInt(clean.slice(0, 2), 16) || 255;
  const g = Number.parseInt(clean.slice(2, 4), 16) || 255;
  const b = Number.parseInt(clean.slice(4, 6), 16) || 255;
  return `rgba(${r}, ${g}, ${b}, 0)`;
};

const createAbstractTextureCanvas = (colors: readonly [string, string, string], seed: number) => {
  const size = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;

  const baseGrad = ctx.createLinearGradient(0, 0, size, size);
  baseGrad.addColorStop(0, colors[0]);
  baseGrad.addColorStop(0.52, colors[1]);
  baseGrad.addColorStop(1, colors[2]);
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, size, size);

  const blobs = [
    { x: 160 + ((seed * 211) % 680), y: 180 + ((seed * 241) % 620), r: 500, color: colors[2], alpha: 0.72 },
    { x: 780 - ((seed * 163) % 540), y: 760 - ((seed * 191) % 520), r: 460, color: colors[0], alpha: 0.68 },
    { x: 512 + Math.sin(seed * 1.7) * 280, y: 480 + Math.cos(seed * 1.3) * 250, r: 420, color: colors[1], alpha: 0.64 },
  ];

  // Use same-hue transparent edge to avoid muddy gray interpolation in Canvas2D gradients
  blobs.forEach((blob) => {
    const radial = ctx.createRadialGradient(blob.x, blob.y, 16, blob.x, blob.y, blob.r);
    radial.addColorStop(0, blob.color);
    radial.addColorStop(1, hexToTransparent(blob.color));
    ctx.globalAlpha = blob.alpha;
    ctx.fillStyle = radial;
    ctx.fillRect(0, 0, size, size);
  });

  ctx.globalAlpha = 1;
  return canvas;
};

export interface MorphSliderProps {
  palettes: readonly MorphSlidePalette[];
  isDark: boolean;
  transition?: MorphTransition;
  intensity?: number;
  aberration?: number;
  drift?: number;
  autoplay?: boolean;
  overlayColor?: string;
  duration?: number;
  ease?: string;
  scale?: number;
  autoplayDelay?: number;
  loop?: boolean;
  radius?: number;
  showCaptions?: boolean;
  showControls?: boolean;
  showIndicators?: boolean;
  onIndexChange?: (index: number) => void;
  className?: string;
}

export const MorphSlider = ({
  palettes,
  isDark,
  transition = "melt",
  intensity = 0.6,
  aberration = 0.35,
  drift = 0.4,
  autoplay = false,
  overlayColor = "#09090b",
  duration = 1.1,
  ease = "power2.inOut",
  scale = 2.4,
  autoplayDelay = 4,
  loop = true,
  radius = 0,
  showControls = true,
  showIndicators = true,
  onIndexChange,
  className,
}: MorphSliderProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const programRef = useRef<Program | null>(null);
  const texturesRef = useRef<Texture[]>([]);
  const tweenRef = useRef<gsap.core.Tween | null>(null);
  const currentRef = useRef(0);
  const modeRef = useRef(TRANSITION_MODE_ID[transition]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    modeRef.current = TRANSITION_MODE_ID[transition];
    if (programRef.current) {
      programRef.current.uniforms.uMode.value = modeRef.current;
    }
  }, [transition]);

  const goTo = useCallback(
    (nextRaw: number) => {
      const total = palettes.length;
      if (total <= 1) return;
      const next = loop ? ((nextRaw % total) + total) % total : Math.max(0, Math.min(total - 1, nextRaw));
      if (next === currentRef.current) return;

      const program = programRef.current;
      const textures = texturesRef.current;
      if (program && textures[currentRef.current] && textures[next]) {
        tweenRef.current?.kill();
        program.uniforms.uMode.value = modeRef.current;
        program.uniforms.uTex1.value = textures[currentRef.current];
        program.uniforms.uTex2.value = textures[next];
        program.uniforms.uProgress.value = 0;

        tweenRef.current = gsap.to(program.uniforms.uProgress, {
          value: 1,
          duration,
          ease,
          onComplete: () => {
            program.uniforms.uTex1.value = textures[next];
            program.uniforms.uProgress.value = 0;
          },
        });
      }

      currentRef.current = next;
      setActiveIndex(next);
      onIndexChange?.(next);
    },
    [palettes.length, loop, duration, ease, onIndexChange],
  );

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: Renderer;
    try {
      renderer = new Renderer({ dpr: Math.min(window.devicePixelRatio || 1, 1.5), alpha: true });
    } catch {
      return;
    }

    const gl = renderer.gl;
    gl.canvas.className = "morph-slider-canvas";
    container.innerHTML = "";
    container.appendChild(gl.canvas);

    const textures = palettes.map((palette, idx) => {
      const canvas = createAbstractTextureCanvas(isDark ? palette.dark : palette.light, idx + 1);
      return new Texture(gl, { image: canvas, generateMipmaps: false });
    });
    texturesRef.current = textures;

    const initialTex = textures[currentRef.current] ?? textures[0];
    const geometry = new Triangle(gl);
    const program = new Program(gl, {
      vertex: VERTEX_SHADER,
      fragment: FRAGMENT_SHADER,
      uniforms: {
        uTex1: { value: initialTex },
        uTex2: { value: initialTex },
        uProgress: { value: 0 },
        uTime: { value: 0 },
        uIntensity: { value: intensity },
        uAberration: { value: aberration },
        uDrift: { value: drift },
        uScale: { value: scale },
        uMode: { value: modeRef.current },
      },
    });
    programRef.current = program;

    const mesh = new Mesh(gl, { geometry, program });
    const syncSize = () => {
      const rect = container.getBoundingClientRect();
      const width = Math.max(1, Math.round(rect.width || container.clientWidth));
      const height = Math.max(1, Math.round(rect.height || container.clientHeight));
      renderer.setSize(width, height);
      gl.canvas.style.width = "100%";
      gl.canvas.style.height = "100%";
    };

    syncSize();
    const observer = new ResizeObserver(syncSize);
    observer.observe(container);

    let raf = 0;
    const startTime = performance.now();
    const renderLoop = (now: number) => {
      program.uniforms.uTime.value = (now - startTime) * 0.001;
      renderer.render({ scene: mesh });
      raf = window.requestAnimationFrame(renderLoop);
    };
    raf = window.requestAnimationFrame(renderLoop);

    return () => {
      window.cancelAnimationFrame(raf);
      observer.disconnect();
      tweenRef.current?.kill();
      programRef.current = null;
      texturesRef.current = [];
      if (gl.canvas.parentNode === container) container.removeChild(gl.canvas);
    };
  }, [palettes, isDark, intensity, aberration, drift, scale]);

  useEffect(() => {
    if (!autoplay) return;
    const timer = window.setTimeout(() => goTo(currentRef.current + 1), autoplayDelay * 1000);
    return () => window.clearTimeout(timer);
  }, [autoplay, autoplayDelay, activeIndex, goTo]);

  return (
    <>
      <div style={{ borderRadius: `${radius}px` }} className={cn("morph-slider-bg", className)}>
        <div ref={containerRef} className="relative h-full w-full" />
        <div
          aria-hidden="true"
          style={{ backgroundColor: overlayColor, opacity: isDark ? 0.16 : 0.08 }}
          className="pointer-events-none absolute inset-0"
        />
      </div>

      {showControls && (
        <>
          <button
            type="button"
            onClick={() => goTo(activeIndex - 1)}
            aria-label="Previous topic slide"
            className="absolute top-[38%] left-2 z-20 inline-flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-primary/40 bg-white/90 text-primary-dark shadow-md backdrop-blur-md transition-all hover:scale-105 hover:border-primary hover:bg-primary-dark hover:text-white sm:left-4 sm:h-11 sm:w-11 lg:top-1/2 dark:border-primary/45 dark:bg-zinc-900/85 dark:text-primary dark:hover:bg-primary dark:hover:text-white"
          >
            <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => goTo(activeIndex + 1)}
            aria-label="Next topic slide"
            className="absolute top-[38%] right-2 z-20 inline-flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-primary/40 bg-white/90 text-primary-dark shadow-md backdrop-blur-md transition-all hover:scale-105 hover:border-primary hover:bg-primary-dark hover:text-white sm:right-4 sm:h-11 sm:w-11 lg:top-1/2 dark:border-primary/45 dark:bg-zinc-900/85 dark:text-primary dark:hover:bg-primary dark:hover:text-white"
          >
            <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
          </button>
        </>
      )}

      {showIndicators && (
        <div className="relative z-20 mt-6 flex items-center justify-center">
          <div className="flex items-center gap-2.5 rounded-full border border-primary/25 bg-card/85 px-4 py-2 shadow-sm backdrop-blur-md dark:border-primary/30 dark:bg-card/80">
            {palettes.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => goTo(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                aria-current={idx === activeIndex ? "true" : undefined}
                className={cn(
                  "h-2.5 cursor-pointer rounded-full transition-all duration-300",
                  idx === activeIndex
                    ? "w-8 bg-primary-dark dark:bg-primary"
                    : "w-2.5 bg-primary/40 hover:bg-primary/75",
                )}
              />
            ))}
          </div>
        </div>
      )}
    </>
  );
};
