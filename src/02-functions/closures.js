/**
 * Lexical scope and closure factories.
 */
export function createCounter(initial = 0, step = 1) {
    let count = initial;
    return {
        increment: () => (count += step),
        decrement: () => (count -= step),
        reset: () => (count = initial),
        value: () => count
    };
}

export function createBankVault(initialBalance = 0) {
    let balance = initialBalance;
    const history = [];
    return {
        deposit(amount) {
            if (amount <= 0) throw new RangeError("Deposit must be positive");
            balance += amount;
            history.push({ type: "deposit", amount, balance });
            return balance;
        },
        withdraw(amount) {
            if (amount <= 0) throw new RangeError("Withdrawal must be positive");
            if (amount > balance) throw new Error("Insufficient funds");
            balance -= amount;
            history.push({ type: "withdraw", amount, balance });
            return balance;
        },
        getBalance: () => balance,
        getHistory: () => history.map((entry) => ({ ...entry }))
    };
}

export function createMultiplier(factor) {
    return (value) => value * factor;
}
