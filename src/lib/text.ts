export interface WordEntry {
  readonly word: string;
  readonly start: number;
}

export const buildWordEntries = (input: string): WordEntry[] => {
  const words = input.trim().split(/\s+/);
  return words.reduce<WordEntry[]>((acc, word) => {
    const prev = acc[acc.length - 1];
    const start = prev ? prev.start + prev.word.length + 1 : 0;
    acc.push({ word, start });
    return acc;
  }, []);
};
