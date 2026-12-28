import { Token } from "./token.js";
import { TokenType } from "./token-type.js";
import { classifyWord } from "./keywords.js";
import { LexerError } from "./lexer-error.js";

/**
 * Analizador léxico de PL/0.
 */
export class Lexer {
  /**
   * Prepara el lexer y normaliza los saltos de línea.
   */
  constructor(source = "") {
    this.source = normalize(source);
    this.position = 0;
    this.line = 1;
    this.column = 1;
    this.start = 0;
    this.startLine = 1;
    this.startColumn = 1;
  }

  /**
   * Devuelve el siguiente token.
   */
  nextToken() {
    this._skipWhitespace();

    this.start = this.position;
    this.startLine = this.line;
    this.startColumn = this.column;

    if (this._isAtEnd()) {
      return this._newToken(TokenType.EOF);
    }

    const character = this._advance();

    switch (character) {
      case "(":
        return this._newToken(TokenType.LPAREN);
      case ")":
        return this._newToken(TokenType.RPAREN);
      case "+":
        return this._newToken(TokenType.PLUS);
      case "-":
        return this._newToken(TokenType.MINUS);
      case "*":
        return this._newToken(TokenType.STAR);
      case "/":
        return this._newToken(TokenType.SLASH);
      case "=":
        return this._newToken(TokenType.EQUAL);
      case "#":
        return this._newToken(TokenType.NOT_EQUAL);
      case "<":
        return this._newToken(
          this._match("=") ? TokenType.LESS_EQUAL : TokenType.LESS,
        );
      case ">":
        return this._newToken(
          this._match("=") ? TokenType.GREATER_EQUAL : TokenType.GREATER,
        );
      case ":":
        if (this._match("=")) {
          return this._newToken(TokenType.ASSIGN);
        }
        throw new LexerError(
          "carácter inesperado ':'",
          this.startLine,
          this.startColumn,
        );
      case ",":
        return this._newToken(TokenType.COMMA);
      case ";":
        return this._newToken(TokenType.SEMICOLON);
      case ".":
        return this._newToken(TokenType.DOT);
      case "?":
        return this._newToken(TokenType.QUESTION);
      case "!":
        return this._newToken(TokenType.BANG);
      default:
        if (isDigit(character)) {
          return this._readNumber();
        }
        if (isAlpha(character)) {
          return this._readIdentifier();
        }
        throw new LexerError(
          `carácter inesperado '${character}'`,
          this.startLine,
          this.startColumn,
        );
    }
  }

  /**
   * Recolecta todos los tokens, incluido el EOF.
   */
  tokenize() {
    const tokens = [];
    let token = this.nextToken();

    while (token.type !== TokenType.EOF) {
      tokens.push(token);
      token = this.nextToken();
    }

    tokens.push(token);
    return tokens;
  }

  /**
   * Salta espacios, tabs y saltos de línea.
   */
  _skipWhitespace() {
    while (!this._isAtEnd() && this._isWhitespace(this._currentChar())) {
      this._advance();
    }
  }

  /**
   * Indica si un carácter es un espacio en blanco.
   */
  _isWhitespace(character) {
    return character === " " || character === "\t" || character === "\n";
  }

  /**
   * Lee un identificador o una palabra clave.
   */
  _readIdentifier() {
    while (isAlphaNumeric(this._currentChar())) {
      this._advance();
    }

    const lexeme = this.source.slice(this.start, this.position);
    return this._newToken(classifyWord(lexeme));
  }

  /**
   * Lee un número entero.
   */
  _readNumber() {
    while (isDigit(this._currentChar())) {
      this._advance();
    }

    const lexeme = this.source.slice(this.start, this.position);
    return this._newToken(TokenType.NUMBER, Number(lexeme));
  }

  /**
   * Crea un token con la posición actual.
   */
  _newToken(type, literal = null) {
    const lexeme = this.source.slice(this.start, this.position);
    return new Token(type, lexeme, literal, this.startLine, this.startColumn);
  }

  /**
   * Avanza un carácter y actualiza línea y columna.
   */
  _advance() {
    const character = this.source[this.position];
    this.position += 1;

    if (character === "\n") {
      this.line += 1;
      this.column = 1;
    } else {
      this.column += 1;
    }

    return character;
  }

  /**
   * Consume un carácter si es el esperado.
   */
  _match(expected) {
    if (this._isAtEnd() || this._currentChar() !== expected) {
      return false;
    }

    this._advance();
    return true;
  }

  /**
   * Devuelve el carácter actual, o una cadena vacía al final.
   */
  _currentChar() {
    return this._isAtEnd() ? "" : this.source[this.position];
  }

  /**
   * Indica si el lexer llegó al final del código fuente.
   */
  _isAtEnd() {
    return this.position >= this.source.length;
  }
}

/**
 * Quita el BOM y normaliza los saltos de línea.
 */
function normalize(source) {
  let normalized = source;

  if (normalized.startsWith("\uFEFF")) {
    normalized = normalized.slice(1);
  }

  return normalized.replaceAll("\r\n", "\n").replaceAll("\r", "\n");
}

/**
 * Indica si un carácter es una letra.
 */
function isAlpha(character) {
  if (character >= "a" && character <= "z") {
    return true;
  }

  if (character >= "A" && character <= "Z") {
    return true;
  }

  return false;
}

/**
 * Indica si un carácter es un dígito.
 */
function isDigit(character) {
  return character >= "0" && character <= "9";
}

/**
 * Indica si un carácter puede formar parte de un identificador.
 */
function isAlphaNumeric(character) {
  if (isAlpha(character)) {
    return true;
  }

  if (isDigit(character)) {
    return true;
  }

  return false;
}