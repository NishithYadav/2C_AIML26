import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { linearSearch, binarySearch, interpolationSearch } from "../src/07-algorithms/searching.js";
import { bubbleSort, selectionSort, insertionSort } from "../src/07-algorithms/basicSorts.js";
import { mergeSort, quickSort } from "../src/07-algorithms/divideSorts.js";
import { countingSort, radixSort } from "../src/07-algorithms/linearSorts.js";
import { coinChangeMin, knapsack01, longestIncreasingSubsequence } from "../src/07-algorithms/dynamicProgramming.js";
import { lcsLength, editDistance, kmpSearch } from "../src/07-algorithms/stringAlgorithms.js";
import { subsets, permutations, solveNQueens } from "../src/07-algorithms/backtracking.js";
import { activitySelection, fractionalKnapsack } from "../src/07-algorithms/greedy.js";
import { multiplyMatrices, spiralOrder } from "../src/07-algorithms/matrixMath.js";

describe("07-algorithms", () => {
    it("searches arrays accurately", () => {
        const sorted = [10, 20, 30, 40, 50];
        assert.equal(linearSearch(sorted, 30), 2);
        assert.equal(binarySearch(sorted, 40), 3);
        assert.equal(interpolationSearch(sorted, 50), 4);
        assert.equal(binarySearch(sorted, 99), -1);
    });

    it("sorts using basic, divide-and-conquer, and linear sorts", () => {
        const input = [64, 25, 12, 22, 11];
        const expected = [11, 12, 22, 25, 64];
        assert.deepEqual(bubbleSort(input), expected);
        assert.deepEqual(selectionSort(input), expected);
        assert.deepEqual(insertionSort(input), expected);
        assert.deepEqual(mergeSort(input), expected);
        assert.deepEqual(quickSort(input), expected);
        assert.deepEqual(countingSort(input), expected);
        assert.deepEqual(radixSort(input), expected);
    });

    it("solves dynamic programming problems", () => {
        assert.equal(coinChangeMin([1, 2, 5], 11), 3);
        assert.equal(knapsack01([1, 3, 4], [15, 20, 30], 4), 35);
        assert.equal(longestIncreasingSubsequence([10, 9, 2, 5, 3, 7, 101, 18]), 4);
    });

    it("runs string algorithms", () => {
        assert.equal(lcsLength("abcde", "ace"), 3);
        assert.equal(editDistance("kitten", "sitting"), 3);
        assert.deepEqual(kmpSearch("ababcababa", "aba"), [0, 5, 7]);
    });

    it("solves backtracking problems", () => {
        assert.equal(subsets([1, 2, 3]).length, 8);
        assert.equal(permutations([1, 2, 3]).length, 6);
        assert.equal(solveNQueens(4), 2);
        assert.equal(solveNQueens(8), 92);
    });

    it("solves greedy problems", () => {
        const chosen = activitySelection([
            { start: 1, end: 4 }, { start: 3, end: 5 }, { start: 0, end: 6 }, { start: 5, end: 7 }
        ]);
        assert.equal(chosen.length, 2);
        assert.equal(fractionalKnapsack([{ weight: 10, value: 60 }, { weight: 20, value: 100 }], 25), 135);
    });

    it("computes matrix multiplication and spiral order", () => {
        assert.deepEqual(multiplyMatrices([[1, 2], [3, 4]], [[5, 6], [7, 8]]), [[19, 22], [43, 50]]);
        assert.deepEqual(spiralOrder([[1, 2, 3], [4, 5, 6], [7, 8, 9]]), [1, 2, 3, 6, 9, 8, 7, 4, 5]);
    });
});
