export function countingSort(arr) {
    if (arr.length <= 1) return [...arr];
    const min = Math.min(...arr);
    const max = Math.max(...arr);
    const counts = new Array(max - min + 1).fill(0);
    for (const n of arr) counts[n - min]++;
    const out = [];
    for (let i = 0; i < counts.length; i++) {
        while (counts[i]-- > 0) out.push(i + min);
    }
    return out;
}

export function radixSort(arr) {
    if (arr.length <= 1) return [...arr];
    const max = Math.max(...arr);
    let a = [...arr];
    for (let exp = 1; Math.floor(max / exp) > 0; exp *= 10) {
        const buckets = Array.from({ length: 10 }, () => []);
        for (const n of a) buckets[Math.floor(n / exp) % 10].push(n);
        a = [].concat(...buckets);
    }
    return a;
}
