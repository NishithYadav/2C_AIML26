import { escapeHTML } from "../04-strings-regex/templates.js";

export function h(tag, props = {}, ...children) {
    return { tag, props: props ?? {}, children: children.flat() };
}

export function renderToHTML(node) {
    if (node == null || typeof node === "boolean") return "";
    if (typeof node === "string" || typeof node === "number") return escapeHTML(String(node));
    const attrs = Object.entries(node.props)
        .filter(([, v]) => v !== false && v != null)
        .map(([k, v]) => (v === true ? ` ${k}` : ` ${k}="${escapeHTML(String(v))}"`))
        .join("");
    const inner = node.children.map(renderToHTML).join("");
    return `<${node.tag}${attrs}>${inner}</${node.tag}>`;
}
