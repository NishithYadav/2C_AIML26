import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { Stack, isBalancedBrackets } from "../src/06-data-structures/stack.js";
import { Queue, CircularQueue } from "../src/06-data-structures/queue.js";
import { SinglyLinkedList } from "../src/06-data-structures/singlyLinkedList.js";
import { DoublyLinkedList } from "../src/06-data-structures/doublyLinkedList.js";
import { HashMap } from "../src/06-data-structures/hashMap.js";
import { MinHeap } from "../src/06-data-structures/minHeap.js";
import { BinarySearchTree } from "../src/06-data-structures/bst.js";
import { Graph } from "../src/06-data-structures/graph.js";
import { Trie } from "../src/06-data-structures/trie.js";

describe("06-data-structures", () => {
    it("supports Stack and bracket balancing", () => {
        const s = new Stack();
        s.push(1); s.push(2);
        assert.equal(s.pop(), 2);
        assert.equal(isBalancedBrackets("{[()]}"), true);
        assert.equal(isBalancedBrackets("{[(])}"), false);
    });

    it("supports Queue and CircularQueue", () => {
        const q = new Queue();
        q.enqueue("a"); q.enqueue("b");
        assert.equal(q.dequeue(), "a");
        const cq = new CircularQueue(2);
        assert.equal(cq.enqueue(1), true);
        assert.equal(cq.enqueue(2), true);
        assert.equal(cq.enqueue(3), false);
        assert.equal(cq.dequeue(), 1);
    });

    it("supports SinglyLinkedList operations", () => {
        const list = new SinglyLinkedList().append(1).append(2).append(3).prepend(0);
        assert.deepEqual(list.toArray(), [0, 1, 2, 3]);
        assert.deepEqual(list.reverse().toArray(), [3, 2, 1, 0]);
        assert.equal(list.hasCycle(), false);
    });

    it("supports DoublyLinkedList operations", () => {
        const dll = new DoublyLinkedList();
        dll.pushBack(1); dll.pushBack(2); dll.pushFront(0);
        assert.equal(dll.popFront(), 0);
        assert.equal(dll.popBack(), 2);
        assert.deepEqual(dll.toArray(), [1]);
    });

    it("supports HashMap operations", () => {
        const map = new HashMap(4);
        map.set("a", 1).set("b", 2).set("a", 10);
        assert.equal(map.get("a"), 10);
        assert.equal(map.has("b"), true);
        assert.equal(map.delete("b"), true);
        assert.equal(map.size, 1);
    });

    it("supports MinHeap ordering", () => {
        const h = new MinHeap();
        [5, 1, 4, 2, 3].forEach((n) => h.push(n));
        assert.deepEqual([h.pop(), h.pop(), h.pop()], [1, 2, 3]);
    });

    it("supports BST insert, search, delete, and traversals", () => {
        const bst = new BinarySearchTree();
        [5, 3, 7, 2, 4, 6, 8].forEach((n) => bst.insert(n));
        assert.deepEqual(bst.inorder(), [2, 3, 4, 5, 6, 7, 8]);
        assert.equal(bst.search(6), true);
        bst.delete(5);
        assert.equal(bst.search(5), false);
        assert.deepEqual(bst.inorder(), [2, 3, 4, 6, 7, 8]);
    });

    it("supports Graph BFS, DFS, and shortest path", () => {
        const g = new Graph();
        g.addEdge("A", "B");
        g.addEdge("A", "C");
        g.addEdge("B", "D");
        g.addEdge("C", "D");
        assert.deepEqual(g.bfs("A"), ["A", "B", "C", "D"]);
        assert.equal(g.shortestPath("A", "D").length, 3);
    });

    it("supports Trie prefix search and autocomplete", () => {
        const t = new Trie();
        ["java", "javascript", "json", "python"].forEach((w) => t.insert(w));
        assert.equal(t.search("json"), true);
        assert.equal(t.startsWith("jav"), true);
        assert.deepEqual(t.autocomplete("ja"), ["java", "javascript"]);
    });
});
