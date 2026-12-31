export function topPerformers(students, minScore = 75) {
    return students
        .filter((s) => s.score >= minScore)
        .sort((a, b) => b.score - a.score)
        .map((s) => ({ name: s.name, score: s.score }));
}

export function totalOrderValue(items) {
    return items
        .map((item) => item.price * item.qty)
        .reduce((sum, subtotal) => sum + subtotal, 0);
}

export function indexById(items, key = "id") {
    return items.reduce((acc, item) => {
        acc[item[key]] = item;
        return acc;
    }, {});
}
