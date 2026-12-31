export function subsets(nums) {
    const out = [];
    const backtrack = (idx, path) => {
        out.push([...path]);
        for (let i = idx; i < nums.length; i++) {
            path.push(nums[i]);
            backtrack(i + 1, path);
            path.pop();
        }
    };
    backtrack(0, []);
    return out;
}

export function permutations(nums) {
    const out = [];
    const used = new Array(nums.length).fill(false);
    const backtrack = (path) => {
        if (path.length === nums.length) {
            out.push([...path]);
            return;
        }
        for (let i = 0; i < nums.length; i++) {
            if (used[i]) continue;
            used[i] = true;
            path.push(nums[i]);
            backtrack(path);
            path.pop();
            used[i] = false;
        }
    };
    backtrack([]);
    return out;
}

export function solveNQueens(n) {
    const cols = new Set();
    const diag1 = new Set();
    const diag2 = new Set();
    let count = 0;
    const place = (row) => {
        if (row === n) { count++; return; }
        for (let c = 0; c < n; c++) {
            if (cols.has(c) || diag1.has(row - c) || diag2.has(row + c)) continue;
            cols.add(c); diag1.add(row - c); diag2.add(row + c);
            place(row + 1);
            cols.delete(c); diag1.delete(row - c); diag2.delete(row + c);
        }
    };
    place(0);
    return count;
}
