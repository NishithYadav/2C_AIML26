# Async Event Loop & DOM Lifecycle Notes

## JavaScript Event Loop Execution Order
1. **Call Stack**: executes synchronous code to completion.
2. **Microtask Queue**: `Promise.then/catch/finally`, `queueMicrotask`, `MutationObserver` — drained completely after each task.
3. **Macrotask Queue**: `setTimeout`, `setInterval`, UI events, I/O callbacks.

```js
console.log("1 sync");
setTimeout(() => console.log("4 macrotask"), 0);
Promise.resolve().then(() => console.log("3 microtask"));
console.log("2 sync");
```

## DOM Best Practices
- Use `addEventListener` instead of inline `onclick` handlers.
- Prefer `textContent` over `innerHTML` for untrusted text.
- Use event delegation on parent containers for dynamic lists.
- Batch DOM updates using `DocumentFragment` for large renders.
- Debounce `input`/`resize` handlers and throttle `scroll` handlers.
