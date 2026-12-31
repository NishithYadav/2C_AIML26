export function scorePassword(password) {
    let score = 0;
    const checks = {
        length8: password.length >= 8,
        length12: password.length >= 12,
        lower: /[a-z]/.test(password),
        upper: /[A-Z]/.test(password),
        digit: /\d/.test(password),
        symbol: /[^a-zA-Z0-9]/.test(password)
    };
    score = Object.values(checks).filter(Boolean).length;
    const label = score <= 2 ? "Weak" : score <= 4 ? "Moderate" : score === 5 ? "Strong" : "Very Strong";
    return { score, maxScore: 6, label, checks };
}

export const isValidUsername = (username) => /^[a-zA-Z][a-zA-Z0-9_]{2,19}$/.test(username);
