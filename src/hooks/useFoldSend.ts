"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

export type FoldSendPhase = "idle" | "folding" | "flying" | "pending" | "success" | "error";

interface UseFoldSendOptions {
  onSend?: () => boolean | Promise<boolean | void> | void;
  foldDuration: number;
  flightDuration: number;
  resetDelay: number;
  disabled: boolean;
}

export function useFoldSend({ onSend, foldDuration, flightDuration, resetDelay, disabled }: UseFoldSendOptions) {
  const prefersReducedMotion = useReducedMotion();
  const [phase, setPhase] = useState<FoldSendPhase>("idle");
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((timerId) => window.clearTimeout(timerId));
    timersRef.current = [];
  };

  useEffect(() => () => clearTimers(), []);

  const schedule = (fn: () => void, ms: number) => {
    timersRef.current.push(window.setTimeout(fn, ms));
  };

  const triggerSend = async () => {
    if (disabled || (phase !== "idle" && phase !== "error")) return;
    clearTimers();

    const foldMs = prefersReducedMotion ? 40 : foldDuration;
    const flightMs = prefersReducedMotion ? 40 : flightDuration;

    setPhase("folding");

    let sendPromise: Promise<boolean | void>;
    try {
      sendPromise = Promise.resolve(onSend ? onSend() : true);
    } catch {
      sendPromise = Promise.resolve(false);
    }

    schedule(() => setPhase("flying"), foldMs);

    const minAnimWait = new Promise<void>((resolve) => {
      schedule(resolve, foldMs + flightMs);
    });

    const settled = { done: false };
    sendPromise.finally(() => {
      settled.done = true;
    });

    await minAnimWait;
    if (!settled.done) setPhase("pending");

    try {
      const outcome = await sendPromise;
      setPhase(outcome !== false ? "success" : "error");
      schedule(() => setPhase("idle"), resetDelay);
    } catch {
      setPhase("error");
      schedule(() => setPhase("idle"), resetDelay);
    }
  };

  return {
    phase,
    prefersReducedMotion,
    isBusy: phase === "folding" || phase === "flying" || phase === "pending",
    triggerSend,
  };
}
