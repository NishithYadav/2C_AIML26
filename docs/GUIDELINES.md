# Coding Guidelines & Usage

## Environment

- **Node.js**: v18+ (tested on Node v24) for `src/` modules and `node:test` suites.
- **Browser**: Any modern browser (Chrome, Edge, Firefox, Safari) to open `index.html` or any file inside `demos/`.

## Conventions

- Use ES Modules (`import` / `export`) in `src/` and `tests/`.
- Prefer `const` by default, `let` only when reassigning.
- Keep functions small, pure where possible, and well-documented with JSDoc comments.
- Follow Conventional Commits (`feat`, `fix`, `refactor`, `style`, `test`, `docs`, `chore`).
- Every module folder under `src/` includes a matching test suite in `tests/`.
