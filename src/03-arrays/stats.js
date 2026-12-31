export function mean(nums) {
    if (nums.length === 0) return 0;
    return nums.reduce((s, n) => s + n, 0) / nums.length;
}

export function median(nums) {
    if (nums.length === 0) return 0;
    const sorted = [...nums].sort((a, b) => a - b);
    const mid = Math.floor(sorted.length / 2);
    return sorted.length % 2 === 0 ? (sorted[mid - 1] + sorted[mid]) / 2 : sorted[mid];
}

export function mode(nums) {
    if (nums.length === 0) return [];
    const counts = new Map();
    let maxFreq = 0;
    for (const n of nums) {
        const c = (counts.get(n) ?? 0) + 1;
        counts.set(n, c);
        if (c > maxFreq) maxFreq = c;
    }
    return [...counts.entries()].filter(([, c]) => c === maxFreq).map(([n]) => n);
}

export function stdDev(nums, sample = false) {
    if (nums.length === 0) return 0;
    const avg = mean(nums);
    const denom = sample && nums.length > 1 ? nums.length - 1 : nums.length;
    const variance = nums.reduce((s, n) => s + (n - avg) ** 2, 0) / denom;
    return Math.sqrt(variance);
}
