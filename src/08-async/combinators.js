export function summarizeAllSettled(promises) {
    return Promise.allSettled(promises).then((results) => {
        const fulfilled = [];
        const rejected = [];
        for (const r of results) {
            if (r.status === "fulfilled") fulfilled.push(r.value);
            else rejected.push(r.reason);
        }
        return { fulfilled, rejected, total: results.length };
    });
}

export function firstFulfilled(promises) {
    return Promise.any(promises);
}

export function runAll(factories) {
    return Promise.all(factories.map((fn) => fn()));
}
