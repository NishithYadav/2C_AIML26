export function multiplyMatrices(a, b) {
    const rowsA = a.length;
    const colsA = a[0].length;
    const colsB = b[0].length;
    if (colsA !== b.length) throw new RangeError("Incompatible matrix dimensions");
    return Array.from({ length: rowsA }, (_, i) =>
        Array.from({ length: colsB }, (_, j) => {
            let sum = 0;
            for (let k = 0; k < colsA; k++) sum += a[i][k] * b[k][j];
            return sum;
        })
    );
}

export function spiralOrder(matrix) {
    if (matrix.length === 0) return [];
    let top = 0, bottom = matrix.length - 1;
    let left = 0, right = matrix[0].length - 1;
    const out = [];
    while (top <= bottom && left <= right) {
        for (let c = left; c <= right; c++) out.push(matrix[top][c]);
        top++;
        for (let r = top; r <= bottom; r++) out.push(matrix[r][right]);
        right--;
        if (top <= bottom) {
            for (let c = right; c >= left; c--) out.push(matrix[bottom][c]);
            bottom--;
        }
        if (left <= right) {
            for (let r = bottom; r >= top; r--) out.push(matrix[r][left]);
            left++;
        }
    }
    return out;
}
