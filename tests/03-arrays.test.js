import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { chunk, compact, rotate } from "../src/03-arrays/manipulation.js";
import { topPerformers, totalOrderValue, indexById } from "../src/03-arrays/pipelines.js";
import { groupBy, countBy, partition } from "../src/03-arrays/grouping.js";
import { unique, union, intersection, difference, symmetricDifference } from "../src/03-arrays/setOps.js";
import { sortByKeys, naturalSort } from "../src/03-arrays/sorting.js";
import { flattenDepth, expandTags, transpose, diagonalSum } from "../src/03-arrays/matrix.js";
import { slidingWindow, zip, unzip, arrayRange } from "../src/03-arrays/windows.js";
import { mean, median, mode, stdDev } from "../src/03-arrays/stats.js";
import { myMap, myFilter, myReduce } from "../src/03-arrays/polyfills.js";

describe("03-arrays", () => {
    it("manipulates arrays", () => {
        assert.deepEqual(chunk([1, 2, 3, 4, 5], 2), [[1, 2], [3, 4], [5]]);
        assert.deepEqual(compact([0, 1, false, 2, "", 3]), [1, 2, 3]);
        assert.deepEqual(rotate([1, 2, 3, 4], 1), [2, 3, 4, 1]);
    });

    it("runs transformation pipelines", () => {
        assert.deepEqual(topPerformers([{ name: "A", score: 60 }, { name: "B", score: 90 }]), [{ name: "B", score: 90 }]);
        assert.equal(totalOrderValue([{ price: 10, qty: 2 }, { price: 5, qty: 4 }]), 40);
        assert.deepEqual(indexById([{ id: 1, v: "a" }])[1], { id: 1, v: "a" });
    });

    it("groups, counts, and partitions", () => {
        assert.deepEqual(groupBy(["a", "bb", "c"], (s) => s.length), { 1: ["a", "c"], 2: ["bb"] });
        assert.deepEqual(countBy(["x", "y", "x"], (x) => x), { x: 2, y: 1 });
        assert.deepEqual(partition([1, 2, 3, 4], (n) => n % 2 === 0), [[2, 4], [1, 3]]);
    });

    it("performs set operations", () => {
        assert.deepEqual(unique([1, 1, 2]), [1, 2]);
        assert.deepEqual(union([1, 2], [2, 3]), [1, 2, 3]);
        assert.deepEqual(intersection([1, 2, 3], [2, 3, 4]), [2, 3]);
        assert.deepEqual(difference([1, 2, 3], [2]), [1, 3]);
        assert.deepEqual(symmetricDifference([1, 2], [2, 3]), [1, 3]);
    });

    it("sorts by multiple keys and naturally", () => {
        const sorted = sortByKeys(
            [{ g: "B", s: 80 }, { g: "A", s: 90 }, { g: "A", s: 95 }],
            ["g", { key: "s", order: "desc" }]
        );
        assert.equal(sorted[0].s, 95);
        assert.deepEqual(naturalSort(["item10", "item2", "item1"]), ["item1", "item2", "item10"]);
    });

    it("handles matrices and flatMap", () => {
        assert.deepEqual(flattenDepth([1, [2, [3]]], 2), [1, 2, 3]);
        assert.equal(expandTags([{ id: 1, tags: ["js", "web"] }]).length, 2);
        assert.deepEqual(transpose([[1, 2], [3, 4]]), [[1, 3], [2, 4]]);
        assert.equal(diagonalSum([[1, 2], [3, 4]]), 5);
    });

    it("builds windows, zips, and ranges", () => {
        assert.deepEqual(slidingWindow([1, 2, 3, 4], 2), [[1, 2], [2, 3], [3, 4]]);
        assert.deepEqual(zip([1, 2], ["a", "b"]), [[1, "a"], [2, "b"]]);
        assert.deepEqual(unzip([[1, "a"], [2, "b"]]), [[1, 2], ["a", "b"]]);
        assert.deepEqual(arrayRange(0, 5), [0, 1, 2, 3, 4]);
    });

    it("computes summary statistics", () => {
        assert.equal(mean([2, 4, 6]), 4);
        assert.equal(median([1, 3, 5, 7]), 4);
        assert.deepEqual(mode([1, 2, 2, 3]), [2]);
        assert.equal(Math.round(stdDev([2, 4, 4, 4, 5, 5, 7, 9])), 2);
    });

    it("matches built-in array polyfill behavior", () => {
        assert.deepEqual(myMap([1, 2, 3], (x) => x * 2), [2, 4, 6]);
        assert.deepEqual(myFilter([1, 2, 3, 4], (x) => x > 2), [3, 4]);
        assert.equal(myReduce([1, 2, 3, 4], (a, b) => a + b), 10);
        assert.throws(() => myReduce([], (a, b) => a + b), TypeError);
    });
});
