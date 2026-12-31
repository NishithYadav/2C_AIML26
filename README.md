# 2C_AIML26 — JavaScript Web Development Syllabus

A complete, zero-dependency JavaScript Web Development repository containing refactored class labs, 11 structured syllabus modules, 20 interactive browser apps/games, reference guides, and automated Node.js unit tests.

## Quick Start

### Run All Unit Tests (Node.js v18+)
```bash
npm test
```

### View Repository Inventory
```bash
npm run verify
```

### Open Interactive Browser Labs
Open [`index.html`](index.html) directly in any modern browser to browse, search, and filter all **29** interactive HTML/CSS/JS labs.

## Curriculum Structure

| Folder | Topic | Highlights |
| --- | --- | --- |
| `./` | Original Class Labs (Refactored) | Voting flow, Reverse Number, Registration Form, Student Gradebook, Bank Account Manager, Shopping Cart |
| `src/01-basics` | Basics | Types, coercion, operators, conditionals, switch, loops, numbers, patterns, dates |
| `src/02-functions` | Functions & Scope | Closures, IIFE, recursion, HOFs, `call`/`apply`/`bind`, immutability, generators |
| `src/03-arrays` | Arrays & Iteration | Pipelines, groupBy/partition, set ops, multi-key sort, matrices, stats, polyfills |
| `src/04-strings-regex` | Strings & RegExp | Case converters, palindrome/anagram, ciphers, validators, markdown/log parsers |
| `src/05-objects-oop` | Objects & OOP | Deep merge/equal, dot paths, prototypes, ES6 classes, private fields, Library, Cart |
| `src/06-data-structures` | Data Structures | Stack, Queue, CircularQueue, Linked Lists, HashMap, MinHeap, BST, Graph, Trie |
| `src/07-algorithms` | Algorithms | Binary/interpolation search, sorting, DP, LCS/edit distance/KMP, backtracking, greedy |
| `src/08-async` | Asynchronous JS | Promisify, timeout/abort, combinators, retry backoff, asyncPool, TTL cache, mock API |
| `src/09-functional-patterns` | Patterns | Curry, pipe/compose, memoize, debounce/throttle, EventEmitter, Singleton/Factory/Observer/Strategy, Store |
| `src/10-error-handling-modules` | Errors & Validation | Custom error hierarchy, Result (`ok`/`err`), schema validator |
| `src/11-web-apis-utils` | Web API Utils | Query parser, mini SPA router, CSV parser, safe JSON, TTL storage, mini vDOM |
| `demos/` | Interactive DOM Labs | Counter, Todo, Data Table, Event Inspector, Calculator, Timer, Quiz, Expenses SVG, Markdown, Regex, Converter, Password Gen, Typing Test, Kanban, Tic-Tac-Toe AI, Memory Match, Canvas Pad, Sort Visualizer, Async Weather |
| `docs/` | Study Guides | Guidelines, JS Cheatsheet, ES6+ Guide, Event Loop & DOM notes, Interview Q&A |
| `tests/` | Automated Tests | Built-in `node:test` suites verifying every module under `src/` |

## License
MIT
