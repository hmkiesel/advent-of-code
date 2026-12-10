// https://adventofcode.com/2026/day/7
// full disclosure, I had to leverage AI to solve part 2.
import { readFile } from 'node:fs/promises';
import path from 'node:path';

const locationRegex = /at (\d+),(\d+)$/;
const diffFromRegex = /([+-]\d+),([+-]\d+) from (\w+)$/;
const betweenRegex = /between (\w+) and (\w+)$/;

const solveLocations = (rows: string[]): Map<string, { x: number, y: number }> => {
    const itemNames = new Set<string>();

    for (const row of rows) {
        if (!row.trim()) continue;
        const [item, instruction] = row.split(' is ');
        itemNames.add(item);

        const diffMatch = diffFromRegex.exec(instruction);
        const betweenMatch = betweenRegex.exec(instruction);

        if (diffMatch) {
            itemNames.add(diffMatch[3]);
        } else if (betweenMatch) {
            itemNames.add(betweenMatch[1]);
            itemNames.add(betweenMatch[2]);
        }
    }

    const names = Array.from(itemNames);
    const nameToIndex = new Map<string, number>(names.map((name, idx) => [name, idx]));
    const N = names.length;

    // Linear equations: A * coord = b
    // Each row represents: sum_j A[i][j] * coord[j] = b[i]
    // We augment the matrix with bx and by: [A | bx | by]
    const matrix: Float64Array[] = [];

    for (const row of rows) {
        if (!row.trim()) continue;
        const [item, instruction] = row.split(' is ');
        const itemIdx = nameToIndex.get(item)!;

        const locationMatch = locationRegex.exec(instruction);
        const diffMatch = diffFromRegex.exec(instruction);
        const betweenMatch = betweenRegex.exec(instruction);

        const equation = new Float64Array(N + 2);

        if (locationMatch) {
            // item = (x, y) => 1 * item = (x, y)
            equation[itemIdx] = 1;
            equation[N] = Number(locationMatch[1]);
            equation[N + 1] = Number(locationMatch[2]);
            matrix.push(equation);
        } else if (diffMatch) {
            // item = other + (dx, dy) => 1 * item - 1 * other = (dx, dy)
            const otherIdx = nameToIndex.get(diffMatch[3])!;
            equation[itemIdx] = 1;
            equation[otherIdx] = -1;
            equation[N] = Number(diffMatch[1]);
            equation[N + 1] = Number(diffMatch[2]);
            matrix.push(equation);
        } else if (betweenMatch) {
            // item = (a + b) / 2 => 2 * item - 1 * a - 1 * b = 0
            const aIdx = nameToIndex.get(betweenMatch[1])!;
            const bIdx = nameToIndex.get(betweenMatch[2])!;
            equation[itemIdx] = 2;
            equation[aIdx] -= 1;
            equation[bIdx] -= 1;
            equation[N] = 0;
            equation[N + 1] = 0;
            matrix.push(equation);
        }
    }

    const M = matrix.length;
    let pivotRow = 0;

    // Gauss-Jordan elimination to Reduced Row Echelon Form (RREF)
    for (let c = 0; c < N && pivotRow < M; c++) {
        let maxRow = pivotRow;
        for (let r = pivotRow + 1; r < M; r++) {
            if (Math.abs(matrix[r][c]) > Math.abs(matrix[maxRow][c])) {
                maxRow = r;
            }
        }

        if (Math.abs(matrix[maxRow][c]) < 1e-9) {
            continue;
        }

        // Swap pivot row
        const temp = matrix[pivotRow];
        matrix[pivotRow] = matrix[maxRow];
        matrix[maxRow] = temp;

        // Normalize pivot row
        const pivotVal = matrix[pivotRow][c];
        for (let k = c; k < N + 2; k++) {
            matrix[pivotRow][k] /= pivotVal;
        }

        // Eliminate column c in all other rows
        for (let r = 0; r < M; r++) {
            if (r !== pivotRow && Math.abs(matrix[r][c]) > 1e-9) {
                const factor = matrix[r][c];
                for (let k = c; k < N + 2; k++) {
                    matrix[r][k] -= factor * matrix[pivotRow][k];
                }
            }
        }

        pivotRow++;
    }

    // Extract solved single-variable values
    const solvedLocations = new Map<string, { x: number, y: number }>();
    for (let r = 0; r < pivotRow; r++) {
        let nonZeroCol = -1;
        let nonZeroCount = 0;

        for (let c = 0; c < N; c++) {
            if (Math.abs(matrix[r][c]) > 1e-9) {
                nonZeroCol = c;
                nonZeroCount++;
            }
        }

        if (nonZeroCount === 1 && Math.abs(matrix[r][nonZeroCol] - 1) < 1e-9) {
            solvedLocations.set(names[nonZeroCol], {
                x: Math.round(matrix[r][N]),
                y: Math.round(matrix[r][N + 1]),
            });
        }
    }

    return solvedLocations;
};

const day7Part2 = async () => {
    const data = await readFile(path.join(__dirname, 'day7input.txt'), 'utf8');
    const rows = data.split(/\r?\n/);

    const locations = solveLocations(rows);

    const barrelLocation = locations.get('X');
    console.log('X:', barrelLocation);
};

day7Part2();
