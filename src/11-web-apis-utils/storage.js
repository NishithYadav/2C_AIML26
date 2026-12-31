export function createMemoryStorage() {
    const map = new Map();
    return {
        getItem: (k) => (map.has(k) ? map.get(k) : null),
        setItem: (k, v) => map.set(k, String(v)),
        removeItem: (k) => map.delete(k),
        clear: () => map.clear()
    };
}

export class NamespacedStorage {
    constructor(namespace = "app", backend = createMemoryStorage()) {
        this.namespace = namespace;
        this.backend = backend;
    }

    #key(k) { return `${this.namespace}:${k}`; }

    set(key, value, ttlMs = null) {
        const payload = {
            value,
            expiresAt: ttlMs ? Date.now() + ttlMs : null
        };
        this.backend.setItem(this.#key(key), JSON.stringify(payload));
    }

    get(key, fallback = null) {
        const raw = this.backend.getItem(this.#key(key));
        if (!raw) return fallback;
        try {
            const payload = JSON.parse(raw);
            if (payload.expiresAt && Date.now() > payload.expiresAt) {
                this.remove(key);
                return fallback;
            }
            return payload.value;
        } catch {
            return fallback;
        }
    }

    remove(key) {
        this.backend.removeItem(this.#key(key));
    }
}
