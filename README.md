# test-repo

Minimal TypeScript project managed with pnpm.

## Requirements

- Node.js 22 or newer
- pnpm 10

## Getting started

```sh
pnpm install
pnpm dev
pnpm test
```

## Scripts

- `pnpm dev` runs the TypeScript entry point directly.
- `pnpm build` compiles the project to `dist/`.
- `pnpm start` runs the compiled JavaScript.
- `pnpm check` type-checks the source and tests without emitting files.
- `pnpm test` runs the test suite once with Node's built-in test runner.
- `pnpm test:watch` reruns relevant tests as files change.
