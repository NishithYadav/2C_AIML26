export function interpolate(template, data) {
    return template.replace(/\{\{\s*([\w.]+)\s*\}\}/g, (_, path) => {
        const value = path.split(".").reduce((acc, k) => (acc == null ? undefined : acc[k]), data);
        return value == null ? "" : String(value);
    });
}

export function escapeHTML(str) {
    const map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
    return String(str).replace(/[&<>"']/g, (ch) => map[ch]);
}
