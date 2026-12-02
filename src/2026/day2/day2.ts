// https://adventofcode.com/2026/day/2

import input from './day2input.js';

const chars = {
    r: 0,
    o: 1,
    y: 2,
    g: 3,
    b: 4,
    v: 5
}

const getPathLength = (curIndex: number, nextIndex: number) => {
    if (nextIndex === curIndex) {
        return 6;
    } else if (nextIndex > curIndex) {
        return nextIndex - curIndex;
    } else {
        return 6 - curIndex + nextIndex;
    }
}

let curIndex = 0;
let totalCount = 0;
for (const char of input) {
    const nextIndex = chars[char as keyof typeof chars];
    totalCount += getPathLength(curIndex, nextIndex);
    curIndex = nextIndex;
}
console.log(totalCount);


const countsPerColorIndex = new Map();
for (const char of input) {
    countsPerColorIndex.set(chars[char as keyof typeof chars], (countsPerColorIndex.get(chars[char as keyof typeof chars]) ?? 0) + 1);
}

let curIndex2 = 0;
let totalCount2 = 0;
while(countsPerColorIndex.size > 0) {
    let nextLongestIndex = curIndex2;
    for (let i = 0; i < 6; i++) {
        if (countsPerColorIndex.has(nextLongestIndex)) {
            const pathLength = getPathLength(curIndex2, nextLongestIndex);
            totalCount2 += pathLength + (6 * (countsPerColorIndex.get(nextLongestIndex) - 1));
            countsPerColorIndex.delete(nextLongestIndex);
            curIndex2 = nextLongestIndex;
            break;
        }
        nextLongestIndex -= 1;
        if (nextLongestIndex < 0) {
            nextLongestIndex = 5;
        }
    }
}
console.log(totalCount2);
