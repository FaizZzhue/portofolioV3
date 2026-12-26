"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, RotateCcw, Send } from "lucide-react";
import { SMOOTH_EASE } from "@/constants/motion";
import { cn } from "@/lib/utils";

type FoldSendPhase = "idle" | "folding" | "flying" | "pending" | "success" | "error";

export interface FoldSendProps {
  onSend?: () => boolean | Promise<boolean | void> | void;
  label?: string;
  pendingLabel?: string;
  successLabel?: string;
  retryLabel?: string;
  background?: string;
  color?: string;
  successColor?: string;
  errorColor?: string;
  foldDuration?: number;
  flightDuration?: number;
  resetDelay?: number;
  disabled?: boolean;
  className?: string;
}

export const FoldSend = ({ onSend, label = "Send message", pendingLabel = "Sending", successLabel = "Sent", retryLabel = "Try again", background = "#be185d", color = "#ffffff", successColor = "#059669", errorColor = "#e11d48", foldDuration = 480, flightDuration = 570, resetDelay = 1700, disabled = false, className }: FoldSendProps) => {
  const prefersReducedMotion = useReducedMotion();
  const [phase, setPhase] = useState<FoldSendPhase>("idle");
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((timerId) => window.clearTimeout(timerId));
    timersRef.current = [];
  };

  useEffect(() => () => clearTimers(), []);

  const schedule = (fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
  };

  const handleClick = async () => {
    if (disabled || (phase !== "idle" && phase !== "error")) return;
    clearTimers();

    const foldMs = prefersReducedMotion ? 40 : foldDuration;
    const flightMs = prefersReducedMotion ? 40 : flightDuration;

    setPhase("folding");

    let sendPromise: Promise<boolean | void>;
    try {
      const result = onSend ? onSend() : true;
      sendPromise = Promise.resolve(result);
    } catch {
      sendPromise = Promise.resolve(false);
    }

    schedule(() => setPhase("flying"), foldMs);

    const minAnimWait = new Promise<void>((resolve) => {
      schedule(resolve, foldMs + flightMs);
    });

    const settledBeforeFlight = { done: false };
    sendPromise.finally(() => {
      settledBeforeFlight.done = true;
    });

    await minAnimWait;

    if (!settledBeforeFlight.done) {
      setPhase("pending");
    }

    try {
      const outcome = await sendPromise;
      const isOk = outcome !== false;
      setPhase(isOk ? "success" : "error");
      schedule(() => setPhase("idle"), resetDelay);
    } catch {
      setPhase("error");
      schedule(() => setPhase("idle"), resetDelay);
    }
  };

  const activeBg =
    phase === "success" ? successColor : phase === "error" ? errorColor : background;
  const isBusy = phase === "folding" || phase === "flying" || phase === "pending";

  return (
    <motion.button
      type="button"
      disabled={disabled || isBusy}
      onClick={handleClick}
      animate={
        phase === "error" && !prefersReducedMotion
          ? { x: [0, -6, 6, -4, 4, 0], backgroundColor: activeBg }
          : { x: 0, backgroundColor: activeBg }
      }
      whileHover={!isBusy && !disabled && !prefersReducedMotion ? { scale: 1.015 } : undefined}
      whileTap={!isBusy && !disabled && !prefersReducedMotion ? { scale: 0.985 } : undefined}
      transition={{ duration: 0.28, ease: SMOOTH_EASE }}
      style={{ color }}
      className={cn(
        "relative inline-flex h-12 w-full cursor-pointer items-center justify-center overflow-hidden rounded-xl px-6 text-sm font-bold tracking-wide shadow-[0_12px_28px_rgba(190,24,93,0.22)] transition-opacity [perspective:600px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-75",
        className,
      )}
    >
      <AnimatePresence mode="wait" initial={false}>
        {phase === "idle" && (
          <motion.span
            key="idle"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="inline-flex items-center gap-2.5"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            <span>{label}</span>
          </motion.span>
        )}

        {(phase === "folding" || phase === "flying") && (
          <motion.span
            key="fold-flight"
            className="relative inline-flex items-center justify-center"
          >
            <motion.span
              aria-hidden="true"
              initial={{ scaleX: 1, scaleY: 1, rotateX: 0, opacity: 1 }}
              animate={
                phase === "folding"
                  ? { scaleX: 0.35, scaleY: 0.65, rotateX: 52, opacity: 0.95 }
                  : { x: 150, y: -44, rotate: -18, scale: 0.45, opacity: 0 }
              }
              transition={{
                duration: (phase === "folding" ? foldDuration : flightDuration) / 1000,
                ease: SMOOTH_EASE,
              }}
              className="inline-flex items-center gap-2"
            >
              <Send className="h-5 w-5" />
            </motion.span>
          </motion.span>
        )}

        {phase === "pending" && (
          <motion.span
            key="pending"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="inline-flex items-center gap-2"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-current" aria-hidden="true" />
            <span>{pendingLabel}</span>
          </motion.span>
        )}

        {phase === "success" && (
          <motion.span
            key="success"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 360, damping: 24 }}
            className="inline-flex items-center gap-2"
          >
            <Check className="h-4 w-4" aria-hidden="true" />
            <span>{successLabel}</span>
          </motion.span>
        )}

        {phase === "error" && (
          <motion.span
            key="error"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="inline-flex items-center gap-2"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>{retryLabel}</span>
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
};
