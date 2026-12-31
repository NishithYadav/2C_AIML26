/**
 * Higher-order function combinators.
 */
export function once(fn) {
    let called = false;
    let result;
    return function (...args) {
        if (!called) {
            called = true;
            result = fn.apply(this, args);
        }
        return result;
    };
}

export function times(n, fn) {
    const results = [];
    for (let i = 0; i < n; i++) {
        results.push(fn(i));
    }
    return results;
}

export function negate(predicate) {
    return function (...args) {
        return !predicate.apply(this, args);
    };
}

export function after(count, fn) {
    let remaining = count;
    return function (...args) {
        remaining -= 1;
        if (remaining <= 0) return fn.apply(this, args);
        return undefined;
    };
}
