/**
 * Tipos de token de PL/0.
 * Congelado para que no se modifiquen en tiempo de ejecución.
 */
export const TokenType = Object.freeze({
  // Keywords
  CONST: "CONST",
  VAR: "VAR",
  PROCEDURE: "PROCEDURE",
  BEGIN: "BEGIN",
  END: "END",
  IF: "IF",
  THEN: "THEN",
  WHILE: "WHILE",
  DO: "DO",
  CALL: "CALL",
  ODD: "ODD",

  // Simbolos
  PLUS: "PLUS",
  MINUS: "MINUS",
  STAR: "STAR",
  SLASH: "SLASH",
  EQUAL: "EQUAL",
  NOT_EQUAL: "NOT_EQUAL",
  LESS: "LESS",
  LESS_EQUAL: "LESS_EQUAL",
  GREATER: "GREATER",
  GREATER_EQUAL: "GREATER_EQUAL",
  ASSIGN: "ASSIGN",
  LPAREN: "LPAREN",
  RPAREN: "RPAREN",
  COMMA: "COMMA",
  SEMICOLON: "SEMICOLON",
  DOT: "DOT",
  QUESTION: "QUESTION",
  BANG: "BANG",

  // Literales y fin de archivo
  IDENT: "IDENT",
  NUMBER: "NUMBER",
  EOF: "EOF",
});