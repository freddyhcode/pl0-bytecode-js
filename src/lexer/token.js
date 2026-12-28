/**
 * Un token del código fuente.
 */
export class Token {
  /**
   * Guarda el tipo, el lexema, el valor, la línea y la columna.
   */
  constructor(type, lexeme, literal, line, column) {
    this.type = type;
    this.lexeme = lexeme;
    this.literal = literal;
    this.line = line;
    this.column = column;
  }

  /**
   * Devuelve una representación legible del token.
   */
  toString() {
    return `Token(${this.type}, "${this.lexeme}", ${this.line}:${this.column})`;
  }
}