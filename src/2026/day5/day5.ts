
const input = ['[9]', '[oct]', '[bksp]', '[/2]', '[*9]', '[4]', '[*8]', '[0->7]', '[1->9]'];

const append = /^\[(\d)\]$/;
const multiply = /^\[\*(\d)\]$/;
const replace = /^\[(\d)->(\d)\]$/;
const divide = /^\[\/(\d)\]$/;

const pressButton = (val: number, button: string) => {
    let newVal = val;
    const valToAppend = new RegExp(append).exec(button)?.[1];
    const valToMultiply = new RegExp(multiply).exec(button)?.[1];
    const valToDivide = new RegExp(divide).exec(button)?.[1];
    const valsToReplace = new RegExp(replace).exec(button);
    if (valToAppend) {
        newVal = (newVal * 10) + Number(valToAppend);
    } else if (valToMultiply) {
        newVal *= Number(valToMultiply);
    } else if (valToDivide && newVal !== 0) {
        newVal = Math.floor(newVal / Number(valToDivide));
    } else if (valsToReplace) {
        const [_, val1, val2] = valsToReplace;
        let valString = String(newVal).replaceAll(val1, val2);
        newVal = Number(valString);
    } else if (button === '[oct]' && newVal !== 0) {
        let valString = newVal.toString(8);
        newVal = Number(valString);
    } else if (button === '[bksp]' && newVal !== 0) {
        newVal = Math.floor(newVal / 10);
    }

    return newVal;
}

const allCombos = new Set<string[]>();
for (const button1 of input) {
    if ('[oct]' !== button1 && '[bksp]' !== button1 && !(new RegExp(divide).exec(button1))) {
        allCombos.add([button1]);
        for (const button2 of input) {
            allCombos.add([button1, button2]);
            for (const button3 of input) {
                allCombos.add([button1, button2, button3]);
            }
        }
    }
}

let totalVal = 0;
const distinctVals = new Set<number>();
for (const combo of allCombos) {
    let val = 0;
    for (const button of combo) {
        val = pressButton(val, button);
    }
    if (!distinctVals.has(val)) {
        distinctVals.add(val);
        totalVal += val;
    }
}

console.log(totalVal);

// part 2

let totalVal2 = 0;
const distinctVals2 = new Set<number>();
const pressAButton = (curVal: number) => {
    for (const button of input) {
        let val = curVal;
        val = pressButton(val, button);
        if (val < 10000 && val > 0) {
            if (!distinctVals2.has(val)) {
                distinctVals2.add(val);
                totalVal2 += val;
                pressAButton(val);
            }
        }
    }
}

pressAButton(0);
console.log(totalVal2);
