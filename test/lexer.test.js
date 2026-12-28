import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { Lexer } from "../src/lexer/lexer.js";
import { TokenType } from "../src/lexer/token-type.js";
import { LexerError } from "../src/lexer/lexer-error.js";

const types = (source) =>
  new Lexer(source).tokenize().map((token) => token.type);

describe("Lexer", () => {
  it("devuelve solo EOF para un texto vacío", () => {
    const tokens = new Lexer("").tokenize();
    assert.equal(tokens.length, 1);
    assert.equal(tokens[0].type, TokenType.EOF);
    assert.equal(tokens[0].line, 1);
    assert.equal(tokens[0].column, 1);
  });

  it("ignora espacios y saltos de línea", () => {
    assert.deepEqual(types("  \n\t  "), [TokenType.EOF]);
  });

  it("lee un número entero con su literal", () => {
    const [token] = new Lexer("42").tokenize();
    assert.equal(token.type, TokenType.NUMBER);
    assert.equal(token.lexeme, "42");
    assert.equal(token.literal, 42);
    assert.equal(token.line, 1);
    assert.equal(token.column, 1);
  });

  it("clasifica keywords e identificadores", () => {
    assert.deepEqual(types("var x1 begin"), [
      TokenType.VAR,
      TokenType.IDENT,
      TokenType.BEGIN,
      TokenType.EOF,
    ]);
  });

  it("reconoce todos los símbolos", () => {
    assert.deepEqual(types("+ - * / = # < <= > >= := ( ) , ; . ? !"), [
      TokenType.PLUS,
      TokenType.MINUS,
      TokenType.STAR,
      TokenType.SLASH,
      TokenType.EQUAL,
      TokenType.NOT_EQUAL,
      TokenType.LESS,
      TokenType.LESS_EQUAL,
      TokenType.GREATER,
      TokenType.GREATER_EQUAL,
      TokenType.ASSIGN,
      TokenType.LPAREN,
      TokenType.RPAREN,
      TokenType.COMMA,
      TokenType.SEMICOLON,
      TokenType.DOT,
      TokenType.QUESTION,
      TokenType.BANG,
      TokenType.EOF,
    ]);
  });

  it("registra línea y columna en varias líneas", () => {
    const tokens = new Lexer("var x;\n  begin").tokenize();
    const begin = tokens[3];
    assert.equal(begin.type, TokenType.BEGIN);
    assert.equal(begin.line, 2);
    assert.equal(begin.column, 3);
  });

  it("lanza LexerError en un carácter desconocido", () => {
    assert.throws(
      () => new Lexer("x := 1;\n@").tokenize(),
      (error) => {
        assert.ok(error instanceof LexerError);
        assert.equal(error.line, 2);
        assert.equal(error.column, 1);
        assert.match(error.message, /carácter inesperado '@'/);
        return true;
      },
    );
  });

  it("lanza LexerError con un ':' suelto", () => {
    assert.throws(() => new Lexer("x : 1").tokenize(), LexerError);
  });
});