import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import test from "node:test";
import { fileURLToPath } from "node:url";

import { createGreeting } from "../src/greeting.js";

const projectRoot = fileURLToPath(new URL("../", import.meta.url));

test("uses TypeScript as the default subject", () => {
  assert.equal(createGreeting(), "Hello, TypeScript!");
});

test("greets a custom subject", () => {
  assert.equal(createGreeting("Node.js"), "Hello, Node.js!");
});

test("trims surrounding whitespace", () => {
  assert.equal(createGreeting("  pnpm  "), "Hello, pnpm!");
});

test("uses the default for an empty subject", () => {
  assert.equal(createGreeting(""), "Hello, TypeScript!");
});

test("uses the default for a whitespace-only subject", () => {
  assert.equal(createGreeting(" \t\n"), "Hello, TypeScript!");
});

test("preserves subject capitalization", () => {
  assert.equal(createGreeting("tYpEsCrIpT"), "Hello, tYpEsCrIpT!");
});

test("supports multi-word subjects", () => {
  assert.equal(createGreeting("strict type checking"), "Hello, strict type checking!");
});

test("supports non-Latin subjects", () => {
  assert.equal(createGreeting("世界"), "Hello, 世界!");
});

test("supports emoji subjects", () => {
  assert.equal(createGreeting("🚀"), "Hello, 🚀!");
});

test("preserves punctuation in the subject", () => {
  assert.equal(createGreeting("TypeScript 7.0"), "Hello, TypeScript 7.0!");
});

test("the CLI prints the default greeting", () => {
  const result = spawnSync(
    process.execPath,
    ["--import", "tsx", "src/index.ts"],
    {
      cwd: projectRoot,
      encoding: "utf8",
    },
  );

  assert.equal(result.status, 0, result.stderr);
  assert.equal(result.stdout.trim(), "Hello, TypeScript!");
});
