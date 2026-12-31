export function formatUserSummary({ name, role = "Student", contact: { email = "N/A" } = {} }) {
    return `${name} (${role}) — ${email}`;
}

export function createDynamicObject(pairs) {
    return pairs.reduce((obj, [key, value]) => ({ ...obj, [key]: value }), {});
}

export function swapEntries([a, b]) {
    return [b, a];
}
