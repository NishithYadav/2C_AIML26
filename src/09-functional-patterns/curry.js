export function curry(fn) {
    return function curried(...args) {
        if (args.length >= fn.length) {
            return fn.apply(this, args);
        }
        return (...next) => curried.apply(this, [...args, ...next]);
    };
}

export function partial(fn, ...preset) {
    return function (...later) {
        return fn.apply(this, [...preset, ...later]);
    };
}
