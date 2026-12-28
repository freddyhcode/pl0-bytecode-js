import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { TokenType } from "../src/lexer/token-type.js";

describe("TokenType", () => {
  it("está congelado y tiene 32 tipos", () => {
    assert.equal(Object.isFrozen(TokenType), true);
    assert.equal(Object.keys(TokenType).length, 32);
  });

  it("define EQUAL como 'EQUAL'", () => {
    assert.equal(TokenType.EQUAL, "EQUAL");
  });
});