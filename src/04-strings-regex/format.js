export function slugify(text) {
    return text
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
}

export function truncate(text, maxLen, suffix = "...") {
    if (text.length <= maxLen) return text;
    return text.slice(0, Math.max(0, maxLen - suffix.length)) + suffix;
}

export function maskSensitive(text, visibleEnd = 4, maskChar = "*") {
    if (text.length <= visibleEnd) return text;
    return maskChar.repeat(text.length - visibleEnd) + text.slice(-visibleEnd);
}
