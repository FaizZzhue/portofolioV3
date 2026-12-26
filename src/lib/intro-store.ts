import { useSyncExternalStore } from "react";

let introDone = false;
const listeners = new Set<() => void>();

export const setIntroDone = (next: boolean) => {
  if (introDone === next) return;
  introDone = next;
  listeners.forEach((listener) => listener());
};

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

const getSnapshot = () => introDone;
const getServerSnapshot = () => false;

export const useIntroDone = () => useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
