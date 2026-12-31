/**
 * Custom implementations illustrating how Array.prototype methods work internally.
 */
export function myMap(arr, callback, thisArg) {
    const out = [];
    for (let i = 0; i < arr.length; i++) {
        if (i in arr) out.push(callback.call(thisArg, arr[i], i, arr));
    }
    return out;
}

export function myFilter(arr, predicate, thisArg) {
    const out = [];
    for (let i = 0; i < arr.length; i++) {
        if (i in arr && predicate.call(thisArg, arr[i], i, arr)) {
            out.push(arr[i]);
        }
    }
    return out;
}

export function myReduce(arr, reducer, initialValue) {
    let hasAcc = arguments.length >= 3;
    let acc = initialValue;
    for (let i = 0; i < arr.length; i++) {
        if (!(i in arr)) continue;
        if (!hasAcc) {
            acc = arr[i];
            hasAcc = true;
        } else {
            acc = reducer(acc, arr[i], i, arr);
        }
    }
    if (!hasAcc) throw new TypeError("Reduce of empty array with no initial value");
    return acc;
}
