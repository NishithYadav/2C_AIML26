/**
 * Recursive algorithms: power, flatten, deepClone, and Tower of Hanoi.
 */
export function power(base, exp) {
    if (exp < 0) return 1 / power(base, -exp);
    if (exp === 0) return 1;
    if (exp % 2 === 0) {
        const half = power(base, exp / 2);
        return half * half;
    }
    return base * power(base, exp - 1);
}

export function flattenRecursive(arr) {
    const out = [];
    for (const item of arr) {
        if (Array.isArray(item)) out.push(...flattenRecursive(item));
        else out.push(item);
    }
    return out;
}

export function deepClone(value, seen = new WeakMap()) {
    if (value === null || typeof value !== "object") return value;
    if (value instanceof Date) return new Date(value.getTime());
    if (value instanceof RegExp) return new RegExp(value.source, value.flags);
    if (seen.has(value)) return seen.get(value);

    const copy = Array.isArray(value) ? [] : {};
    seen.set(value, copy);
    for (const key of Object.keys(value)) {
        copy[key] = deepClone(value[key], seen);
    }
    return copy;
}

export function towerOfHanoi(n, from = "A", to = "C", aux = "B", moves = []) {
    if (n <= 0) return moves;
    towerOfHanoi(n - 1, from, aux, to, moves);
    moves.push([from, to]);
    towerOfHanoi(n - 1, aux, to, from, moves);
    return moves;
}
