export function slidingWindow(arr, size) {
    if (size <= 0) throw new RangeError("Window size must be positive");
    const out = [];
    for (let i = 0; i <= arr.length - size; i++) {
        out.push(arr.slice(i, i + size));
    }
    return out;
}

export function zip(...arrays) {
    if (arrays.length === 0) return [];
    const minLen = Math.min(...arrays.map((a) => a.length));
    return Array.from({ length: minLen }, (_, i) => arrays.map((a) => a[i]));
}

export function unzip(pairs) {
    if (pairs.length === 0) return [];
    return pairs[0].map((_, col) => pairs.map((row) => row[col]));
}

export function arrayRange(start, end, step = 1) {
    if (step === 0) throw new RangeError("step cannot be zero");
    const length = Math.max(0, Math.ceil((end - start) / step));
    return Array.from({ length }, (_, i) => start + i * step);
}
