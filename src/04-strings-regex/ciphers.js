export function caesarCipher(text, shift) {
    const norm = ((shift % 26) + 26) % 26;
    return text.replace(/[a-zA-Z]/g, (ch) => {
        const base = ch <= "Z" ? 65 : 97;
        return String.fromCharCode(((ch.charCodeAt(0) - base + norm) % 26) + base);
    });
}

export function runLengthEncode(str) {
    if (!str) return "";
    let out = "";
    let count = 1;
    for (let i = 1; i <= str.length; i++) {
        if (str[i] === str[i - 1]) {
            count++;
        } else {
            out += `${count}${str[i - 1]}`;
            count = 1;
        }
    }
    return out;
}

export function runLengthDecode(encoded) {
    return encoded.replace(/(\d+)(.)/g, (_, count, ch) => ch.repeat(Number(count)));
}
