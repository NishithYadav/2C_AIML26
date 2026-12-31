export function flattenDepth(arr, depth = 1) {
    return arr.flat(depth);
}

export function expandTags(records) {
    return records.flatMap((r) => (r.tags ?? []).map((tag) => ({ id: r.id, tag })));
}

export function transpose(matrix) {
    if (matrix.length === 0) return [];
    return matrix[0].map((_, col) => matrix.map((row) => row[col]));
}

export function diagonalSum(matrix) {
    return matrix.reduce((sum, row, i) => sum + (row[i] ?? 0), 0);
}
