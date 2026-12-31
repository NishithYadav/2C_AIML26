export async function runSequential(tasks) {
    const results = [];
    for (const task of tasks) {
        results.push(await task());
    }
    return results;
}

export async function runParallel(tasks) {
    return Promise.all(tasks.map((task) => task()));
}

export async function waterfall(initial, fns) {
    let value = initial;
    for (const fn of fns) {
        value = await fn(value);
    }
    return value;
}
