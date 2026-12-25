"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import Matter from "matter-js";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import "@/components/ui/FolderFloat.css";

export interface FolderFloatProps {
  items: readonly string[];
  label?: string;
  sublabel?: string;
  width?: number;
  height?: number;
  radius?: number;
  flapAngle?: number;
  restAngle?: number;
  lift?: number;
  spread?: number;
  tilt?: number;
  drift?: number;
  physics?: boolean;
  defaultOpen?: boolean;
  trigger?: "hover" | "click";
  closeOnSelect?: boolean;
  folderColor?: string;
  frontColor?: string;
  paperColor?: string;
  itemColor?: string;
  itemTextColor?: string;
  labelColor?: string;
  className?: string;
}

interface PillPose {
  x: number;
  y: number;
  angle: number;
}

export const FolderFloat = ({
  items,
  label = "Soft Skills",
  sublabel,
  width = 175,
  height = 130,
  radius = 14,
  flapAngle = 34,
  restAngle = 16,
  lift = 24,
  spread = 150,
  tilt = 8,
  drift = 0.5,
  physics = true,
  defaultOpen = false,
  trigger = "hover",
  closeOnSelect = false,
  folderColor = "#be185d",
  frontColor = "#ec4899",
  paperColor = "#fce7f3",
  itemColor = "#ffffff",
  itemTextColor = "#831843",
  labelColor = "#ffffff",
  className,
}: FolderFloatProps) => {
  const prefersReducedMotion = useReducedMotion();
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const [poses, setPoses] = useState<PillPose[]>(() => items.map(() => ({ x: 0, y: 0, angle: 0 })));

  const bodiesRef = useRef<Matter.Body[]>([]);
  const dragRef = useRef<{ index: number; lastX: number; lastY: number; vx: number; vy: number } | null>(null);
  const closeTimerRef = useRef<number | null>(null);

  const cancelCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const scheduleClose = () => {
    if (trigger !== "hover" || dragRef.current) return;
    cancelCloseTimer();
    closeTimerRef.current = window.setTimeout(() => setIsOpen(false), 160);
  };

  useEffect(() => () => cancelCloseTimer(), []);

  useEffect(() => {
    if (!isOpen || !physics || prefersReducedMotion) return;

    const engine = Matter.Engine.create({ gravity: { x: 0, y: 0, scale: 0 } });
    const halfW = Math.max(spread * 1.05, 130);
    const topBound = -(lift + 168);
    const bottomBound = -16;
    const wallThickness = 40;

    const walls = [
      Matter.Bodies.rectangle(0, topBound - wallThickness / 2, halfW * 2 + 80, wallThickness, { isStatic: true, restitution: 0.7 }),
      Matter.Bodies.rectangle(0, bottomBound + wallThickness / 2, halfW * 2 + 80, wallThickness, { isStatic: true, restitution: 0.7 }),
      Matter.Bodies.rectangle(-halfW - wallThickness / 2, (topBound + bottomBound) / 2, wallThickness, 280, { isStatic: true, restitution: 0.7 }),
      Matter.Bodies.rectangle(halfW + wallThickness / 2, (topBound + bottomBound) / 2, wallThickness, 280, { isStatic: true, restitution: 0.7 }),
    ];

    const bodies = items.map((text, idx) => {
      const ratio = items.length > 1 ? idx / (items.length - 1) : 0.5;
      const startX = (ratio - 0.5) * spread * 1.1;
      const startY = -(lift + 48 + (idx % 3) * 40);
      const pillW = Math.min(200, Math.max(88, text.length * 7.2 + 24));
      const body = Matter.Bodies.rectangle(startX, startY, pillW, 28, {
        restitution: 0.72,
        frictionAir: 0.035,
        angle: ((idx % 2 === 0 ? -1 : 1) * tilt * Math.PI) / 180,
      });
      Matter.Body.setVelocity(body, {
        x: (ratio - 0.5) * 1.8,
        y: -1.2 - (idx % 3) * 0.4,
      });
      return body;
    });

    bodiesRef.current = bodies;
    Matter.Composite.add(engine.world, [...walls, ...bodies]);

    let frameId = 0;
    let tick = 0;

    const step = () => {
      tick += 0.025;
      bodies.forEach((body, idx) => {
        if (dragRef.current?.index === idx) return;
        const fx = Math.cos(tick + idx * 1.1) * drift * 0.00016;
        const fy = Math.sin(tick * 0.9 + idx * 1.4) * drift * 0.00016;
        Matter.Body.applyForce(body, body.position, { x: fx, y: fy });
      });

      Matter.Engine.update(engine, 1000 / 60);
      setPoses(bodies.map((b) => ({ x: b.position.x, y: b.position.y, angle: (b.angle * 180) / Math.PI })));
      frameId = window.requestAnimationFrame(step);
    };

    frameId = window.requestAnimationFrame(step);
    return () => {
      window.cancelAnimationFrame(frameId);
      Matter.Composite.clear(engine.world, false);
      Matter.Engine.clear(engine);
      bodiesRef.current = [];
    };
  }, [isOpen, physics, prefersReducedMotion, items, lift, spread, tilt, drift]);

  const handlePillPointerDown = (idx: number, event: PointerEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    cancelCloseTimer();
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = { index: idx, lastX: event.clientX, lastY: event.clientY, vx: 0, vy: 0 };
  };

  const handlePillPointerMove = (idx: number, event: PointerEvent<HTMLButtonElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.index !== idx) return;
    const dx = event.clientX - drag.lastX;
    const dy = event.clientY - drag.lastY;
    drag.lastX = event.clientX;
    drag.lastY = event.clientY;
    drag.vx = dx;
    drag.vy = dy;

    const body = bodiesRef.current[idx];
    if (body) {
      Matter.Body.setPosition(body, { x: body.position.x + dx, y: body.position.y + dy });
      Matter.Body.setVelocity(body, { x: 0, y: 0 });
    }
  };

  const handlePillPointerUp = (idx: number, event: PointerEvent<HTMLButtonElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.index !== idx) return;
    const body = bodiesRef.current[idx];
    if (body) {
      Matter.Body.setVelocity(body, {
        x: Math.max(-10, Math.min(10, drag.vx * 0.45)),
        y: Math.max(-10, Math.min(10, drag.vy * 0.45)),
      });
    }
    dragRef.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    if (closeOnSelect) setIsOpen(false);
  };

  return (
    <div
      onPointerEnter={(event) => {
        if (trigger === "hover" && event.pointerType !== "touch") {
          cancelCloseTimer();
          setIsOpen(true);
        }
      }}
      onPointerLeave={(event) => {
        if (event.pointerType !== "touch") scheduleClose();
      }}
      className={cn("folder-float-stage", className)}
    >
      <div
        role="button"
        tabIndex={0}
        aria-expanded={isOpen}
        aria-label={`${label} interactive folder`}
        onClick={(event) => {
          event.stopPropagation();
          cancelCloseTimer();
          setIsOpen((prev) => !prev);
        }}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            setIsOpen((prev) => !prev);
          }
        }}
        style={{
          width: `${width}px`,
          height: `${height}px`,
          borderRadius: `0 ${radius}px ${radius}px ${radius}px`,
          backgroundColor: folderColor,
        }}
        className="folder-float-shell shadow-[0_18px_38px_rgba(190,24,93,0.22)] dark:shadow-[0_18px_42px_rgba(236,72,153,0.26)]"
      >
        <span style={{ backgroundColor: folderColor }} className="folder-float-tab" aria-hidden="true" />
        <span style={{ backgroundColor: paperColor }} className="folder-float-paper opacity-85" aria-hidden="true" />

        {isOpen &&
          items.map((text, idx) => {
            const pose = poses[idx] ?? { x: 0, y: -(lift + 56), angle: 0 };
            const fallbackX = ((idx / Math.max(1, items.length - 1)) - 0.5) * spread;
            const fallbackY = -(lift + 52 + (idx % 2) * 38);
            const tx = prefersReducedMotion ? fallbackX : pose.x;
            const ty = prefersReducedMotion ? fallbackY : pose.y;
            const rot = prefersReducedMotion ? 0 : pose.angle;

            return (
              <button
                key={text}
                type="button"
                onPointerEnter={cancelCloseTimer}
                onPointerDown={(event) => handlePillPointerDown(idx, event)}
                onPointerMove={(event) => handlePillPointerMove(idx, event)}
                onPointerUp={(event) => handlePillPointerUp(idx, event)}
                onPointerCancel={(event) => handlePillPointerUp(idx, event)}
                style={{
                  backgroundColor: itemColor,
                  color: itemTextColor,
                  transform: `translate3d(calc(${width / 2}px + ${tx}px - 50%), calc(${ty}px), 0) rotate(${rot}deg)`,
                }}
                className="folder-float-pill border border-primary/25 shadow-md shadow-primary/15"
              >
                {text}
              </button>
            );
          })}

        <div
          style={{
            borderRadius: `${radius}px`,
            backgroundColor: frontColor,
            color: labelColor,
            transform: `rotateX(-${isOpen ? flapAngle : restAngle}deg)`,
          }}
          className="folder-float-front border border-white/20 shadow-inner"
        >
          <span className="text-sm font-extrabold tracking-tight sm:text-[15px]">{label}</span>
          {sublabel && <span className="font-mono text-[11px] font-semibold uppercase tracking-widest opacity-90">{sublabel}</span>}
        </div>
      </div>
    </div>
  );
};
