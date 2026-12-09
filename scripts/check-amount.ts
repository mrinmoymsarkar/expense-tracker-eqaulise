import { deepStrictEqual, strictEqual } from 'node:assert';
import { evaluateAmount } from '../src/lib/amount-expression';
import { computeSplits } from '../src/lib/balances';

for (let n = 1; n <= 20; n++) {
  strictEqual(evaluateAmount(`40 + ${n} * 2`), 40 + n * 2);
  strictEqual(evaluateAmount(`(40 + ${n}) * 2`), (40 + n) * 2);
}
for (const [input, expected] of Object.entries({
  '1200 - 150': 1050, '0.1 + 0.2': 0.3, '100 / 3': 33.33, '-5 + 10': 5, '1.005': 1.01,
  '10 / 0': null, '2(3)': null, '1 / (1 / 0)': null, '1 2': null, '40 +': null,
  '(40 + 50': null, '1,2': null,
})) {
  strictEqual(evaluateAmount(input), expected, input);
}

for (let paise = 1; paise <= 100; paise++) {
  const total = evaluateAmount(`${paise} / 100`);
  strictEqual(total, paise / 100);
  for (let count = 1; count <= 8; count++) {
    const members = Array.from({ length: count }, (_, i) => String(i));
    const split = computeSplits('equal', total, members);
    const expected = members.map(() => 0);
    for (let i = 0; i < paise; i++) {
      expected[i % count]++;
    }
    const actual = members.map(id => split[id]);
    deepStrictEqual(actual, expected.map(share => share / 100), `${paise}p / ${count} members`);
  }
}
console.log('Calculator and equal-split checks passed');
