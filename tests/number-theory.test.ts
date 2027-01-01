import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { oddNumber } from "../src/lib/bugs/numberTheory/oddNumbers.ts";
import { evenNumber } from "../src/lib/bugs/numberTheory/evenNumbers.ts";
import { primeNumber } from "../src/lib/bugs/numberTheory/primeNumbers.ts";

describe("oddNumber", () => {
  it("returns true for positive odd numbers", () => {
    assert.strictEqual(oddNumber(1), true);
    assert.strictEqual(oddNumber(3), true);
    assert.strictEqual(oddNumber(99), true);
  });

  it("returns false for positive even numbers", () => {
    assert.strictEqual(oddNumber(2), false);
    assert.strictEqual(oddNumber(4), false);
    assert.strictEqual(oddNumber(100), false);
  });

  it("returns true for negative odd numbers", () => {
    assert.strictEqual(oddNumber(-1), true);
    assert.strictEqual(oddNumber(-3), true);
  });

  it("returns false for negative even numbers", () => {
    assert.strictEqual(oddNumber(-2), false);
    assert.strictEqual(oddNumber(-4), false);
  });

  it("returns false for zero", () => {
    assert.strictEqual(oddNumber(0), false);
  });
});

describe("evenNumber", () => {
  it("returns true for positive even numbers", () => {
    assert.strictEqual(evenNumber(2), true);
    assert.strictEqual(evenNumber(4), true);
    assert.strictEqual(evenNumber(100), true);
  });

  it("returns false for positive odd numbers", () => {
    assert.strictEqual(evenNumber(1), false);
    assert.strictEqual(evenNumber(3), false);
    assert.strictEqual(evenNumber(99), false);
  });

  it("returns true for negative even numbers", () => {
    assert.strictEqual(evenNumber(-2), true);
    assert.strictEqual(evenNumber(-4), true);
  });

  it("returns false for negative odd numbers", () => {
    assert.strictEqual(evenNumber(-1), false);
    assert.strictEqual(evenNumber(-3), false);
  });

  it("returns true for zero", () => {
    assert.strictEqual(evenNumber(0), true);
  });
});

describe("primeNumber", () => {
  it("returns false for 0 and 1", () => {
    assert.strictEqual(primeNumber(0), false);
    assert.strictEqual(primeNumber(1), false);
  });

  it("returns false for negative numbers", () => {
    assert.strictEqual(primeNumber(-1), false);
    assert.strictEqual(primeNumber(-7), false);
  });

  it("returns true for small primes", () => {
    assert.strictEqual(primeNumber(2), true);
    assert.strictEqual(primeNumber(3), true);
    assert.strictEqual(primeNumber(5), true);
    assert.strictEqual(primeNumber(7), true);
  });

  it("returns false for composite numbers", () => {
    assert.strictEqual(primeNumber(4), false);
    assert.strictEqual(primeNumber(6), false);
    assert.strictEqual(primeNumber(9), false);
    assert.strictEqual(primeNumber(15), false);
  });

  it("returns true for larger primes", () => {
    assert.strictEqual(primeNumber(11), true);
    assert.strictEqual(primeNumber(13), true);
    assert.strictEqual(primeNumber(97), true);
  });
});
