export function chunk(arr, size) {
    if (size <= 0) throw new RangeError("Chunk size must be positive");
    const out = [];
    for (let i = 0; i < arr.length; i += size) {
        out.push(arr.slice(i, i + size));
    }
    return out;
}

export function compact(arr) {
    return arr.filter(Boolean);
}

export function rotate(arr, positions) {
    if (arr.length === 0) return [];
    const shift = ((positions % arr.length) + arr.length) % arr.length;
    return [...arr.slice(shift), ...arr.slice(0, shift)];
}

export function shuffle(arr, rng = Math.random) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(rng() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}
