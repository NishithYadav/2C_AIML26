export function parseQuery(query) {
    const params = new URLSearchParams(query.startsWith("?") ? query.slice(1) : query);
    const out = {};
    for (const [key, value] of params.entries()) {
        if (key in out) {
            out[key] = Array.isArray(out[key]) ? [...out[key], value] : [out[key], value];
        } else {
            out[key] = value;
        }
    }
    return out;
}

export function buildQuery(obj) {
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries(obj)) {
        if (value === undefined || value === null) continue;
        if (Array.isArray(value)) value.forEach((v) => params.append(key, String(v)));
        else params.set(key, String(value));
    }
    const qs = params.toString();
    return qs ? `?${qs}` : "";
}
