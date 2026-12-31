class Node {
    constructor(value, next = null) {
        this.value = value;
        this.next = next;
    }
}

export class SinglyLinkedList {
    constructor() {
        this.head = null;
        this.tail = null;
        this.length = 0;
    }

    append(value) {
        const node = new Node(value);
        if (!this.head) this.head = this.tail = node;
        else { this.tail.next = node; this.tail = node; }
        this.length++;
        return this;
    }

    prepend(value) {
        const node = new Node(value, this.head);
        this.head = node;
        if (!this.tail) this.tail = node;
        this.length++;
        return this;
    }

    reverse() {
        let prev = null;
        let curr = this.head;
        this.tail = this.head;
        while (curr) {
            const next = curr.next;
            curr.next = prev;
            prev = curr;
            curr = next;
        }
        this.head = prev;
        return this;
    }

    hasCycle() {
        let slow = this.head;
        let fast = this.head;
        while (fast && fast.next) {
            slow = slow.next;
            fast = fast.next.next;
            if (slow === fast) return true;
        }
        return false;
    }

    toArray() {
        const out = [];
        let curr = this.head;
        while (curr) {
            out.push(curr.value);
            curr = curr.next;
        }
        return out;
    }
}
