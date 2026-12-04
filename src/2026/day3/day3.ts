// https://adventofcode.com/2026/day/3
import { readFile } from 'node:fs/promises';
import path from 'node:path';

const day3 = async () => {
    const data = await readFile(path.join(__dirname, 'day3input.txt'), 'utf8');
    const grid = data.split(/\r?\n/);

    const getAllSquares = (i: number, j: number) => {
        let numSquares = 0;
        for (let squareSize = 1; squareSize < grid.length - Math.max(i, j); squareSize++) {
            if (grid[i + squareSize][j] === '#' && grid[i][j + squareSize] === '#' && grid[i + squareSize][j + squareSize] === '#') {
                numSquares++;
            }
        }
        return numSquares;
    }

    let totalSquares = 0;
    for (let i = 0; i < grid.length; i++) {
        const row = grid[i];
        for (let j = 0; j < row.length; j++) {
            const col = row[j];
            if (col === '#') {
                totalSquares += getAllSquares(i, j);
            }
        }
    }
    console.log(totalSquares);

    // part 2
    type Point = { i: number, j: number };
    const points: Point[] = [];

    for (let i = 0; i < grid.length; i++) {
        const row = grid[i];
        for (let j = 0; j < row.length; j++) {
            const col = row[j];
            if (col === '#') {
                points.push({ i, j });
            }
        }
    }

    const createIdentifier = (pointa: Point, pointb: Point, pointc: Point, pointd: Point) => {
        return `${pointa.i} ${pointa.j}, ${pointb.i} ${pointb.j}, ${pointc.i} ${pointc.j}, ${pointd.i} ${pointd.j}`;
    }

    const allSquares = new Set<string>()
    for (const point1 of points) {
        for (const point2 of points) {
            if (point1 === point2) {
                continue;
            }

            const dy = point2.i - point1.i; //offset
            const dx = point2.j - point1.j; //size

            const point3 = { i: point1.i - dx, j: point1.j + dy };
            const point4 = { i: point2.i - dx, j: point2.j + dy };

            const sortedPoints = [point1, point2, point3, point4].toSorted((pointa, pointb) => pointa.i - pointb.i || pointa.j - pointb.j);

            const identifier = createIdentifier(sortedPoints[0], sortedPoints[1], sortedPoints[2], sortedPoints[3]);
            if (allSquares.has(identifier)) {
                continue;
            }

            if (grid[point3.i]?.[point3.j] === '#' && grid[point4.i]?.[point4.j] === '#') {
                allSquares.add(identifier);
            }
        }
    }

    console.log(allSquares.size);
}

day3();