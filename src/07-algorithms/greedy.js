export function activitySelection(activities) {
    const sorted = [...activities].sort((a, b) => a.end - b.end);
    const chosen = [];
    let lastEnd = -Infinity;
    for (const act of sorted) {
        if (act.start >= lastEnd) {
            chosen.push(act);
            lastEnd = act.end;
        }
    }
    return chosen;
}

export function fractionalKnapsack(items, capacity) {
    const sorted = [...items].sort((a, b) => b.value / b.weight - a.value / a.weight);
    let remaining = capacity;
    let total = 0;
    for (const item of sorted) {
        if (remaining <= 0) break;
        const take = Math.min(remaining, item.weight);
        total += (item.value / item.weight) * take;
        remaining -= take;
    }
    return Number(total.toFixed(2));
}
