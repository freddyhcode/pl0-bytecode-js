import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { classifyWord, KEYWORDS } from "../src/lexer/keywords.js";
import { TokenType } from "../src/lexer/token-type.js";

describe("KEYWORDS", () => {
  it("tiene las 11 keywords", () => {
    assert.equal(KEYWORDS.size, 11);
  });
});

describe('classifyWord', () => {
  it("devuelve el tipo de cada keyword", () => {
    const ESPERADO = {
      const: TokenType.CONST,
      var: TokenType.VAR,
      procedure: TokenType.PROCEDURE,
      begin: TokenType.BEGIN,
      end: TokenType.END,
      if: TokenType.IF,
      then: TokenType.THEN,
      while: TokenType.WHILE,
      do: TokenType.DO,
      call: TokenType.CALL,
      odd: TokenType.ODD,
    };
    for (const [word, type] of Object.entries(ESPERADO)) {
      assert.equal(classifyWord(word), type);
    }
  });

  it("devuelve IDENT para una palabra no reservada", () => {
    assert.equal(classifyWord("test"), TokenType.IDENT);
  });

  it("distingue mayúsculas de minúsculas (case-sensitive)", () => {
    assert.equal(classifyWord("Var"), TokenType.IDENT);
    assert.equal(classifyWord("WHILE"), TokenType.IDENT);
  });
});