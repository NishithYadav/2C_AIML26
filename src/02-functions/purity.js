/**
 * Pure immutable state update helpers.
 */
export function addItemImmutable(list, item) {
    return [...list, item];
}

export function removeItemAt(list, index) {
    if (index < 0 || index >= list.length) return [...list];
    return [...list.slice(0, index), ...list.slice(index + 1)];
}

export function updateObjectImmutable(obj, patch) {
    return { ...obj, ...patch };
}

export function updateAtIndex(list, index, updater) {
    return list.map((item, i) => (i === index ? updater(item) : item));
}
