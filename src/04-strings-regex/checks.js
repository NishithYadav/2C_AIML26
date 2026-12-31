const normalizeLetters = (str) => str.toLowerCase().replace(/[^a-z0-9]/g, "");

export function isPalindrome(str) {
    const clean = normalizeLetters(str);
    return clean === clean.split("").reverse().join("");
}

export function isAnagram(a, b) {
    const sortStr = (s) => normalizeLetters(s).split("").sort().join("");
    return sortStr(a) === sortStr(b);
}

export function isPangram(str) {
    const letters = new Set(str.toLowerCase().replace(/[^a-z]/g, ""));
    return letters.size === 26;
}
