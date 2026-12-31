export function sortByKeys(items, keys) {
    return [...items].sort((a, b) => {
        for (const spec of keys) {
            const { key, order = "asc" } = typeof spec === "string" ? { key: spec } : spec;
            const dir = order === "desc" ? -1 : 1;
            const av = a[key];
            const bv = b[key];
            if (av < bv) return -1 * dir;
            if (av > bv) return 1 * dir;
        }
        return 0;
    });
}

export function naturalSort(strings) {
    const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: "base" });
    return [...strings].sort(collator.compare);
}
