import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { LexerError } from "../src/lexer/lexer-error.js";

describe("LexerError", () => {
  it("es una instancia de Error y de LexerError", () => {
    const error = new LexerError("carácter inesperado '@'", 1, 5);
    assert.ok(error instanceof Error);
    assert.ok(error instanceof LexerError);
  });

  it("guarda nombre, línea y columna", () => {
    const error = new LexerError("carácter inesperado '@'", 1, 5);
    assert.equal(error.name, "LexerError");
    assert.equal(error.line, 1);
    assert.equal(error.column, 5);
  });

  it("incluye la posición en el mensaje", () => {
    const error = new LexerError("carácter inesperado '@'", 1, 5);
    assert.equal(error.message, "Línea 1, columna 5: carácter inesperado '@'");
  });
});