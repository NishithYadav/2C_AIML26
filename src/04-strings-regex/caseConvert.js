function splitWords(str) {
    return str
        .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
        .replace(/[_\-\s]+/g, " ")
        .trim()
        .split(" ")
        .filter(Boolean)
        .map((w) => w.toLowerCase());
}

export const toCamelCase = (str) =>
    splitWords(str).map((w, i) => (i === 0 ? w : w[0].toUpperCase() + w.slice(1))).join("");

export const toPascalCase = (str) =>
    splitWords(str).map((w) => w[0].toUpperCase() + w.slice(1)).join("");

export const toSnakeCase = (str) => splitWords(str).join("_");

export const toKebabCase = (str) => splitWords(str).join("-");

export const toTitleCase = (str) =>
    splitWords(str).map((w) => w[0].toUpperCase() + w.slice(1)).join(" ");
