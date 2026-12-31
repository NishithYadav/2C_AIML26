/**
 * ASCII pattern generators for practicing nested loops.
 */
export function pyramid(rows, char = "*") {
    const lines = [];
    for (let i = 1; i <= rows; i++) {
        lines.push(" ".repeat(rows - i) + char.repeat(2 * i - 1));
    }
    return lines.join("\n");
}

export function diamond(rows, char = "*") {
    const upper = [];
    for (let i = 1; i <= rows; i++) {
        upper.push(" ".repeat(rows - i) + char.repeat(2 * i - 1));
    }
    const lower = upper.slice(0, -1).reverse();
    return [...upper, ...lower].join("\n");
}

export function pascalTriangle(rows) {
    const triangle = [];
    for (let r = 0; r < rows; r++) {
        const row = [1];
        for (let c = 1; c < r; c++) {
            row.push(triangle[r - 1][c - 1] + triangle[r - 1][c]);
        }
        if (r > 0) row.push(1);
        triangle.push(row);
    }
    return triangle;
}
