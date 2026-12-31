export class EventEmitter {
    #listeners = new Map();

    on(event, handler) {
        if (!this.#listeners.has(event)) this.#listeners.set(event, new Set());
        this.#listeners.get(event).add(handler);
        return () => this.off(event, handler);
    }

    once(event, handler) {
        const wrapper = (...args) => {
            this.off(event, wrapper);
            handler(...args);
        };
        return this.on(event, wrapper);
    }

    off(event, handler) {
        this.#listeners.get(event)?.delete(handler);
    }

    emit(event, ...args) {
        const set = this.#listeners.get(event);
        if (!set) return 0;
        let count = 0;
        for (const handler of [...set]) {
            handler(...args);
            count++;
        }
        return count;
    }
}
