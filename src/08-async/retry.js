import { delay } from "./timing.js";

export async function retry(fn, { retries = 3, baseDelayMs = 10, factor = 2 } = {}) {
    let lastError;
    for (let attempt = 0; attempt <= retries; attempt++) {
        try {
            return await fn(attempt);
        } catch (err) {
            lastError = err;
            if (attempt < retries) {
                await delay(baseDelayMs * factor ** attempt);
            }
        }
    }
    throw lastError;
}
