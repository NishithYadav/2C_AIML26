export class SecureAccount {
    #balance;
    #pin;
    #transactions = [];

    constructor(owner, initialBalance = 0, pin = "0000") {
        this.owner = owner;
        this.#balance = initialBalance;
        this.#pin = pin;
    }

    get balance() {
        return this.#balance;
    }

    get transactionCount() {
        return this.#transactions.length;
    }

    deposit(amount) {
        if (amount <= 0) throw new RangeError("Deposit must be positive");
        this.#balance += amount;
        this.#transactions.push({ type: "deposit", amount });
        return this.#balance;
    }

    withdraw(amount, pin) {
        if (pin !== this.#pin) throw new Error("Invalid PIN");
        if (amount <= 0) throw new RangeError("Withdrawal must be positive");
        if (amount > this.#balance) throw new Error("Insufficient balance");
        this.#balance -= amount;
        this.#transactions.push({ type: "withdraw", amount });
        return this.#balance;
    }

    getStatement(pin) {
        if (pin !== this.#pin) throw new Error("Invalid PIN");
        return this.#transactions.map((t) => ({ ...t }));
    }
}
