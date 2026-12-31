export class HashMap {
    constructor(capacity = 16) {
        this.buckets = Array.from({ length: capacity }, () => []);
        this.size = 0;
    }

    #hash(key) {
        const str = String(key);
        let h = 5381;
        for (let i = 0; i < str.length; i++) {
            h = (h * 33) ^ str.charCodeAt(i);
        }
        return Math.abs(h) % this.buckets.length;
    }

    set(key, value) {
        const bucket = this.buckets[this.#hash(key)];
        const found = bucket.find(([k]) => k === key);
        if (found) found[1] = value;
        else { bucket.push([key, value]); this.size++; }
        return this;
    }

    get(key) {
        const found = this.buckets[this.#hash(key)].find(([k]) => k === key);
        return found ? found[1] : undefined;
    }

    has(key) {
        return this.buckets[this.#hash(key)].some(([k]) => k === key);
    }

    delete(key) {
        const bucket = this.buckets[this.#hash(key)];
        const idx = bucket.findIndex(([k]) => k === key);
        if (idx === -1) return false;
        bucket.splice(idx, 1);
        this.size--;
        return true;
    }
}
