/**
 * Accurate runtime type inspector covering JS primitives and built-in objects.
 * @param {unknown} value
 * @returns {string}
 */
export function inspectType(value) {
    if (value === null) return "null";
    if (Array.isArray(value)) return "array";
    if (value instanceof Date) return "date";
    if (value instanceof RegExp) return "regexp";
    if (value instanceof Map) return "map";
    if (value instanceof Set) return "set";
    return typeof value;
}

export function isPrimitive(value) {
    return value === null || (typeof value !== "object" && typeof value !== "function");
}

export function summarizeValues(values) {
    return values.map((v) => ({
        value: v,
        type: inspectType(v),
        typeofResult: typeof v,
        primitive: isPrimitive(v)
    }));
}
