// https://adventofcode.com/2026/day/7
import { readFile } from 'node:fs/promises';
import path from 'node:path';

const instructionsByItem = new Map<string, string[]>();
const location = /at (\d+),(\d+)$/;
const diffFrom = /([+-]\d+),([+-]\d+) from (\w+)$/;
const between = /between (\w+) and (\w+)$/;

const getLocationOfItem = (item: string): { x: number, y: number } | undefined => {
    const instructions = instructionsByItem.get(item) ?? [];
    for (const instruction of instructions) {
        const locationVals = new RegExp(location).exec(instruction);
        const diffFromVals = new RegExp(diffFrom).exec(instruction);
        const betweenVals = new RegExp(between).exec(instruction);

        if (locationVals) {
            const [_, valx, valy] = locationVals;
            return { x: Number(valx), y: Number(valy) };
        } else if (diffFromVals) {
            const [_, diffx, diffy, nextItem] = diffFromVals;
            const nextItemVal = getLocationOfItem(nextItem);
            if (nextItemVal) {
                const result = { x: nextItemVal.x + Number(diffx), y: nextItemVal.y + Number(diffy) };
                return result;
            }
        } else if (betweenVals) {
            const [_, item1, item2] = betweenVals;
            const item1Val = getLocationOfItem(item1);
            const item2Val = getLocationOfItem(item2);
            if (item1Val && item2Val) {
                const result = { x: (item1Val.x + item2Val.x) / 2, y: (item1Val.y + item2Val.y) / 2 };
                return result;
            }
        }
    }
    return undefined;
}

const day7 = async () => {
    const data = await readFile(path.join(__dirname, 'day7input.txt'), 'utf8');
    const rows = data.split(/\r?\n/);
    for (const row of rows) {
        const [item, instruction] = row.split(' is ');
        instructionsByItem.set(item, [...(instructionsByItem.get(item) ?? []), instruction]);
    }

    const shovelLocation = getLocationOfItem('SHOVEL');
    console.log(shovelLocation);
}

day7();