export function groupBy(items, selector) {
    const fn = typeof selector === "function" ? selector : (item) => item[selector];
    return items.reduce((groups, item) => {
        const key = fn(item);
        if (!groups[key]) groups[key] = [];
        groups[key].push(item);
        return groups;
    }, {});
}

export function countBy(items, selector) {
    const fn = typeof selector === "function" ? selector : (item) => item[selector];
    return items.reduce((counts, item) => {
        const key = fn(item);
        counts[key] = (counts[key] ?? 0) + 1;
        return counts;
    }, {});
}

export function partition(items, predicate) {
    const pass = [];
    const fail = [];
    for (const item of items) {
        (predicate(item) ? pass : fail).push(item);
    }
    return [pass, fail];
}
