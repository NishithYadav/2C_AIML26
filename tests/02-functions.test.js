import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { addDeclaration, addExpression, addArrow, createGreeting } from "../src/02-functions/declarations.js";
import { sumAll, buildProfile, mergeArrays } from "../src/02-functions/parameters.js";
import { createCounter, createBankVault, createMultiplier } from "../src/02-functions/closures.js";
import { IdGenerator } from "../src/02-functions/iife.js";
import { power, flattenRecursive, deepClone, towerOfHanoi } from "../src/02-functions/recursion.js";
import { once, times, negate, after } from "../src/02-functions/hof.js";
import { invokeWithCall, invokeWithApply, bindWithDefaults, borrowMethod } from "../src/02-functions/context.js";
import { addItemImmutable, removeItemAt, updateObjectImmutable, updateAtIndex } from "../src/02-functions/purity.js";
import { range, fibonacciGen, chunks, take } from "../src/02-functions/generators.js";

describe("02-functions", () => {
    it("supports declaration, expression, and arrow functions", () => {
        assert.equal(addDeclaration(2, 3), 5);
        assert.equal(addExpression(2, 3), 5);
        assert.equal(addArrow(2, 3), 5);
        assert.equal(createGreeting(), "Hello, Learner!");
    });

    it("handles rest/default/spread parameters", () => {
        assert.equal(sumAll(1, 2, 3, 4), 10);
        assert.deepEqual(buildProfile("Nishith", { year: 2 }), {
            name: "Nishith",
            role: "student",
            section: "2C_AIML26",
            year: 2
        });
        assert.deepEqual(mergeArrays([1], [2, 3]), [1, 2, 3]);
    });

    it("encapsulates state with closures", () => {
        const c = createCounter(10, 2);
        assert.equal(c.increment(), 12);
        assert.equal(c.decrement(), 10);
        assert.equal(c.reset(), 10);
        const vault = createBankVault(100);
        assert.equal(vault.deposit(50), 150);
        assert.equal(vault.withdraw(30), 120);
        assert.throws(() => vault.withdraw(500));
        assert.equal(createMultiplier(3)(7), 21);
    });

    it("generates sequential IDs with IIFE module", () => {
        IdGenerator.reset();
        assert.equal(IdGenerator.next(), "ID-0001");
        assert.equal(IdGenerator.next("USR"), "USR-0002");
        assert.equal(IdGenerator.current(), 2);
    });

    it("solves recursive tasks", () => {
        assert.equal(power(2, 10), 1024);
        assert.deepEqual(flattenRecursive([1, [2, [3, 4]], 5]), [1, 2, 3, 4, 5]);
        const orig = { a: { b: 1 } };
        const copy = deepClone(orig);
        copy.a.b = 99;
        assert.equal(orig.a.b, 1);
        assert.equal(towerOfHanoi(3).length, 7);
    });

    it("composes higher-order functions", () => {
        let count = 0;
        const init = once(() => ++count);
        assert.equal(init(), 1);
        assert.equal(init(), 1);
        assert.deepEqual(times(3, (i) => i * 2), [0, 2, 4]);
        const isOdd = negate((n) => n % 2 === 0);
        assert.equal(isOdd(3), true);
        const trigger = after(2, () => "fired");
        assert.equal(trigger(), undefined);
        assert.equal(trigger(), "fired");
    });

    it("binds context with call, apply, bind", () => {
        const greet = function (p) { return `${p}, ${this.name}`; };
        assert.equal(invokeWithCall(greet, { name: "Nishith" }, "Hi"), "Hi, Nishith");
        assert.equal(invokeWithApply(greet, { name: "AIML" }, ["Hey"]), "Hey, AIML");
        const bound = bindWithDefaults(greet, { name: "JS" }, "Yo");
        assert.equal(bound(), "Yo, JS");
        assert.deepEqual(borrowMethod({ 0: "a", 1: "b", length: 2 }, Array.prototype, "slice", 0), ["a", "b"]);
    });

    it("updates arrays and objects immutably", () => {
        const list = [1, 2, 3];
        assert.deepEqual(addItemImmutable(list, 4), [1, 2, 3, 4]);
        assert.deepEqual(list, [1, 2, 3]);
        assert.deepEqual(removeItemAt(list, 1), [1, 3]);
        assert.deepEqual(updateObjectImmutable({ a: 1 }, { b: 2 }), { a: 1, b: 2 });
        assert.deepEqual(updateAtIndex(list, 1, (x) => x * 10), [1, 20, 3]);
    });

    it("produces values from generators", () => {
        assert.deepEqual([...range(0, 6, 2)], [0, 2, 4]);
        assert.deepEqual(take(fibonacciGen(), 7), [0, 1, 1, 2, 3, 5, 8]);
        assert.deepEqual([...chunks([1, 2, 3, 4, 5], 2)], [[1, 2], [3, 4], [5]]);
    });
});
