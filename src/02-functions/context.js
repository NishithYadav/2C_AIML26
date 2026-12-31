/**
 * Demonstrates explicit `this` binding with call, apply, and bind.
 */
export function invokeWithCall(fn, ctx, ...args) {
    return fn.call(ctx, ...args);
}

export function invokeWithApply(fn, ctx, args) {
    return fn.apply(ctx, args);
}

export function bindWithDefaults(fn, ctx, ...presetArgs) {
    return function (...laterArgs) {
        return fn.apply(ctx, [...presetArgs, ...laterArgs]);
    };
}

export function borrowMethod(target, methodOwner, methodName, ...args) {
    return methodOwner[methodName].apply(target, args);
}
