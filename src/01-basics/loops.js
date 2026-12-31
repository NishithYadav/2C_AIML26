/**
 * Loop pattern demonstrations using for, while, and do-while.
 */
export function multiplicationTable(n, limit = 10) {
    const rows = [];
    for (let i = 1; i <= limit; i++) {
        rows.push({ factor: i, expression: `${n} x ${i}`, product: n * i });
    }
    return rows;
}

export function sumDigits(num) {
    let n = Math.abs(Math.trunc(num));
    let sum = 0;
    while (n > 0) {
        sum += n % 10;
        n = Math.floor(n / 10);
    }
    return sum;
}

export function countDigits(num) {
    let n = Math.abs(Math.trunc(num));
    let count = 0;
    do {
        count++;
        n = Math.floor(n / 10);
    } while (n > 0);
    return count;
}

export function fizzBuzz(n) {
    const result = [];
    for (let i = 1; i <= n; i++) {
        if (i % 15 === 0) result.push("FizzBuzz");
        else if (i % 3 === 0) result.push("Fizz");
        else if (i % 5 === 0) result.push("Buzz");
        else result.push(String(i));
    }
    return result;
}
