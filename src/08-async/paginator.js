export async function* paginate(fetchPage, initialCursor = null) {
    let cursor = initialCursor;
    do {
        const { items, nextCursor = null } = await fetchPage(cursor);
        for (const item of items) yield item;
        cursor = nextCursor;
    } while (cursor !== null);
}

export async function collectAsync(asyncIterable) {
    const out = [];
    for await (const item of asyncIterable) out.push(item);
    return out;
}
