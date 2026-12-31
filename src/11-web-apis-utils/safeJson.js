export function safeJsonParse(raw, fallback = null) {
    try {
        return JSON.parse(raw);
    } catch {
        return fallback;
    }
}

export function safeJsonStringify(value, space = 0) {
    const seen = new WeakSet();
    return JSON.stringify(value, (_, val) => {
        if (typeof val === "object" && val !== null) {
            if (seen.has(val)) return "[Circular]";
            seen.add(val);
        }
        return val;
    }, space);
}
