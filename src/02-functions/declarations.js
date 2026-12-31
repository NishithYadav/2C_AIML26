/**
 * Contrasts function declaration, expression, and arrow function syntax.
 */
export function addDeclaration(a, b) {
    return a + b;
}

export const addExpression = function (a, b) {
    return a + b;
};

export const addArrow = (a, b) => a + b;

export const createGreeting = (name = "Learner") => `Hello, ${name}!`;
