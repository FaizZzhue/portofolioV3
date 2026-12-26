export interface CountdownParts {
  readonly days: number;
  readonly hours: number;
  readonly minutes: number;
}

export const getRemainingCountdown = (targetMs: number, nowMs: number): CountdownParts => {
  const diff = Math.max(0, targetMs - nowMs);
  const totalMinutes = Math.floor(diff / 60000);
  const days = Math.floor(totalMinutes / (60 * 24));
  const hours = Math.floor((totalMinutes % (60 * 24)) / 60);
  const minutes = totalMinutes % 60;
  return { days, hours, minutes };
};
