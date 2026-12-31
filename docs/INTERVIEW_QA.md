# JavaScript Interview Questions & Solutions

1. **What is a closure?**
   A function bundled with references to its lexical environment, allowing access to outer variables after the outer function returns. See `src/02-functions/closures.js`.

2. **Difference between `call`, `apply`, and `bind`?**
   `call` invokes immediately with positional args; `apply` invokes immediately with an array of args; `bind` returns a new function with `this` fixed. See `src/02-functions/context.js`.

3. **How does `debounce` differ from `throttle`?**
   `debounce` waits until calls stop for `waitMs`; `throttle` runs at most once per `intervalMs`. See `src/09-functional-patterns/rateLimit.js`.

4. **`Promise.all` vs `Promise.allSettled` vs `Promise.any`?**
   `all` rejects on the first failure; `allSettled` waits for all and returns status objects; `any` resolves with the first fulfilled promise. See `src/08-async/combinators.js`.

5. **How does prototypal inheritance work?**
   Objects delegate property lookup along an internal `[[Prototype]]` chain (`Object.create`). ES6 `class` is cleaner syntax over the same mechanism. See `src/05-objects-oop/prototypes.js`.

6. **How do you prevent XSS when rendering user input?**
   Prefer `textContent` or explicitly escape `&`, `<`, `>`, `"`, and `'`. See `src/04-strings-regex/templates.js`.
