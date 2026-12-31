export const pipe = (...fns) => (initial) => fns.reduce((val, fn) => fn(val), initial);

export const compose = (...fns) => (initial) => fns.reduceRight((val, fn) => fn(val), initial);
