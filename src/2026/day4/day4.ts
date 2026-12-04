// https://adventofcode.com/2026/day/3
import { readFile } from 'node:fs/promises';
import path from 'node:path';

const getBarcodeInstructionLength = (barcode: string) => {
    const letterPositions = new Map<string, number[]>();
    for (let charIndex = 0; charIndex < barcode.length; charIndex++) {
        const char = barcode[charIndex];
        if (char === '?') {
            continue;
        }
        const positions = letterPositions.get(char) ?? [];
        positions.push(charIndex);
        letterPositions.set(char, positions);
    }

    if (letterPositions.size <= 1) {
        return 1;
    }


    for (let i = letterPositions.size; i < barcode.length; i++) {
        const instructionChars = new Array(i);
        let failed = false;
        for (let charIndex = 0; charIndex < barcode.length; charIndex++) {
            const char = barcode[charIndex];
            if (char === '?') {
                continue;
            }
            const indexPosition = charIndex % i;
            if (!instructionChars[indexPosition]) {
                instructionChars[indexPosition] = char;
            } else if (instructionChars[indexPosition] !== char) {
                failed = true;
                break;
            }
        }
        if (!failed) {
            return i;
        }
    }
    return barcode.length;
}

const day4 = async () => {
    const data = await readFile(path.join(__dirname, 'day4input.txt'), 'utf8');
    const barcodes = data.split(/\r?\n/);

    let totalInstructions = 0;
    for (const barcode of barcodes) {
        totalInstructions += getBarcodeInstructionLength(barcode);
    }
    console.log(totalInstructions);

    //part2
    const longBarcode = barcodes.join('');
    const longBarcodeInstructions = getBarcodeInstructionLength(longBarcode);
    console.log(longBarcodeInstructions);
}

day4();
