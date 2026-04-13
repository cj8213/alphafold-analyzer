const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

export function indexToChainId(index: number): string {
  if (index < 26) return LETTERS[index];
  const outer = Math.floor(index / 26) - 1;
  const inner = index % 26;
  return LETTERS[outer] + LETTERS[inner];
}

export function generateChainIds(count: number, startIndex: number): string[] {
  return Array.from({ length: count }, (_, i) => indexToChainId(startIndex + i));
}
