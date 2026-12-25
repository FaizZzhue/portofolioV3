"use client";

import { useRef } from "react";
import { flushSync } from "react-dom";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

type RevealVariant = "circle" | "diamond" | "star";

interface AnimatedThemeTogglerProps {
  duration?: number;
  variant?: RevealVariant;
  className?: string;
}

const buildClipKeyframes = (variant: RevealVariant, x: number, y: number, maxRadius: number) => {
  if (variant === "diamond") {
    const r = Math.ceil(maxRadius * 1.45);
    return {
      from: `polygon(${x}px ${y}px, ${x}px ${y}px, ${x}px ${y}px, ${x}px ${y}px)`,
      to: `polygon(${x}px ${y - r}px, ${x + r}px ${y}px, ${x}px ${y + r}px, ${x - r}px ${y}px)`,
    };
  }
  return {
    from: `circle(0px at ${x}px ${y}px)`,
    to: `circle(${maxRadius}px at ${x}px ${y}px)`,
  };
};

export const AnimatedThemeToggler = ({
  duration = 450,
  variant = "circle",
  className,
}: AnimatedThemeTogglerProps) => {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const { resolvedTheme, setTheme } = useTheme();

  const toggleTheme = async () => {
    const nextTheme = resolvedTheme === "dark" ? "light" : "dark";
    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const docWithVt = document as Document & {
      startViewTransition?: (cb: () => void) => { ready: Promise<void>; finished: Promise<void> };
    };

    if (!buttonRef.current || !docWithVt.startViewTransition || reducedMotion) {
      setTheme(nextTheme);
      return;
    }

    const rect = buttonRef.current.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const maxRadius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    const { from, to } = buildClipKeyframes(variant, x, y, maxRadius);

    const root = document.documentElement;
    root.setAttribute("data-magicui-theme-vt", "active");
    root.style.setProperty("--magicui-theme-toggle-vt-duration", `${duration}ms`);
    root.style.setProperty("--magicui-theme-vt-clip-from", from);

    const transition = docWithVt.startViewTransition(() => {
      flushSync(() => {
        setTheme(nextTheme);
        root.classList.toggle("dark", nextTheme === "dark");
      });
    });

    try {
      await transition.ready;
      root.animate(
        { clipPath: [from, to] },
        { duration, easing: "cubic-bezier(0.22, 1, 0.36, 1)", pseudoElement: "::view-transition-new(root)" },
      );
      await transition.finished;
    } finally {
      root.removeAttribute("data-magicui-theme-vt");
      root.style.removeProperty("--magicui-theme-toggle-vt-duration");
      root.style.removeProperty("--magicui-theme-vt-clip-from");
    }
  };

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle color theme"
      className={cn(
        "relative inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-border bg-card text-text transition-colors duration-200 hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
        className,
      )}
    >
      <Sun
        className="h-4 w-4 scale-0 rotate-90 transition-all duration-300 dark:scale-100 dark:rotate-0"
        aria-hidden="true"
      />
      <Moon
        className="absolute h-4 w-4 scale-100 rotate-0 transition-all duration-300 dark:scale-0 dark:-rotate-90"
        aria-hidden="true"
      />
    </button>
  );
};
