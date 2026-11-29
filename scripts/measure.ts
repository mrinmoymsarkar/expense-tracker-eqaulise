import { readFileSync } from 'fs';
import { suggestPrefix, suggestFuzzy } from '../src/lib/name-suggestions';

const rows = readFileSync('equalize-expenses-2026-11-28.csv', 'utf8')
  .split('\n')
  .slice(1);
const names = [...new Set(rows
  .map((l) => l.split(',')[1]
    .toLowerCase()))];
const big = [...Array.from({ length: 5000 }, (_, i) => (i * 7919)
  .toString(36)), ...names];
const cases = names
  .flatMap((x) => [[x.slice(0, 3), x], [x[0] + x.slice(2), x]]);
const n = cases.length;

const run = (fn: typeof suggestPrefix) => {
  let hits = 0;
  let len = 0;
  const ms: number[] = [];
  for (const [typed, want] of cases) {
    const t = performance.now();
    const l = fn(big, typed);
    ms.push(performance.now() - t);
    len += l.length;
    if (l[0] === want) hits++;
  }
  ms.sort((a, b) => a - b);
  return [(100 * hits) / n, len / n, ms[Math.floor(n * 0.95)]]
    .map((x) => x.toFixed(2));
};

console.log(n, 'cases: first place %, avg list, p95 ms');
console.log('prefix', run(suggestPrefix));
console.log('fuzzy', run(suggestFuzzy));
