export const unique = (arr) => [...new Set(arr)];

export const union = (a, b) => [...new Set([...a, ...b])];

export function intersection(a, b) {
    const setB = new Set(b);
    return unique(a.filter((x) => setB.has(x)));
}

export function difference(a, b) {
    const setB = new Set(b);
    return unique(a.filter((x) => !setB.has(x)));
}

export function symmetricDifference(a, b) {
    return [...difference(a, b), ...difference(b, a)];
}
