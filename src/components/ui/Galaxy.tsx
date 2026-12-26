"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { Mesh, Program, Renderer, Triangle } from "ogl";
import { cn } from "@/lib/utils";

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
  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec2 uMouse;
  uniform float uMouseActive;
  uniform float uDensity;
  uniform float uGlowIntensity;
  uniform float uStarSize;
  uniform float uTwinkleIntensity;
  uniform float uStarSpeed;
  uniform float uRotationSpeed;
  uniform float uLayers;
  uniform float uMouseRepulsion;
  uniform float uRepulsionStrength;
  uniform float uTransparent;
  uniform float uLightMode;
  uniform float uOpacity;
  uniform vec3 uColor0;
  uniform vec3 uColor1;
  uniform vec3 uColor2;
  uniform vec3 uColor3;
  varying vec2 vUv;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  vec3 pickPalette(float h) {
    if (h < 0.25) return uColor0;
    if (h < 0.50) return uColor1;
    if (h < 0.75) return uColor2;
    return uColor3;
  }

  vec4 starLayer(vec2 uv, float layerIndex, float time) {
    vec2 gv = fract(uv) - 0.5;
    vec2 id = floor(uv);
    float rnd = hash21(id + layerIndex * 31.7);
    if (rnd > clamp(uDensity * 0.65, 0.1, 0.95)) return vec4(0.0);

    vec2 offset = vec2(hash21(id + 17.3) - 0.5, hash21(id + 83.1) - 0.5) * 0.76;
    float d = length(gv - offset);

    float sizeVar = (0.35 + 0.65 * fract(rnd * 34.5)) * uStarSize;
    float core = smoothstep(0.055 * sizeVar, 0.0, d);
    float halo = exp(-d * (14.0 / max(0.35, sizeVar))) * uGlowIntensity;

    float twinklePhase = fract(rnd * 91.3) * 6.2831;
    float twinkle = 1.0 - uTwinkleIntensity * 0.5 + uTwinkleIntensity * 0.5 * sin(time * (2.2 + fract(rnd * 13.7) * 2.8) + twinklePhase);

    float intensity = (core + halo) * twinkle;
    vec3 starCol = pickPalette(fract(rnd * 19.17));
    float alpha = clamp(intensity * (uLightMode > 0.5 ? 1.15 : 1.0), 0.0, 1.0);
    return vec4(starCol, alpha);
  }

  void main() {
    vec2 aspect = vec2(uResolution.x / max(1.0, uResolution.y), 1.0);
    vec2 uv = (vUv - 0.5) * aspect;

    float angle = uTime * uRotationSpeed;
    float c = cos(angle);
    float s = sin(angle);
    uv = mat2(c, -s, s, c) * uv;

    if (uMouseRepulsion > 0.5 && uMouseActive > 0.01) {
      vec2 mouseUv = (uMouse - 0.5) * aspect;
      mouseUv = mat2(c, -s, s, c) * mouseUv;
      vec2 delta = uv - mouseUv;
      float dist = length(delta);
      float push = exp(-dist * 4.2) * 0.065 * uRepulsionStrength * uMouseActive;
      uv += normalize(delta + 0.0001) * push;
    }

    vec3 accumColor = vec3(0.0);
    float accumAlpha = 0.0;

    for (int i = 0; i < 6; i++) {
      float fi = float(i);
      if (fi >= uLayers) break;
      float depth = 1.0 + fi * 0.55;
      float gridScale = 5.5 * depth;
      vec2 drift = vec2(uTime * uStarSpeed * 0.045 * (1.0 + fi * 0.25), -uTime * uStarSpeed * 0.03 * (1.0 + fi * 0.2));
      vec4 layerSample = starLayer(uv * gridScale + drift + fi * 11.3, fi, uTime);
      float weight = 1.0 / (1.0 + fi * 0.28);
      float a = layerSample.a * weight;
      accumColor += layerSample.rgb * a;
      accumAlpha = clamp(accumAlpha + a * (1.0 - accumAlpha), 0.0, 1.0);
    }

    float finalAlpha = clamp(accumAlpha * uOpacity, 0.0, 1.0);
    vec3 finalRgb = accumAlpha > 0.001 ? accumColor / accumAlpha : vec3(0.0);

    if (uTransparent > 0.5) {
      gl_FragColor = vec4(finalRgb, finalAlpha);
    } else {
      vec3 bg = uLightMode > 0.5 ? vec3(1.0) : vec3(0.035, 0.035, 0.043);
      gl_FragColor = vec4(mix(bg, finalRgb, finalAlpha), 1.0);
    }
  }
