export function parseCSV(text) {
    const lines = text.trim().split(/\r?\n/).filter(Boolean);
    if (lines.length === 0) return [];
    const splitLine = (line) => {
        const cells = [];
        let cur = "";
        let inQuotes = false;
        for (let i = 0; i < line.length; i++) {
            const ch = line[i];
            if (ch === '"' && line[i + 1] === '"') { cur += '"'; i++; }
            else if (ch === '"') inQuotes = !inQuotes;
            else if (ch === "," && !inQuotes) { cells.push(cur); cur = ""; }
            else cur += ch;
        }
        cells.push(cur);
        return cells;
    };
    const headers = splitLine(lines[0]);
    return lines.slice(1).map((line) => {
        const values = splitLine(line);
        return headers.reduce((obj, h, i) => { obj[h] = values[i] ?? ""; return obj; }, {});
    });
}

export function serializeCSV(rows) {
    if (rows.length === 0) return "";
    const headers = Object.keys(rows[0]);
    const esc = (v) => {
        const s = String(v ?? "");
        return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
    };
    return [headers.map(esc).join(","), ...rows.map((r) => headers.map((h) => esc(r[h])).join(","))].join("\n");
}
