import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { ValidationError, NotFoundError, AuthError } from "../src/10-error-handling-modules/errors.js";
import { tryCatch, mapResult } from "../src/10-error-handling-modules/result.js";
import { validateSchema } from "../src/10-error-handling-modules/validator.js";
import { parseQuery, buildQuery } from "../src/11-web-apis-utils/queryString.js";
import { MiniRouter } from "../src/11-web-apis-utils/router.js";
import { parseCSV, serializeCSV } from "../src/11-web-apis-utils/csv.js";
import { safeJsonParse, safeJsonStringify } from "../src/11-web-apis-utils/safeJson.js";
import { NamespacedStorage } from "../src/11-web-apis-utils/storage.js";
import { h, renderToHTML } from "../src/11-web-apis-utils/vdom.js";

describe("10-errors & 11-web-apis", () => {
    it("creates custom error hierarchy", () => {
        assert.equal(new ValidationError("bad").status, 400);
        assert.equal(new NotFoundError("User").status, 404);
        assert.equal(new AuthError().status, 401);
    });

    it("wraps operations in Result objects", () => {
        const good = mapResult(tryCatch(() => 10), (v) => v * 2);
        const bad = tryCatch(() => { throw new Error("oops"); });
        assert.equal(good.value, 20);
        assert.equal(bad.ok, false);
    });

    it("validates objects against schema", () => {
        const schema = { name: { required: true, minLength: 2 }, age: { type: "number", min: 18 } };
        assert.equal(validateSchema({ name: "Nishith", age: 20 }, schema).valid, true);
        assert.equal(validateSchema({ name: "A", age: 12 }, schema).valid, false);
    });

    it("parses and builds query strings", () => {
        assert.deepEqual(parseQuery("?a=1&tag=js&tag=web"), { a: "1", tag: ["js", "web"] });
        assert.equal(buildQuery({ a: 1, tag: ["js", "web"] }), "?a=1&tag=js&tag=web");
    });

    it("matches dynamic routes in MiniRouter", () => {
        const r = new MiniRouter().add("/users/:id", () => "user");
        const m = r.match("#/users/42");
        assert.deepEqual(m.params, { id: "42" });
        assert.equal(r.match("/missing"), null);
    });

    it("round-trips CSV with quoted commas", () => {
        const rows = [{ name: "Yadav, Nishith", score: "95" }];
        const csv = serializeCSV(rows);
        assert.deepEqual(parseCSV(csv), rows);
    });

    it("safely parses and stringifies JSON", () => {
        assert.deepEqual(safeJsonParse("bad", { ok: false }), { ok: false });
        const circular = { a: 1 };
        circular.self = circular;
        assert.ok(safeJsonStringify(circular).includes("[Circular]"));
    });

    it("stores namespaced values with TTL", () => {
        const store = new NamespacedStorage("demo");
        store.set("user", { name: "Nishith" }, 5000);
        assert.deepEqual(store.get("user"), { name: "Nishith" });
        store.remove("user");
        assert.equal(store.get("user", "fallback"), "fallback");
    });

    it("renders virtual DOM nodes safely to HTML", () => {
        const tree = h("div", { class: "box" }, h("h1", null, "<JS>"));
        assert.equal(renderToHTML(tree), '<div class="box"><h1>&lt;JS&gt;</h1></div>');
    });
});
