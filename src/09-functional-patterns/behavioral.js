export class Subject {
    #observers = new Set();
    subscribe(observer) { this.#observers.add(observer); return () => this.#observers.delete(observer); }
    notify(payload) {
        for (const observer of this.#observers) observer(payload);
    }
}

export class PricingContext {
    constructor(strategy) {
        this.strategy = strategy;
    }
    setStrategy(strategy) { this.strategy = strategy; }
    calculate(price) { return this.strategy(price); }
}

export const pricingStrategies = {
    regular: (p) => p,
    student: (p) => p * 0.8,
    festival: (p) => p * 0.7
};
