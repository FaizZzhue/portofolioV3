"use client";

import { useEffect, useState } from "react";
import { useHydratedTheme } from "@/hooks/useHydratedTheme";
import { getRemainingCountdown, type CountdownParts } from "@/lib/countdown";

export function useCountdown(targetDate: Date, intervalMs = 30000): CountdownParts | null {
  const { mounted } = useHydratedTheme();
  const [countdown, setCountdown] = useState<CountdownParts | null>(null);
  const targetMs = targetDate.getTime();

  useEffect(() => {
    if (!mounted) return;
    const sync = () => setCountdown(getRemainingCountdown(targetMs, Date.now()));
    sync();
    const intervalId = window.setInterval(sync, intervalMs);
    return () => window.clearInterval(intervalId);
  }, [mounted, targetMs, intervalMs]);

  return countdown;
}
