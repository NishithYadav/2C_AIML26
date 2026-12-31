/**
 * ES6 generator functions for lazy sequences.
 */
export function* range(start, end, step = 1) {
    if (step === 0) throw new RangeError("step cannot be zero");
    if (step > 0) {
        for (let i = start; i < end; i += step) yield i;
    } else {
        for (let i = start; i > end; i += step) yield i;
    }
}

export function* fibonacciGen() {
    let a = 0;
    let b = 1;
    while (true) {
        yield a;
        [a, b] = [b, a + b];
    }
}

export function* chunks(iterable, size) {
    if (size <= 0) throw new RangeError("size must be positive");
    let buffer = [];
    for (const item of iterable) {
        buffer.push(item);
        if (buffer.length === size) {
            yield buffer;
            buffer = [];
        }
    }
    if (buffer.length > 0) yield buffer;
}

export function take(iterable, count) {
    const out = [];
    for (const item of iterable) {
        if (out.length >= count) break;
        out.push(item);
    }
    return out;
}
