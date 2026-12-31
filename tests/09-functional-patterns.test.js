import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { curry, partial } from "../src/09-functional-patterns/curry.js";
import { pipe, compose } from "../src/09-functional-patterns/compose.js";
import { memoize } from "../src/09-functional-patterns/memoize.js";
import { debounce, throttle } from "../src/09-functional-patterns/rateLimit.js";
import { EventEmitter } from "../src/09-functional-patterns/eventEmitter.js";
import { AppConfig, createNotification } from "../src/09-functional-patterns/creational.js";
import { Subject, PricingContext, pricingStrategies } from "../src/09-functional-patterns/behavioral.js";
import { CommandManager } from "../src/09-functional-patterns/command.js";
import { createStore } from "../src/09-functional-patterns/store.js";
import { delay } from "../src/08-async/timing.js";

describe("09-functional-patterns", () => {
    it("curries and partially applies functions", () => {
        const add3 = (a, b, c) => a + b + c;
        assert.equal(curry(add3)(1)(2)(3), 6);
        assert.equal(partial(add3, 1, 2)(3), 6);
    });

    it("pipes and composes functions", () => {
        const inc = (x) => x + 1;
        const dbl = (x) => x * 2;
        assert.equal(pipe(inc, dbl)(3), 8);
        assert.equal(compose(inc, dbl)(3), 7);
    });

    it("memoizes expensive calls", () => {
        let calls = 0;
        const sq = memoize((n) => { calls++; return n * n; });
        assert.equal(sq(5), 25);
        assert.equal(sq(5), 25);
        assert.equal(calls, 1);
    });

    it("debounces and throttles calls", async () => {
        let d = 0;
        const debounced = debounce(() => d++, 15);
        debounced(); debounced(); debounced();
        await delay(30);
        assert.equal(d, 1);

        let t = 0;
        const throttled = throttle(() => t++, 100);
        throttled(); throttled();
        assert.equal(t, 1);
    });

    it("emits and removes events", () => {
        const ee = new EventEmitter();
        let sum = 0;
        const off = ee.on("add", (n) => { sum += n; });
        ee.once("init", () => { sum += 100; });
        ee.emit("init"); ee.emit("init");
        ee.emit("add", 5);
        off();
        ee.emit("add", 10);
        assert.equal(sum, 105);
    });

    it("implements Singleton and Factory", () => {
        AppConfig.resetForTests();
        const a = new AppConfig({ env: "dev" });
        const b = AppConfig.getInstance();
        assert.equal(a, b);
        assert.equal(createNotification("sms", "Hi").channel, "sms");
    });

    it("implements Observer and Strategy", () => {
        const s = new Subject();
        const seen = [];
        s.subscribe((v) => seen.push(v));
        s.notify("ok");
        assert.deepEqual(seen, ["ok"]);
        const pricing = new PricingContext(pricingStrategies.student);
        assert.equal(pricing.calculate(100), 80);
    });

    it("executes undo/redo commands", () => {
        let value = 0;
        const mgr = new CommandManager();
        mgr.execute({ execute: () => { value += 5; }, undo: () => { value -= 5; } });
        assert.equal(value, 5);
        mgr.undo();
        assert.equal(value, 0);
        mgr.redo();
        assert.equal(value, 5);
    });

    it("manages state with Redux-style store", () => {
        const store = createStore((s, a) => (a.type === "INC" ? s + 1 : s), 0);
        let latest = 0;
        store.subscribe((s) => { latest = s; });
        store.dispatch({ type: "INC" });
        store.dispatch({ type: "INC" });
        assert.equal(store.getState(), 2);
        assert.equal(latest, 2);
    });
});
