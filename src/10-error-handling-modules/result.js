export const ok = (value) => ({ ok: true, value, error: null });
export const err = (error) => ({ ok: false, value: null, error });

export function tryCatch(fn) {
    try {
        return ok(fn());
    } catch (error) {
        return err(error);
    }
}

export function mapResult(result, fn) {
    return result.ok ? ok(fn(result.value)) : result;
}