`;

const hexToRgbTuple = (hex: string): [number, number, number] => {
  const clean = hex.replace("#", "");
  const r = (Number.parseInt(clean.slice(0, 2), 16) || 255) / 255;
  const g = (Number.parseInt(clean.slice(2, 4), 16) || 255) / 255;
  const b = (Number.parseInt(clean.slice(4, 6), 16) || 255) / 255;
  return [r, g, b];
};

export interface GalaxyProps {
  transparent?: boolean;
  lightMode?: boolean;
  starColors?: readonly [string, string, string, string];
  opacity?: number;
  density?: number;
  glowIntensity?: number;
  starSize?: number;
  twinkleIntensity?: number;
  starSpeed?: number;
  speed?: number;
  rotationSpeed?: number;
  layers?: number;
  mouseInteraction?: boolean;
  mouseRepulsion?: boolean;
  repulsionStrength?: number;
  clickWarp?: boolean;
  intro?: boolean;
  className?: string;
}

export const Galaxy = ({ transparent = true, lightMode = false, starColors = ["#ffffff", "#fbcfe8", "#f472b6", "#db2777"], opacity = 0.85, density = 0.9, glowIntensity = 0.25, starSize = 0.9, twinkleIntensity = 0.35, starSpeed = 0.35, speed = 0.8, rotationSpeed = 0.05, layers = 4, mouseInteraction = true, mouseRepulsion = true, repulsionStrength = 1.5, className }: GalaxyProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const isMobile = window.innerWidth < 768;
    const maxDpr = isMobile ? 1.5 : 2;

    let renderer: Renderer;
    try {
      renderer = new Renderer({
        dpr: Math.min(window.devicePixelRatio || 1, maxDpr),
        alpha: true,
        premultipliedAlpha: false,
      });
    } catch {
      return;
    }

    const gl = renderer.gl;
    gl.clearColor(0, 0, 0, 0);
    gl.canvas.style.width = "100%";
    gl.canvas.style.height = "100%";
    gl.canvas.style.display = "block";
    container.innerHTML = "";
    container.appendChild(gl.canvas);

    const c0 = hexToRgbTuple(starColors[0]);
    const c1 = hexToRgbTuple(starColors[1]);
    const c2 = hexToRgbTuple(starColors[2]);
    const c3 = hexToRgbTuple(starColors[3]);

    const geometry = new Triangle(gl);
    const program = new Program(gl, {
      vertex: VERTEX_SHADER,
      fragment: FRAGMENT_SHADER,
      transparent: true,
      uniforms: {
        uTime: { value: 0 },
        uResolution: { value: [container.clientWidth || 1, container.clientHeight || 1] },
        uMouse: { value: [0.5, 0.5] },
        uMouseActive: { value: 0 },
        uDensity: { value: density },
        uGlowIntensity: { value: glowIntensity },
        uStarSize: { value: starSize },
        uTwinkleIntensity: { value: twinkleIntensity },
        uStarSpeed: { value: starSpeed },
        uRotationSpeed: { value: rotationSpeed },
        uLayers: { value: Math.min(6, Math.max(1, layers)) },
        uMouseRepulsion: { value: mouseRepulsion ? 1 : 0 },
        uRepulsionStrength: { value: repulsionStrength },
        uTransparent: { value: transparent ? 1 : 0 },
        uLightMode: { value: lightMode ? 1 : 0 },
        uOpacity: { value: opacity },
        uColor0: { value: c0 },
        uColor1: { value: c1 },
        uColor2: { value: c2 },
        uColor3: { value: c3 },
      },
    });

    const mesh = new Mesh(gl, { geometry, program });
    const mouseTarget = { x: 0.5, y: 0.5, active: 0 };
    const mouseCurrent = { x: 0.5, y: 0.5, active: 0 };

    const syncSize = () => {
      const rect = container.getBoundingClientRect();
      const width = Math.max(1, Math.round(rect.width || container.clientWidth));
      const height = Math.max(1, Math.round(rect.height || container.clientHeight));
      renderer.setSize(width, height);
      gl.canvas.style.width = "100%";
      gl.canvas.style.height = "100%";
      program.uniforms.uResolution.value = [width, height];
    };

    syncSize();
    const observer = new ResizeObserver(syncSize);
    observer.observe(container);

    const handlePointerMove = (event: PointerEvent) => {
      if (!mouseInteraction || prefersReducedMotion) return;
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      mouseTarget.x = (event.clientX - rect.left) / rect.width;
      mouseTarget.y = 1 - (event.clientY - rect.top) / rect.height;
      mouseTarget.active = 1;
    };

    const handlePointerLeave = () => {
      mouseTarget.active = 0;
    };

    if (mouseInteraction) {
      window.addEventListener("pointermove", handlePointerMove, { passive: true });
      window.addEventListener("pointerleave", handlePointerLeave, { passive: true });
    }

    const startTime = performance.now();
    let rafId = 0;

    const renderLoop = (now: number) => {
      const elapsed = prefersReducedMotion ? 0 : ((now - startTime) * 0.001) * speed;
      program.uniforms.uTime.value = elapsed;

      mouseCurrent.x += (mouseTarget.x - mouseCurrent.x) * 0.08;
      mouseCurrent.y += (mouseTarget.y - mouseCurrent.y) * 0.08;
      mouseCurrent.active += (mouseTarget.active - mouseCurrent.active) * 0.06;
      program.uniforms.uMouse.value = [mouseCurrent.x, mouseCurrent.y];
      program.uniforms.uMouseActive.value = mouseCurrent.active;

      gl.clear(gl.COLOR_BUFFER_BIT);
      renderer.render({ scene: mesh });
      if (!prefersReducedMotion) rafId = window.requestAnimationFrame(renderLoop);
    };

    rafId = window.requestAnimationFrame(renderLoop);

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      if (mouseInteraction) {
        window.removeEventListener("pointermove", handlePointerMove);
        window.removeEventListener("pointerleave", handlePointerLeave);
      }
      if (gl.canvas.parentNode === container) container.removeChild(gl.canvas);
    };
  }, [transparent, lightMode, starColors, opacity, density, glowIntensity, starSize, twinkleIntensity, starSpeed, speed, rotationSpeed, layers, mouseInteraction, mouseRepulsion, repulsionStrength, prefersReducedMotion]);

  return <div ref={containerRef} aria-hidden="true" className={cn("pointer-events-none h-full w-full", className)} />;
};
