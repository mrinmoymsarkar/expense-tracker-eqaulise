import { readFileSync } from 'fs';

const rows = readFileSync('equalize-expenses-2026-11-28.csv', 'utf8')
  .split('\n')
  .slice(1);
export const names = [...new Set(rows
  .map((l) => l.split(',')[1]
    .toLowerCase()))];
export const big = [...Array.from({ length: 5000 }, (_, i) => (i * 7919)
  .toString(36)), ...names];

export const report = (label: string, n: number, r: string[]) =>
  console.log(label, n, 'cases: first place %, avg list, p95 ms', r);
