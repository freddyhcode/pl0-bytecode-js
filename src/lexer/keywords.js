import { TokenType } from "./token-type.js";
/**
 * Palabras reservadas de PL/0
 */

export const KEYWORDS = new Map([
  ["const", TokenType.CONST],
  ["var", TokenType.VAR],
  ["procedure", TokenType.PROCEDURE],
  ["begin", TokenType.BEGIN],
  ["end", TokenType.END],
  ["if", TokenType.IF],
  ["then", TokenType.THEN],
  ["while", TokenType.WHILE],
  ["do", TokenType.DO],
  ["call", TokenType.CALL],
  ["odd", TokenType.ODD],
]);

/**
 * Devuelve el tipo de token que corresponde a una palabra.
 */
export function classifyWord(word) {
  if (KEYWORDS.get(word)) {
    return KEYWORDS.get(word);
  }
  return TokenType.IDENT;
}
