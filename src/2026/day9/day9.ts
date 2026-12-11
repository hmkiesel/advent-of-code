// https://adventofcode.com/2026/day/9
import { readFile } from 'node:fs/promises';
import path from 'node:path';

const baseTimes: Record<string, number> = {
    '|': 2,
    '-': 3,
    'F': 5,
    '7': 7,
    'L': 11,
    'J': 13,
}
const day9 = async () => {
    const data = await readFile(path.join(__dirname, 'day9input.txt'), 'utf8');
    let rows = data.split(/\r?\n/).map(row => [...row]);
    const matrix = [...rows.map(row => [...row])];

    let changesCount = 1;
    while (changesCount > 0) {
        changesCount = 0;
        rows = [...matrix.map(row => [...row])];

        for (const [i, row] of rows.entries()) {
            for (let j = 0; j < row.length; j++) {
                const char = row[j];
                if (char === '.') {
                    //first, edges
                    if (i === 0) {
                        // top
                        if (j === 0 || ['#', '7'].includes(row[j-1])) {
                            matrix[i][j] = 'F';
                        } else if (j === row.length - 1 || ['F', '#'].includes(row[j+1])) {
                            matrix[i][j] = '7';
                        } else if (['-', 'F'].includes(row[j-1]) && ['-', '7'].includes(row[j+1]) || ['-', '#', 'F', '7'].includes(rows[i+1][j])) {
                            matrix[i][j] = '-';
                        } else if (['-', 'F'].includes(row[j-1]) && ['J', '|', 'L'].includes(rows[i+1][j])) {
                            matrix[i][j] = '7';
                        } else if (['-', '7'].includes(row[j+1]) && ['J', '|', 'L'].includes(rows[i+1][j])) {
                            matrix[i][j] = 'F';
                        }
                    } else if (i === rows.length - 1) {
                        // bottom
                        if (j === 0 || (row[j-1] === '#' || row[j-1] === 'J')) {
                            matrix[i][j] = 'L';
                        } else if (j === row.length - 1 || (row[j+1] === '#' || row[j+1] === 'L')) {
                            matrix[i][j] = 'J';
                        } else if (['-', 'L'].includes(row[j-1]) && ['-', 'J'].includes(row[j+1]) || ['-', '#', 'L', 'J'].includes(rows[i-1][j])) {
                            matrix[i][j] = '-';
                        } else if (['-', 'L'].includes(row[j-1]) && ['7', '|', 'F'].includes(rows[i-1][j])) {
                            matrix[i][j] = 'J';
                        } else if (['-', 'J'].includes(row[j+1]) && ['7', '|', 'F'].includes(rows[i-1][j])) {
                            matrix[i][j] = 'L';
                        }
                    } else if (j === 0) {
                        // left
                        if (rows[i-1][j] === '#' || rows[i-1][j] === 'L') {
                            matrix[i][j] = 'F';
                        } else if (rows[i+1][j] === '#' || rows[i+1][j] === 'F') {
                            matrix[i][j] = 'L';
                        } else if (['|', 'F'].includes(rows[i-1][j]) && ['|', 'L'].includes(rows[i+1][j]) || ['|', 'L', 'F', '#'].includes(row[j+1])) {
                            matrix[i][j] = '|';
                        } else if (['|', 'L'].includes(rows[i+1][j]) && ['-', '7', 'J'].includes(row[j+1])) {
                            matrix[i][j] = 'F';
                        } else if (['|', 'F'].includes(rows[i-1][j]) && ['-', '7', 'J'].includes(row[j+1])) {
                            matrix[i][j] = 'L';
                        }
                    } else if (j === row.length - 1) {
                        // right
                        if (rows[i-1][j] === '#' || rows[i-1][j] === 'J') {
                            matrix[i][j] = '7';
                        } else if (rows[i+1][j] === '#' || rows[i+1][j] === '7') {
                            matrix[i][j] = 'J';
                        } else if (['|', '7'].includes(rows[i-1][j]) && ['|', 'J'].includes(rows[i+1][j]) || ['|', '7', 'J', '#'].includes(row[j-1])) {
                            matrix[i][j] = '|';
                        } else if (['|', 'J'].includes(rows[i+1][j]) && ['-', 'F', 'L'].includes(row[j-1])) {
                            matrix[i][j] = '7';
                        } else if (['|', '7'].includes(rows[i-1][j]) && ['-', 'F', 'L'].includes(row[j-1])) {
                            matrix[i][j] = 'J';
                        }
                    } else {
                        // middle
                        if (['#', '-', 'L', 'J'].includes(rows[i-1][j]) && ['#', '-', '7', 'F'].includes(rows[i+1][j])) {
                            matrix[i][j] = '-';
                        } else if (['#', '|', '7', 'J'].includes(row[j-1]) && ['#', '|', 'L', 'F'].includes(row[j+1])) {
                            matrix[i][j] = '|';
                        } else if (['|', '7', 'F'].includes(rows[i-1][j]) && ['|', 'J', 'L'].includes(rows[i+1][j])) {
                            matrix[i][j] = '|';
                        } else if (['-', 'F', 'L'].includes(row[j-1]) && ['-', 'J', '7'].includes(row[j+1])) {
                            matrix[i][j] = '-';
                        } else if (['|', '7', 'F'].includes(rows[i-1][j]) && ['-', 'L', 'F'].includes(row[j-1])) {
                            matrix[i][j] = 'J';
                        } else if (['|', '7', 'F'].includes(rows[i-1][j]) && ['-', '7', 'J'].includes(row[j+1])) {
                            matrix[i][j] = 'L';
                        } else if (['|', 'J', 'L'].includes(rows[i+1][j]) && ['-', 'L', 'F'].includes(row[j-1])) {
                            matrix[i][j] = '7';
                        } else if (['|', 'J', 'L'].includes(rows[i+1][j]) && ['-', '7', 'J'].includes(row[j+1])) {
                            matrix[i][j] = 'F';
                        } else if (['#', '-', 'L', 'J'].includes(rows[i-1][j]) && ['#', '|', '7', 'J'].includes(row[j-1])) {
                            matrix[i][j] = 'F';
                        } else if (['#', '-', 'L', 'J'].includes(rows[i-1][j]) && ['#', '|', 'L', 'F'].includes(row[j+1])) {
                            matrix[i][j] = '7';
                        } else if (['#', '-', '7', 'F'].includes(rows[i+1][j]) && ['#', '|', 'L', 'F'].includes(row[j+1])) {
                            matrix[i][j] = 'J';
                        } else if (['#', '-', '7', 'F'].includes(rows[i+1][j]) && ['#', '|', '7', 'J'].includes(row[j-1])) {
                            matrix[i][j] = 'L';
                        }
                    }
                }

                if (matrix[i][j] !== row[j]) {
                    changesCount++;
                }
            }
        }
    }
    const matrixString = matrix.map(arr => arr.join('')).join('\n');
    console.log(matrixString);

    //calculate print time
    let printTime = 0;
    for (const [i, row] of matrix.entries()) {
        for (let j = 0; j < row.length; j++) {
            const char = row[j];
            const baseTime = baseTimes[char] ?? 0;
            const factoredTime = (1 + i + (j * 1000)) * baseTime;
            printTime += factoredTime;
        }
    }
    console.log(printTime);
}

day9();