# JavaScript Quick Reference Cheatsheet

## Variables & Scope
- `const`: block-scoped, cannot be reassigned (default choice).
- `let`: block-scoped, reassignable.
- `var`: function-scoped, hoisted (avoid in modern JS).

## Primitive Types (7)
`string`, `number`, `bigint`, `boolean`, `undefined`, `null`, `symbol`.

## Essential Array Methods
| Method | Mutates? | Purpose |
| --- | --- | --- |
| `map` | No | Transform every element |
| `filter` | No | Keep elements matching predicate |
| `reduce` | No | Fold array into single value |
| `find` / `findIndex` | No | Locate first match |
| `some` / `every` | No | Boolean test across elements |
| `flat` / `flatMap` | No | Flatten nested arrays |
| `slice` | No | Extract subarray copy |
| `splice` | Yes | Add/remove items in place |

## Equality
- `===`: strict equality (no type coercion).
- `Object.is(NaN, NaN)` is `true`; `NaN === NaN` is `false`.
- `??`: nullish coalescing (only falls back on `null` or `undefined`).
- `?.`: optional chaining for safe nested property access.
