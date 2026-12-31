/**
 * Arithmetic and compound assignment calculator.
 */
export function calculate(a, b, op) {
    switch (op) {
        case "+": return a + b;
        case "-": return a - b;
        case "*": return a * b;
        case "/":
            if (b === 0) throw new RangeError("Division by zero is not allowed");
            return a / b;
        case "%":
            if (b === 0) throw new RangeError("Modulo by zero is not allowed");
            return a % b;
        case "**": return a ** b;
        default: throw new Error(`Unsupported operator: ${op}`);
    }
}

export function applyOperations(initial, steps) {
    let acc = initial;
    for (const [op, operand] of steps) {
        acc = calculate(acc, operand, op);
    }
    return acc;
}
