export class Stack {
    #items = [];
    push(value) { this.#items.push(value); return this.size; }
    pop() { return this.#items.pop(); }
    peek() { return this.#items[this.#items.length - 1]; }
    get size() { return this.#items.length; }
    get isEmpty() { return this.#items.length === 0; }
    toArray() { return [...this.#items]; }
}

export function isBalancedBrackets(expr) {
    const stack = new Stack();
    const pairs = { ")": "(", "]": "[", "}": "{" };
    const opens = new Set(Object.values(pairs));
    for (const ch of expr) {
        if (opens.has(ch)) stack.push(ch);
        else if (ch in pairs) {
            if (stack.pop() !== pairs[ch]) return false;
        }
    }
    return stack.isEmpty;
}
