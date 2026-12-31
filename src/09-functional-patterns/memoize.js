export function memoize(fn, keyResolver = (...args) => JSON.stringify(args)) {
    const cache = new Map();
    const memoized = function (...args) {
        const key = keyResolver(...args);
        if (cache.has(key)) return cache.get(key);
        const result = fn.apply(this, args);
        cache.set(key, result);
        return result;
    };
    memoized.clear = () => cache.clear();
    memoized.size = () => cache.size;
    return memoized;
}
