import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { formatUserSummary, createDynamicObject, swapEntries } from "../src/05-objects-oop/destructuring.js";
import { deepMerge, deepEqual, pick, omit } from "../src/05-objects-oop/objectUtils.js";
import { getPath, setPath, flattenObject } from "../src/05-objects-oop/paths.js";
import { Animal, Dog } from "../src/05-objects-oop/prototypes.js";
import { Shape, Circle, Rectangle, Triangle } from "../src/05-objects-oop/shapes.js";
import { SecureAccount } from "../src/05-objects-oop/secureAccount.js";
import { Book, Member, Library } from "../src/05-objects-oop/library.js";
import { StudentGradebook } from "../src/05-objects-oop/gradebook.js";
import { Product, ShoppingCart } from "../src/05-objects-oop/shoppingCart.js";

describe("05-objects-oop", () => {
    it("destructures and builds objects", () => {
        assert.equal(formatUserSummary({ name: "Nishith" }), "Nishith (Student) — N/A");
        assert.deepEqual(createDynamicObject([["a", 1], ["b", 2]]), { a: 1, b: 2 });
        assert.deepEqual(swapEntries([1, 2]), [2, 1]);
    });

    it("merges, compares, picks, and omits object properties", () => {
        assert.deepEqual(deepMerge({ a: { x: 1 } }, { a: { y: 2 } }), { a: { x: 1, y: 2 } });
        assert.equal(deepEqual({ a: [1, { b: 2 }] }, { a: [1, { b: 2 }] }), true);
        assert.deepEqual(pick({ a: 1, b: 2, c: 3 }, ["a", "c"]), { a: 1, c: 3 });
        assert.deepEqual(omit({ a: 1, b: 2, c: 3 }, ["b"]), { a: 1, c: 3 });
    });

    it("handles dot paths and flattening", () => {
        const obj = { a: { b: { c: 42 } } };
        assert.equal(getPath(obj, "a.b.c"), 42);
        assert.equal(setPath(obj, "a.b.d", 99).a.b.d, 99);
        assert.deepEqual(flattenObject(obj), { "a.b.c": 42 });
    });

    it("supports prototype inheritance", () => {
        const d = new Dog("Rex", "Lab");
        assert.equal(d instanceof Animal, true);
        assert.equal(d.speak(), "Rex (Lab) barks");
    });

    it("models Shape polymorphism", () => {
        assert.throws(() => new Shape("X"));
        assert.equal(Math.round(new Circle(10).area()), 314);
        assert.equal(new Rectangle(4, 5).perimeter(), 18);
        assert.equal(new Triangle(3, 4, 5).area(), 6);
    });

    it("protects private fields in SecureAccount", () => {
        const acc = new SecureAccount("Nishith", 1000, "1234");
        acc.deposit(500);
        assert.throws(() => acc.withdraw(100, "9999"));
        assert.equal(acc.withdraw(200, "1234"), 1300);
        assert.equal(acc.transactionCount, 2);
    });

    it("manages library loans", () => {
        const lib = new Library();
        lib.addBook(new Book("1", "JS Guide", "MDN"));
        lib.registerMember(new Member("m1", "Nishith"));
        lib.borrowBook("m1", "1");
        assert.throws(() => lib.borrowBook("m1", "1"));
        lib.returnBook("m1", "1");
        assert.equal(lib.books.get("1").available, true);
    });

    it("ranks students in gradebook", () => {
        const gb = new StudentGradebook();
        gb.addScore("A", "JS", 80);
        gb.addScore("B", "JS", 95);
        assert.equal(gb.getRankings()[0].student, "B");
    });

    it("calculates shopping cart totals", () => {
        const cart = new ShoppingCart();
        cart.add(new Product("s1", "Book", 100), 2);
        assert.equal(cart.itemCount(), 2);
        assert.equal(cart.total(0.1, 20), 198);
    });
});
