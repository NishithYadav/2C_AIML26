/**
 * Demonstrates default parameters, rest args, and spread syntax.
 */
export function sumAll(...nums) {
    return nums.reduce((acc, n) => acc + n, 0);
}

export function buildProfile(name, { role = "student", section = "2C_AIML26", ...extra } = {}) {
    return { name, role, section, ...extra };
}

export function mergeArrays(...arrays) {
    return [].concat(...arrays);
}

export function callWithSpread(fn, args) {
    return fn(...args);
}
