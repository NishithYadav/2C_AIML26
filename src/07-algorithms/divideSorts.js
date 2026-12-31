export function mergeSort(arr) {
    if (arr.length <= 1) return [...arr];
    const mid = Math.floor(arr.length / 2);
    const left = mergeSort(arr.slice(0, mid));
    const right = mergeSort(arr.slice(mid));
    const out = [];
    let i = 0, j = 0;
    while (i < left.length && j < right.length) {
        if (left[i] <= right[j]) out.push(left[i++]);
        else out.push(right[j++]);
    }
    return out.concat(left.slice(i), right.slice(j));
}

export function quickSort(arr) {
    if (arr.length <= 1) return [...arr];
    const pivot = arr[Math.floor(arr.length / 2)];
    const less = [];
    const equal = [];
    const greater = [];
    for (const x of arr) {
        if (x < pivot) less.push(x);
        else if (x > pivot) greater.push(x);
        else equal.push(x);
    }
    return [...quickSort(less), ...equal, ...quickSort(greater)];
}
