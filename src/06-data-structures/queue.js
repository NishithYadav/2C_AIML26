export class Queue {
    #data = [];
    #head = 0;

    enqueue(value) {
        this.#data.push(value);
        return this.size;
    }

    dequeue() {
        if (this.isEmpty) return undefined;
        const val = this.#data[this.#head++];
        if (this.#head > 32 && this.#head * 2 >= this.#data.length) {
            this.#data = this.#data.slice(this.#head);
            this.#head = 0;
        }
        return val;
    }

    peek() { return this.isEmpty ? undefined : this.#data[this.#head]; }
    get size() { return this.#data.length - this.#head; }
    get isEmpty() { return this.size === 0; }
}

export class CircularQueue {
    constructor(capacity) {
        if (capacity <= 0) throw new RangeError("Capacity must be positive");
        this.capacity = capacity;
        this.buffer = new Array(capacity);
        this.head = 0;
        this.tail = 0;
        this.length = 0;
    }

    enqueue(value) {
        if (this.isFull) return false;
        this.buffer[this.tail] = value;
        this.tail = (this.tail + 1) % this.capacity;
        this.length++;
        return true;
    }

    dequeue() {
        if (this.isEmpty) return undefined;
        const val = this.buffer[this.head];
        this.buffer[this.head] = undefined;
        this.head = (this.head + 1) % this.capacity;
        this.length--;
        return val;
    }

    get isEmpty() { return this.length === 0; }
    get isFull() { return this.length === this.capacity; }
}
