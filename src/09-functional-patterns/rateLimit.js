export function debounce(fn, waitMs) {
    let timer = null;
    const debounced = function (...args) {
        clearTimeout(timer);
        timer = setTimeout(() => fn.apply(this, args), waitMs);
    };
    debounced.cancel = () => clearTimeout(timer);
    return debounced;
}

export function throttle(fn, intervalMs) {
    let lastRun = 0;
    return function (...args) {
        const now = Date.now();
        if (now - lastRun >= intervalMs) {
            lastRun = now;
            return fn.apply(this, args);
        }
        return undefined;
    };
}
