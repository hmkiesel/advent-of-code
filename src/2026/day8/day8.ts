// https://adventofcode.com/2026/day/8
function sqrt(value: bigint): bigint {
    if (value < 2n) {
        return value;
    }

    function newtonIteration(n: bigint, x0: bigint) {
        const x1 = ((n / x0) + x0) >> 1n;
        if (x0 === x1 || x0 === (x1 - 1n)) {
            return x0;
        }
        return newtonIteration(n, x1);
    }

    return newtonIteration(value, 1n);
}

let seed = 'fgncvprw';
const passwordStart = 100000000001529n;
const passwordLength = 16n;
let n = 1;
const seedLength = BigInt(seed.length);
let password = '';
for (let pos = passwordStart; pos < passwordStart + passwordLength; pos++) {
    let digitIndex = pos;
    while (digitIndex > seedLength) {
        digitIndex -= seedLength;
        let chunkStep;
        if (digitIndex * 2n < Number.MAX_SAFE_INTEGER) {
            chunkStep = BigInt(Math.round(Math.sqrt(Number(digitIndex * 2n))));
        } else {
            chunkStep = sqrt(digitIndex * 2n);
        }
        digitIndex = ((chunkStep * (chunkStep + 1n)) / 2n) - digitIndex + chunkStep;
    }
    password += seed[Number(digitIndex)-1];
}
console.log(password);
/*while (passwordStream.length < passwordStart + passwordLength) {
    const substring = seed.slice(n-1, n-1+n);
    for (let i = substring.length-1; i >= 0; i--) {
        passwordStream = passwordStream + substring[i];
    }
    //console.log(passwordStream);
    seed = passwordStream;
    n++;
}*/

//const password = passwordStream.slice(passwordStart - 1n, passwordStart - 1n + passwordLength);
//console.log(password);