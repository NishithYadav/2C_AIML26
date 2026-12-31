import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { promisify } from "../src/08-async/promisify.js";
import { delay, withTimeout, abortableDelay } from "../src/08-async/timing.js";
import { summarizeAllSettled, firstFulfilled } from "../src/08-async/combinators.js";
import { runSequential, runParallel, waterfall } from "../src/08-async/runners.js";
import { retry } from "../src/08-async/retry.js";
import { asyncPool } from "../src/08-async/pool.js";
import { AsyncCache } from "../src/08-async/asyncCache.js";
import { paginate, collectAsync } from "../src/08-async/paginator.js";
import { createMockApi } from "../src/08-async/mockApi.js";

describe("08-async", () => {
    it("promisifies callback functions", async () => {
        const cbAdd = (a, b, cb) => cb(null, a + b);
        const add = promisify(cbAdd);
        assert.equal(await add(3, 4), 7);
    });

    it("handles timeouts and abort signals", async () => {
        assert.equal(await withTimeout(delay(5, "ok"), 100), "ok");
        await assert.rejects(() => withTimeout(delay(100, "late"), 10));
        const ctrl = new AbortController();
        const p = abortableDelay(100, ctrl.signal);
        ctrl.abort();
        await assert.rejects(() => p);
    });

    it("summarizes promise combinators", async () => {
        const summary = await summarizeAllSettled([Promise.resolve(1), Promise.reject("boom"), Promise.resolve(2)]);
        assert.deepEqual(summary.fulfilled, [1, 2]);
        assert.equal(summary.rejected.length, 1);
        assert.equal(await firstFulfilled([Promise.reject("no"), Promise.resolve("yes")]), "yes");
    });

    it("runs sequential, parallel, and waterfall flows", async () => {
        const log = [];
        const seq = await runSequential([
            async () => { log.push(1); return "a"; },
            async () => { log.push(2); return "b"; }
        ]);
        assert.deepEqual(seq, ["a", "b"]);
        assert.deepEqual(log, [1, 2]);
        assert.deepEqual(await runParallel([() => delay(5, 1), () => delay(5, 2)]), [1, 2]);
        assert.equal(await waterfall(2, [(x) => x + 3, async (x) => x * 4]), 20);
    });

    it("retries flaky operations", async () => {
        let tries = 0;
        const val = await retry(async () => {
            tries++;
            if (tries < 3) throw new Error("fail");
            return "recovered";
        }, { retries: 3, baseDelayMs: 1 });
        assert.equal(val, "recovered");
        assert.equal(tries, 3);
    });

    it("limits concurrency in asyncPool", async () => {
        let active = 0;
        let maxActive = 0;
        const out = await asyncPool(2, [1, 2, 3, 4, 5], async (n) => {
            active++;
            maxActive = Math.max(maxActive, active);
            await delay(5);
            active--;
            return n * 10;
        });
        assert.deepEqual(out, [10, 20, 30, 40, 50]);
        assert.ok(maxActive <= 2);
    });

    it("caches async results with TTL", async () => {
        let loads = 0;
        const cache = new AsyncCache(100);
        const loader = async () => ++loads;
        assert.equal(await cache.getOrLoad("k", loader), 1);
        assert.equal(await cache.getOrLoad("k", loader), 1);
        assert.equal(loads, 1);
    });

    it("paginates async iterables", async () => {
        const pages = {
            null: { items: [1, 2], nextCursor: "p2" },
            p2: { items: [3, 4], nextCursor: null }
        };
        const items = await collectAsync(paginate(async (cursor) => pages[String(cursor)]));
        assert.deepEqual(items, [1, 2, 3, 4]);
    });

    it("simulates REST API CRUD operations", async () => {
        const api = createMockApi([{ id: 1, name: "JS" }]);
        await api.create({ id: 2, name: "HTML" }, 1);
        assert.equal((await api.list(1)).length, 2);
        assert.equal((await api.get(2, 1)).name, "HTML");
        assert.equal(await api.remove(1, 1), true);
    });
});
