export function getPath(obj, path, fallback = undefined) {
    const parts = Array.isArray(path) ? path : String(path).split(".");
    let current = obj;
    for (const key of parts) {
        if (current == null || !(key in Object(current))) return fallback;
        current = current[key];
    }
    return current;
}

export function setPath(obj, path, value) {
    const parts = Array.isArray(path) ? path : String(path).split(".");
    const root = { ...obj };
    let current = root;
    for (let i = 0; i < parts.length - 1; i++) {
        const key = parts[i];
        current[key] = current[key] && typeof current[key] === "object" ? { ...current[key] } : {};
        current = current[key];
    }
    current[parts[parts.length - 1]] = value;
    return root;
}

export function flattenObject(obj, prefix = "", out = {}) {
    for (const [k, v] of Object.entries(obj)) {
        const fullKey = prefix ? `${prefix}.${k}` : k;
        if (v !== null && typeof v === "object" && !Array.isArray(v)) {
            flattenObject(v, fullKey, out);
        } else {
            out[fullKey] = v;
        }
    }
    return out;
}
