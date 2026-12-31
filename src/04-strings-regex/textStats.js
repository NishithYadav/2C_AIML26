export function wordFrequency(text) {
    const words = text.toLowerCase().match(/[a-z0-9']+/g) ?? [];
    const freq = {};
    for (const w of words) {
        freq[w] = (freq[w] ?? 0) + 1;
    }
    return freq;
}

export function analyzeText(text) {
    const trimmed = text.trim();
    const words = trimmed ? trimmed.split(/\s+/) : [];
    const sentences = trimmed ? trimmed.split(/[.!?]+/).filter((s) => s.trim().length > 0) : [];
    const vowels = (text.match(/[aeiou]/gi) ?? []).length;
    return {
        characters: text.length,
        charactersNoSpaces: text.replace(/\s+/g, "").length,
        words: words.length,
        sentences: sentences.length,
        vowels
    };
}
