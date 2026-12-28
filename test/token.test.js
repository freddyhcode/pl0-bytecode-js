import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { Token } from "../src/lexer/token.js";
import { TokenType } from "../src/lexer/token-type.js";

describe("Token", () => {
  it("guarda sus propiedades", () => {
    const token = new Token(TokenType.NUMBER, "42", 42, 1, 1);
    assert.equal(token.type, TokenType.NUMBER);
    assert.equal(token.lexeme, "42");
    assert.equal(token.literal, 42);
    assert.equal(token.line, 1);
    assert.equal(token.column, 1);
  });
  
  it("formatea un NUMBER en toString()", () => {
    const token = new Token(TokenType.NUMBER, "42", 42, 1, 1);
    assert.equal(token.toString(), 'Token(NUMBER, "42", 1:1)');
  });
  
  it("formatea un EOF en toString()", () => {
    const token = new Token(TokenType.EOF, "", null, 2, 1);
    assert.equal(token.toString(), 'Token(EOF, "", 2:1)');
  });
});

