"use client";

import { useEffect, useState } from "react";

const DESKTOP_BREAKPOINT = 768;
const HERO_EXIT_RATIO = 0.22;

export function useNavbarState() {
  const [isOpen, setIsOpen] = useState(false);
  const [showNavbar, setShowNavbar] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= DESKTOP_BREAKPOINT) {
        setIsOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    let frameId = 0;

    const evaluateScroll = () => {
      frameId = 0;
      const heroEl = document.getElementById("hero");
      const pastHero = heroEl
        ? heroEl.getBoundingClientRect().bottom <= window.innerHeight * HERO_EXIT_RATIO
        : window.scrollY >= window.innerHeight * (1 - HERO_EXIT_RATIO);

      setShowNavbar((prev) => {
        if (prev && !pastHero) setIsOpen(false);
        return pastHero;
      });
    };

    const handleScroll = () => {
      if (frameId === 0) frameId = window.requestAnimationFrame(evaluateScroll);
    };

    evaluateScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      if (frameId !== 0) window.cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const toggleMenu = () => setIsOpen((prev) => !prev);
  const closeMenu = () => setIsOpen(false);

  return { isOpen, showNavbar, toggleMenu, closeMenu };
}
