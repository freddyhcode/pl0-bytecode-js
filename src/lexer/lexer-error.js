/**
 * Error del analisis lexico.
 */
export class LexerError extends Error {
  /**
   * Guarda el mensaje, la línea y la columna del error.
   */
  constructor(message, line, column) {
    super(`Línea ${line}, columna ${column}: ${message}`);
    this.name = "LexerError";
    this.line = line;
    this.column = column;
  }
}