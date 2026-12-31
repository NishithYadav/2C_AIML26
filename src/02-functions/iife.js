/**
 * Module pattern via IIFE demonstrating private state encapsulation.
 */
export const IdGenerator = (() => {
    let seq = 0;
    const prefix = "ID";

    function next(customPrefix = prefix) {
        seq += 1;
        return `${customPrefix}-${String(seq).padStart(4, "0")}`;
    }

    function reset() {
        seq = 0;
    }

    function current() {
        return seq;
    }

    return { next, reset, current };
})();
