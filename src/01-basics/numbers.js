/**
 * Core number theory utilities.
 */
export function isPrime(n) {
    if (!Number.isInteger(n) || n < 2) return false;
    if (n === 2) return true;
    if (n % 2 === 0) return false;
    for (let i = 3; i * i <= n; i += 2) {
        if (n % i === 0) return false;
    }
    return true;
}

export function factorial(n) {
    if (!Number.isInteger(n) || n < 0) throw new RangeError("n must be a non-negative integer");
    let res = 1;
    for (let i = 2; i <= n; i++) res *= i;
    return res;
}

export function fibonacci(count) {
    if (!Number.isInteger(count) || count < 0) throw new RangeError("count must be >= 0");
    if (count === 0) return [];
    if (count === 1) return [0];
    const seq = [0, 1];
    while (seq.length < count) {
        seq.push(seq[seq.length - 1] + seq[seq.length - 2]);
    }
    return seq;
}

export function gcd(a, b) {
    let x = Math.abs(Math.trunc(a));
    let y = Math.abs(Math.trunc(b));
    while (y !== 0) {
        [x, y] = [y, x % y];
    }
    return x;
}

export function lcm(a, b) {
    if (a === 0 || b === 0) return 0;
    return Math.abs((a / gcd(a, b)) * b);
}

export function isArmstrong(n) {
    if (!Number.isInteger(n) || n < 0) return false;
    const digits = String(n).split("").map(Number);
    const power = digits.length;
    return digits.reduce((sum, d) => sum + d ** power, 0) === n;
}
