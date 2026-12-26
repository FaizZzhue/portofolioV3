export const getWrappedOffset = (index: number, active: number, total: number): number => {
  let diff = index - active;
  if (total > 2) {
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
  }
  return diff;
};
