const norm = (s: string) => s
  .trim()
  .replace(/\s+/g, ' ')
  .toLowerCase();

const rank = (max: number) => (list: string[], typed: string) => {
  const q = norm(typed);
  const score = (name: string) => {
    const s = norm(name);
    if (s === q) return 9;
    if (s.startsWith(q)) return 0;
    let i = 0;
    for (const c of s) if (c === q[i]) i++;
    return i === q.length ? 1 : 9;
  };
  return list
    .filter((s) => score(s) <= max)
    .sort((a, b) => score(a) - score(b))
    .slice(0, q ? 4 : 0);
};

export const suggestPrefix = rank(0);
export const suggestFuzzy = rank(1);

export const suggestNames = suggestPrefix;
