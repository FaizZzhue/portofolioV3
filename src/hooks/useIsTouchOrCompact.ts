"use client";

import { useEffect, useState } from "react";

export function useIsTouchOrCompact(maxWidthPx = 640) {
  const [state, setState] = useState({ isCompact: false, isCoarsePointer: false });

  useEffect(() => {
    const widthMedia = window.matchMedia(`(max-width: ${maxWidthPx}px)`);
    const pointerMedia = window.matchMedia("(pointer: coarse)");

    const sync = () => {
      setState({
        isCompact: widthMedia.matches,
        isCoarsePointer: pointerMedia.matches,
      });
    };

    sync();
    widthMedia.addEventListener("change", sync);
    pointerMedia.addEventListener("change", sync);
    return () => {
      widthMedia.removeEventListener("change", sync);
      pointerMedia.removeEventListener("change", sync);
    };
  }, [maxWidthPx]);

  return state;
}
