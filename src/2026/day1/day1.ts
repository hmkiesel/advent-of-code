// https://adventofcode.com/2026/day/1
import input from './day1input.js';

const counts = new Map<number, number>();
for (const id of input) {
    counts.set(id, (counts.get(id) ?? 0) + 1);
}

const entries = [...counts.entries()];
const sorted = entries.toSorted((a, b) => b[1] - a[1]);
const mostOften = sorted[0][0] * sorted[1][0] * sorted[2][0];
console.log(mostOften);

const leastOften = sorted.at(-1)![0] * sorted.at(-2)![0] * sorted.at(-3)![0];
console.log(leastOften);