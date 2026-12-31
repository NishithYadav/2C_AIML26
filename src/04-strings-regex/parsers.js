import { escapeHTML } from "./templates.js";

export function parseMiniMarkdown(md) {
    return escapeHTML(md)
        .replace(/^### (.+)$/gm, "<h3>$1</h3>")
        .replace(/^## (.+)$/gm, "<h2>$1</h2>")
        .replace(/^# (.+)$/gm, "<h1>$1</h1>")
        .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
        .replace(/\*(.+?)\*/g, "<em>$1</em>")
        .replace(/`([^`]+)`/g, "<code>$1</code>");
}

export function parseLogLine(line) {
    const match = line.match(/^\[(\d{4}-\d{2}-\d{2}T[\d:.Z]+)\]\s+(\w+)\s+(.*)$/);
    if (!match) return null;
    return { timestamp: match[1], level: match[2], message: match[3] };
}
