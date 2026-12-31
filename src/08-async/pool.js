export async function asyncPool(limit, items, worker) {
    if (limit <= 0) throw new RangeError("Concurrency limit must be positive");
    const results = new Array(items.length);
    let nextIndex = 0;

    async function runWorker() {
        while (nextIndex < items.length) {
            const idx = nextIndex++;
            results[idx] = await worker(items[idx], idx);
        }
    }

    const workers = Array.from({ length: Math.min(limit, items.length) }, () => runWorker());
    await Promise.all(workers);
    return results;
}
