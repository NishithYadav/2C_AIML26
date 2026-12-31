export class MinHeap {
    #heap = [];
    #compare;

    constructor(compare = (a, b) => a - b) {
        this.#compare = compare;
    }

    get size() { return this.#heap.length; }
    peek() { return this.#heap[0]; }

    push(value) {
        this.#heap.push(value);
        this.#siftUp(this.#heap.length - 1);
    }

    pop() {
        if (this.#heap.length === 0) return undefined;
        const top = this.#heap[0];
        const last = this.#heap.pop();
        if (this.#heap.length > 0) {
            this.#heap[0] = last;
            this.#siftDown(0);
        }
        return top;
    }

    #siftUp(i) {
        while (i > 0) {
            const parent = (i - 1) >> 1;
            if (this.#compare(this.#heap[i], this.#heap[parent]) >= 0) break;
            [this.#heap[i], this.#heap[parent]] = [this.#heap[parent], this.#heap[i]];
            i = parent;
        }
    }

    #siftDown(i) {
        const n = this.#heap.length;
        while (true) {
            const l = 2 * i + 1;
            const r = 2 * i + 2;
            let smallest = i;
            if (l < n && this.#compare(this.#heap[l], this.#heap[smallest]) < 0) smallest = l;
            if (r < n && this.#compare(this.#heap[r], this.#heap[smallest]) < 0) smallest = r;
            if (smallest === i) break;
            [this.#heap[i], this.#heap[smallest]] = [this.#heap[smallest], this.#heap[i]];
            i = smallest;
        }
    }
}
