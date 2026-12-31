/**
 * Demonstrates explicit vs implicit coercion and equality comparisons.
 */
export function compareEquality(a, b) {
    return {
        looseEqual: a == b, // eslint-disable-line eqeqeq
        strictEqual: a === b,
        sameValue: Object.is(a, b)
    };
}

export function isTruthy(value) {
    return Boolean(value);
}

export function toSafeNumber(value, fallback = 0) {
    if (typeof value === "boolean") return Number(value);
    if (value === null || value === undefined || value === "") return fallback;
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : fallback;
}

export function filterTruthy(items) {
    return items.filter(Boolean);
}
