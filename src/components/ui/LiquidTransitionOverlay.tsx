"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { gsap } from "gsap";
import { SMOOTH_EASE } from "@/constants/motion";
import { useHydratedTheme } from "@/hooks/useHydratedTheme";

const VERT_SRC = `#version 300 es
in vec2 aPosition;
out vec2 vUv;
void main() {
  vUv = aPosition * 0.5 + 0.5;
  vUv.y = 1.0 - vUv.y;
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`;

const FRAG_SRC = `#version 300 es
precision highp float;
uniform float uProgress;
uniform float uDirection;
uniform float uTime;
uniform vec3 uBaseColor;
uniform vec3 uAccentColor;
uniform vec3 uShineColor;
in vec2 vUv;
out vec4 fragColor;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

void main() {
  vec2 uv = vUv;
  float n1 = noise(vec2(uv.y * 4.5 + uTime * 0.6, uProgress * 2.2));
  float n2 = noise(vec2(uv.y * 9.0 - uTime * 0.4, uv.x * 3.0));
  float bend = (n1 - 0.5) * 0.22 + (n2 - 0.5) * 0.08;

  float axis = uDirection > 0.0 ? (1.0 - uv.x) : uv.x;
  float front = uProgress * 1.4 - 0.2;
  float dist = front - (axis + bend);

  float rMask = smoothstep(-0.04, 0.05, dist + 0.024);
  float gMask = smoothstep(-0.04, 0.05, dist);
  float bMask = smoothstep(-0.04, 0.05, dist - 0.024);

  vec3 body = mix(uBaseColor, uAccentColor, clamp(uv.y * 0.45 + n1 * 0.35, 0.0, 1.0));
  float edgeGlow = exp(-abs(dist) * 26.0);
  vec3 dispersed = vec3(
    body.r * rMask + uShineColor.r * edgeGlow * 0.55,
    body.g * gMask + uShineColor.g * edgeGlow * 0.35,
    body.b * bMask + uShineColor.b * edgeGlow * 0.65
  );

  float alpha = clamp(max(rMask, max(gMask, bMask)) + edgeGlow * 0.45, 0.0, 1.0);
  fragColor = vec4(dispersed, alpha);
}`;

const compileShader = (gl: WebGL2RenderingContext, type: number, source: string) => {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
};

export interface LiquidTransitionOverlayProps {
  active: boolean;
  isDark: boolean;
  direction?: "forward" | "reverse";
  onCovered?: () => void;
  onFinished?: () => void;
}

export const LiquidTransitionOverlay = ({ active, isDark, direction = "forward", onCovered, onFinished }: LiquidTransitionOverlayProps) => {
  const prefersReducedMotion = useReducedMotion();
  const { mounted } = useHydratedTheme();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const coveredRef = useRef(onCovered);
  const finishedRef = useRef(onFinished);

  useEffect(() => {
    coveredRef.current = onCovered;
    finishedRef.current = onFinished;
  }, [onCovered, onFinished]);

  useEffect(() => {
    if (!active) return;

    if (prefersReducedMotion) {
      const midTimer = window.setTimeout(() => coveredRef.current?.(), 160);
      const endTimer = window.setTimeout(() => finishedRef.current?.(), 340);
      return () => {
        window.clearTimeout(midTimer);
        window.clearTimeout(endTimer);
      };
    }

    const canvas = canvasRef.current;
    const gl = canvas?.getContext("webgl2", { alpha: true, antialias: true, premultipliedAlpha: false }) ?? null;

    if (!canvas || !gl) {
      const midTimer = window.setTimeout(() => coveredRef.current?.(), 360);
      const endTimer = window.setTimeout(() => finishedRef.current?.(), 720);
      return () => {
        window.clearTimeout(midTimer);
        window.clearTimeout(endTimer);
      };
    }

    const vert = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
    const frag = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vert || !frag) {
      coveredRef.current?.();
      finishedRef.current?.();
      return;
    }

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vert);
    gl.attachShader(program, frag);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);

    const posLoc = gl.getAttribLocation(program, "aPosition");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.max(1, Math.round(window.innerWidth * dpr));
    canvas.height = Math.max(1, Math.round(window.innerHeight * dpr));
    gl.viewport(0, 0, canvas.width, canvas.height);

    const uProgress = gl.getUniformLocation(program, "uProgress");
    const uDirection = gl.getUniformLocation(program, "uDirection");
    const uTime = gl.getUniformLocation(program, "uTime");
    const uBaseColor = gl.getUniformLocation(program, "uBaseColor");
    const uAccentColor = gl.getUniformLocation(program, "uAccentColor");
    const uShineColor = gl.getUniformLocation(program, "uShineColor");

    const baseRgb = isDark ? [0.055, 0.035, 0.051] : [1.0, 0.965, 0.985];
    const accentRgb = isDark ? [0.514, 0.094, 0.263] : [0.976, 0.659, 0.831];
    const shineRgb = isDark ? [0.957, 0.447, 0.714] : [0.925, 0.282, 0.6];

    const state = { progress: 0, dir: direction === "forward" ? 1 : -1 };
    const startTime = performance.now();
    let rafId = 0;

    const renderLoop = (now: number) => {
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(program);
      gl.uniform1f(uProgress, state.progress);
      gl.uniform1f(uDirection, state.dir);
      gl.uniform1f(uTime, (now - startTime) * 0.001);
      gl.uniform3fv(uBaseColor, baseRgb);
      gl.uniform3fv(uAccentColor, accentRgb);
      gl.uniform3fv(uShineColor, shineRgb);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      rafId = window.requestAnimationFrame(renderLoop);
    };
    rafId = window.requestAnimationFrame(renderLoop);

    const tl = gsap.timeline({
      onComplete: () => finishedRef.current?.(),
    });

    tl.to(state, {
      progress: 1,
      duration: 0.42,
      ease: "power3.inOut",
      onComplete: () => {
        coveredRef.current?.();
        state.dir = -state.dir;
      },
    }).to(state, {
      progress: 0,
      duration: 0.44,
      ease: "power3.inOut",
    });

    return () => {
      tl.kill();
      window.cancelAnimationFrame(rafId);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vert);
      gl.deleteShader(frag);
    };
  }, [active, isDark, direction, prefersReducedMotion]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {active && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: prefersReducedMotion ? 0 : 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18, ease: SMOOTH_EASE }}
          className="pointer-events-none fixed inset-0 z-[80]"
        >
          {prefersReducedMotion ? (
            <div className="h-full w-full bg-surface/90 backdrop-blur-sm dark:bg-background/90" />
          ) : (
            <canvas ref={canvasRef} className="block h-full w-full" />
          )}
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
};
