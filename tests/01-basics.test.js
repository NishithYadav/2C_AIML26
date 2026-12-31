import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { inspectType, isPrimitive } from "../src/01-basics/dataTypes.js";
import { compareEquality, toSafeNumber, filterTruthy } from "../src/01-basics/coercion.js";
import { calculate, applyOperations } from "../src/01-basics/operators.js";
import { classifyGrade, classifyBMI } from "../src/01-basics/conditionals.js";
import { getDayName, getSeasonByMonth, convertTemperature } from "../src/01-basics/switches.js";
import { multiplicationTable, sumDigits, countDigits, fizzBuzz } from "../src/01-basics/loops.js";
import { isPrime, factorial, fibonacci, gcd, lcm, isArmstrong } from "../src/01-basics/numbers.js";
import { pyramid, diamond, pascalTriangle } from "../src/01-basics/patterns.js";
import { isLeapYear, formatISODate, daysBetween, relativeTime } from "../src/01-basics/dates.js";

describe("01-basics", () => {
    it("inspects runtime types accurately", () => {
        assert.equal(inspectType(null), "null");
        assert.equal(inspectType([1, 2]), "array");
        assert.equal(inspectType(new Date()), "date");
        assert.equal(inspectType(/a/), "regexp");
        assert.equal(isPrimitive("hi"), true);
        assert.equal(isPrimitive({}), false);
    });

    it("handles coercion and equality comparisons", () => {
        assert.deepEqual(compareEquality("5", 5), { looseEqual: true, strictEqual: false, sameValue: false });
        assert.deepEqual(compareEquality(NaN, NaN), { looseEqual: false, strictEqual: false, sameValue: true });
        assert.equal(toSafeNumber("42"), 42);
        assert.equal(toSafeNumber("abc", 7), 7);
        assert.deepEqual(filterTruthy([0, "", null, undefined, NaN, false, 1, "ok"]), [1, "ok"]);
    });

    it("performs arithmetic operations", () => {
        assert.equal(calculate(10, 5, "+"), 15);
        assert.equal(calculate(2, 8, "**"), 256);
        assert.throws(() => calculate(1, 0, "/"), RangeError);
        assert.equal(applyOperations(10, [["+", 5], ["*", 2], ["-", 4]]), 26);
    });

    it("classifies grades and BMI", () => {
        assert.equal(classifyGrade(92).grade, "A+");
        assert.equal(classifyGrade(35).grade, "F");
        assert.equal(classifyBMI(70, 1.75).category, "Normal");
    });

    it("handles switches and conversions", () => {
        assert.equal(getDayName(1), "Monday");
        assert.equal(getSeasonByMonth(7), "Summer");
        assert.equal(Math.round(convertTemperature(100, "C", "F")), 212);
        assert.equal(Math.round(convertTemperature(32, "F", "C")), 0);
    });

    it("runs loop helpers", () => {
        assert.equal(multiplicationTable(5, 3)[2].product, 15);
        assert.equal(sumDigits(-1234), 10);
        assert.equal(countDigits(0), 1);
        assert.equal(fizzBuzz(15)[14], "FizzBuzz");
    });

    it("computes number utilities", () => {
        assert.equal(isPrime(29), true);
        assert.equal(isPrime(1), false);
        assert.equal(factorial(5), 120);
        assert.deepEqual(fibonacci(6), [0, 1, 1, 2, 3, 5]);
        assert.equal(gcd(48, 18), 6);
        assert.equal(lcm(12, 18), 36);
        assert.equal(isArmstrong(153), true);
    });

    it("generates patterns", () => {
        assert.equal(pyramid(2), " *\n***");
        assert.equal(diamond(2).split("\n").length, 3);
        assert.deepEqual(pascalTriangle(4), [[1], [1, 1], [1, 2, 1], [1, 3, 3, 1]]);
    });

    it("formats and computes dates", () => {
        assert.equal(isLeapYear(2024), true);
        assert.equal(isLeapYear(1900), false);
        assert.equal(formatISODate(new Date("2026-03-05T12:00:00Z")), "2026-03-05");
        assert.equal(daysBetween(new Date("2026-01-01"), new Date("2026-01-11")), 10);
        const now = new Date("2026-01-01T12:00:00Z");
        assert.equal(relativeTime(new Date("2026-01-01T10:00:00Z"), now), "2h ago");
    });
});
