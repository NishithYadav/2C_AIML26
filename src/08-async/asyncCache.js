export class AsyncCache {
    #store = new Map();
    #inflight = new Map();

    constructor(defaultTtlMs = 5000) {
        this.defaultTtlMs = defaultTtlMs;
    }

    async getOrLoad(key, loader, ttlMs = this.defaultTtlMs) {
        const cached = this.#store.get(key);
        if (cached && cached.expiresAt > Date.now()) {
            return cached.value;
        }
        if (this.#inflight.has(key)) {
            return this.#inflight.get(key);
        }
        const promise = Promise.resolve()
            .then(loader)
            .then((value) => {
                this.#store.set(key, { value, expiresAt: Date.now() + ttlMs });
                return value;
            })
            .finally(() => this.#inflight.delete(key));
        this.#inflight.set(key, promise);
        return promise;
    }

    clear() {
        this.#store.clear();
    }
}
