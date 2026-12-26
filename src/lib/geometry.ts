export type ThemeRevealVariant = "circle" | "diamond" | "star";

export const buildThemeClipKeyframes = (variant: ThemeRevealVariant, x: number, y: number, maxRadius: number) => {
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

export const sampleRoundedRectPoint = (t: number, x: number, y: number, w: number, h: number, r: number) => {
  const straightW = Math.max(0, w - 2 * r);
  const straightH = Math.max(0, h - 2 * r);
  const arcLen = (Math.PI * r) / 2;
  const perimeter = 2 * straightW + 2 * straightH + 4 * arcLen;
  let d = (((t % 1) + 1) % 1) * perimeter;

  if (d <= straightW) return { x: x + r + d, y, nx: 0, ny: -1 };
  d -= straightW;
  if (d <= arcLen) {
    const a = -Math.PI / 2 + (d / arcLen) * (Math.PI / 2);
    return { x: x + w - r + Math.cos(a) * r, y: y + r + Math.sin(a) * r, nx: Math.cos(a), ny: Math.sin(a) };
  }
  d -= arcLen;
  if (d <= straightH) return { x: x + w, y: y + r + d, nx: 1, ny: 0 };
  d -= straightH;
  if (d <= arcLen) {
    const a = (d / arcLen) * (Math.PI / 2);
    return { x: x + w - r + Math.cos(a) * r, y: y + h - r + Math.sin(a) * r, nx: Math.cos(a), ny: Math.sin(a) };
  }
  d -= arcLen;
  if (d <= straightW) return { x: x + w - r - d, y: y + h, nx: 0, ny: 1 };
  d -= straightW;
  if (d <= arcLen) {
    const a = Math.PI / 2 + (d / arcLen) * (Math.PI / 2);
    return { x: x + r + Math.cos(a) * r, y: y + h - r + Math.sin(a) * r, nx: Math.cos(a), ny: Math.sin(a) };
  }
  d -= arcLen;
  if (d <= straightH) return { x, y: y + h - r - d, nx: -1, ny: 0 };
  d -= straightH;
  const a = Math.PI + (d / Math.max(0.001, arcLen)) * (Math.PI / 2);
  return { x: x + r + Math.cos(a) * r, y: y + r + Math.sin(a) * r, nx: Math.cos(a), ny: Math.sin(a) };
};
