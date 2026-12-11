import { readFile } from 'node:fs/promises';
import path from 'node:path';

const findDistanceToShelter = (region: string[][], i: number, j: number) => {
    let paths: { i: number, j: number }[][] = [[{ i, j }]];
    while (true) {
        const nextPaths = [];
        for (const path of paths) {
            const { i: curI, j: curJ } = path.at(-1) ?? {};
            if (curI === undefined || curJ === undefined) {
                continue;
            }
            if (region[curI][curJ] === 'S') {
                return path.length - 1;
            }
            if (['.', 'S'].includes(region[curI-1][curJ]) && !path.some((val) => val.i === curI-1 && val.j === curJ)) {
                const newPath = [...path];
                newPath.push({ i: curI-1, j: curJ });
                nextPaths.push(newPath);
            }
            if (['.', 'S'].includes(region[curI+1][curJ]) && !path.some((val) => val.i === curI+1 && val.j === curJ)) {
                const newPath = [...path];
                newPath.push({ i: curI+1, j: curJ });
                nextPaths.push(newPath);
            }
            if (['.', 'S'].includes(region[curI][curJ+1]) && !path.some((val) => val.i === curI && val.j === curJ+1)) {
                const newPath = [...path];
                newPath.push({ i: curI, j: curJ+1 });
                nextPaths.push(newPath);
            }
            if (['.', 'S'].includes(region[curI][curJ-1]) && !path.some((val) => val.i === curI && val.j === curJ-1)) {
                const newPath = [...path];
                newPath.push({ i: curI, j: curJ-1 });
                nextPaths.push(newPath);
            }
        }
        paths = [...nextPaths];
    }
}

const day10 = async () => {
    const data = await readFile(path.join(__dirname, 'day10input.txt'), 'utf8');
    let rows = data.split(/\r?\n/);
    const regions: string[][][] = [];
    let startIndex = 0;
    for (const [i, row] of rows.entries()) {
        if (!row.length || i === rows.length - 1) {
            const region = rows.slice(startIndex, i + 1);
            regions.push(region.map((val) => [...val]));
            startIndex = i + 1;
        }
    }

    const distancesByRegion: number[] = [];
    for (const region of regions) {
        const distances: number[] = [];
        for (const [i, row] of region.entries()) {
            for (let j = 0; j < row.length; j++) {
                if (row[j] === '@') {
                    const distance = findDistanceToShelter(region, i, j);
                    distances.push(distance);
                }
            }
        }
        const totalDistances = distances.reduce((acc, val) => acc + val, 0);
        distancesByRegion.push(totalDistances);
    }
    const totalResult = distancesByRegion.reduce((acc, val) => acc * val, 1);
    console.log(totalResult);

    // part 2
    /*for (const region of regions) {
        const robots: { i: number, j: number }[] = [];
        const shelters: { i: number, j: number }[] = [];
        for (const [i, row] of region.entries()) {
            for (let j = 0; j < row.length; j++) {
                if (row[j] === '@') {
                    robots.push({ i, j });
                } else if (row[j] === 'S') {
                    shelters.push({ i, j });
                }
            }
        }

        let paths: { robots: { i: number, j: number}[], pathLen: number }[] = [{ robots: [...robots], pathLen: 1 }];
        let pathLen = undefined;
        const pathDirections = ['U', 'D', 'L', 'R'];
        while (!pathLen) {
            const nextPaths = [];
            for (const path of paths) {
                console.log(path);
                if (path.robots.every((robot) => shelters.some((shelter) => robot.i === shelter.i && robot.j === shelter.j))) {
                    console.log(path.pathLen);
                    pathLen = path.pathLen;
                    break;
                }

                for (const dir of pathDirections) {
                    const nextPath = { robots: [...path.robots.map((robot) => ({ ...robot }))], pathLen: path.pathLen + 1 };
                    let moved = false;
                    for (const [r, { i, j }] of path.robots.entries()) {
                        if (dir === 'U') {
                            if (['.', 'S'].includes(region[i-1][j])) {
                                moved = true;
                                nextPath.robots[r].i = i-1;
                            }
                        } else if (dir === 'D') {
                            if (['.', 'S'].includes(region[i+1][j])) {
                                moved = true;
                                nextPath.robots[r].i = i+1;
                            }
                        } else if (dir === 'R') {
                            if (['.', 'S'].includes(region[i][j+1])) {
                                moved = true;
                                nextPath.robots[r].j = j+1;
                            }
                        } else {
                            if (['.', 'S'].includes(region[i][j-1])) {
                                moved = true;
                                nextPath.robots[r].j = j-1;
                            }
                        }
                    }
                    if (moved) {
                        nextPaths.push(nextPath);
                    }
                }
            }
            paths = [...nextPaths];
        }

        console.log(pathLen);
    }*/
}

day10();