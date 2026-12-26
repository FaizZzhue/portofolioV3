export const getExperienceTabClipPath = (idx: number, total: number): string => {
  if (idx === 0) return "polygon(0 0, calc(100% - 12px) 0, 100% 100%, 0 100%)";
  if (idx === total - 1 && total > 1) return "polygon(12px 0, 100% 0, 100% 100%, 0 100%)";
  return "polygon(10px 0, calc(100% - 10px) 0, 100% 100%, 0 100%)";
};
