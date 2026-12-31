# ES6+ Features & Best Practices Guide

## Modern Syntax You Should Know
- **Arrow functions**: concise syntax with lexical `this`.
- **Destructuring**: extract values cleanly from arrays and objects.
- **Rest & Spread (`...`)**: collect arguments or clone/merge collections.
- **Template literals**: multi-line strings with `${expression}` interpolation.
- **Default parameters**: `function greet(name = "Guest") {}`.
- **Modules (`import` / `export`)**: split code into cohesive, reusable files.
- **Classes & private fields (`#balance`)**: structured OOP encapsulation.
- **Map & Set**: dedicated hash collections without prototype key collisions.
- **Optional chaining & nullish coalescing**: safer defensive reads.

## Best Practices
1. Keep functions small and single-purpose.
2. Prefer pure functions and immutable updates when managing state.
3. Validate external input early and throw descriptive error classes.
4. Escape untrusted strings before inserting into HTML to prevent XSS.
5. Write automated unit tests alongside core logic modules.
