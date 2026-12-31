class DNode {
    constructor(value, prev = null, next = null) {
        this.value = value;
        this.prev = prev;
        this.next = next;
    }
}

export class DoublyLinkedList {
    constructor() {
        this.head = null;
        this.tail = null;
        this.length = 0;
    }

    pushBack(value) {
        const node = new DNode(value, this.tail, null);
        if (this.tail) this.tail.next = node;
        else this.head = node;
        this.tail = node;
        this.length++;
    }

    pushFront(value) {
        const node = new DNode(value, null, this.head);
        if (this.head) this.head.prev = node;
        else this.tail = node;
        this.head = node;
        this.length++;
    }

    popBack() {
        if (!this.tail) return undefined;
        const val = this.tail.value;
        this.tail = this.tail.prev;
        if (this.tail) this.tail.next = null;
        else this.head = null;
        this.length--;
        return val;
    }

    popFront() {
        if (!this.head) return undefined;
        const val = this.head.value;
        this.head = this.head.next;
        if (this.head) this.head.prev = null;
        else this.tail = null;
        this.length--;
        return val;
    }

    toArray() {
        const out = [];
        for (let curr = this.head; curr; curr = curr.next) out.push(curr.value);
        return out;
    }
}
