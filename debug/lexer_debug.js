import { Lexer } from "../src/lexer/lexer.js";

const source = `var x;
begin
  x := 10;
  ! x
end.`;

/**
 * Imprime los tokens.
 */
export function debugLexer() {
  for (const token of new Lexer(source).tokenize()) {
    console.log(token.toString());
  }
}
