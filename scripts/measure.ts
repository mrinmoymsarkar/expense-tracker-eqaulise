import { suggestPrefix, suggestFuzzy } from '../src/lib/name-suggestions';
import { names, big, report } from './prepared';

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

const p = run(suggestPrefix);
const f = run(suggestFuzzy);
report('prefix', n, p);
report('fuzzy', n, f);
const wins = +f[0] - +p[0] >= 20 && +f[1] - +p[1] <= 2 && +f[2] <= 8;
console.log(wins ? 'fuzzy wins' : 'prefix stays');
