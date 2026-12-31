export function validateSchema(data, schema) {
    const errors = {};
    for (const [field, rules] of Object.entries(schema)) {
        const value = data[field];
        if (rules.required && (value === undefined || value === null || value === "")) {
            errors[field] = `${field} is required`;
            continue;
        }
        if (value === undefined || value === null) continue;
        if (rules.type && typeof value !== rules.type) {
            errors[field] = `${field} must be of type ${rules.type}`;
        } else if (rules.minLength !== undefined && String(value).length < rules.minLength) {
            errors[field] = `${field} must be at least ${rules.minLength} characters`;
        } else if (rules.min !== undefined && value < rules.min) {
            errors[field] = `${field} must be >= ${rules.min}`;
        } else if (rules.max !== undefined && value > rules.max) {
            errors[field] = `${field} must be <= ${rules.max}`;
        } else if (rules.pattern && !rules.pattern.test(String(value))) {
            errors[field] = `${field} format is invalid`;
        }
    }
    return { valid: Object.keys(errors).length === 0, errors };
}
