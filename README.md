# PL/0 → bytecode VM en JavaScript

Proyecto para aprender a construir un compilador PL/0 que genere bytecode y lo
ejecute en una VM de pila, implementado en JavaScript.

## Cómo iniciar

Requiere Node.js 20 o superior. Sin dependencias externas.

```bash
npm start        # ejecuta src/cli.js
npm test         # corre los tests con node --test
npm run debug    # ejecuta debug/debug.js
```

## Gramática de PL/0 (EBNF)

```ebnf
program    = block "." ;
block      = [ "const" ident "=" number { "," ident "=" number } ";" ]
             [ "var" ident { "," ident } ";" ]
             { "procedure" ident ";" block ";" }
             statement ;
statement  = [ ident ":=" expression
             | "call" ident
             | "?" ident
             | "!" expression
             | "begin" statement { ";" statement } "end"
             | "if" condition "then" statement
             | "while" condition "do" statement
             ] ;
condition  = "odd" expression
           | expression ( "=" | "#" | "<" | "<=" | ">" | ">=" ) expression ;
expression = [ "+" | "-" ] term { ( "+" | "-" ) term } ;
term       = factor { ( "*" | "/" ) factor } ;
factor     = ident | number | "(" expression ")" ;
ident      = letter { letter | digit } ;
number     = digit { digit } ;
```

> Gramática tomada de la especificación de PL/0 en Wikipedia (sección *Grammar*),
> basada en la primera edición de *Compilerbau* de Niklaus Wirth (1976).

## Cómo programar en PL/0

Palabras clave en minúscula y el programa termina en `.`. Los ejemplos de abajo
están adaptados a esas minúsculas.

### Sentencias

| Sentencia | Ejemplo |
|---|---|
| Asignación | `x := 10;` |
| Leer entero | `? x;` |
| Escribir entero | `! x + 1;` |
| Bloque | `begin ... end` |
| Condicional | `if x > 0 then ! x;` |
| Bucle | `while x > 0 do x := x - 1;` |
| Llamar procedimiento | `call duplicar;` |
| Terminador del programa | `.` (va al final de todo) |

### Ejemplo: cuadrados del 1 al 10

Fuente: Wikipedia, *PL/0* (sección *Examples*).

```pascal
var x, squ;

procedure square;
begin
  squ := x * x
end;

begin
  x := 1;
  while x <= 10 do
  begin
    call square;
    ! squ;
    x := x + 1
  end
end.
```

### Ejemplo clásico: multiplicar, dividir, gcd y factorial

Fuente: Wikipedia, *PL/0* (sección *Examples*), tomado de la 2.ª edición de
*Compilerbau* de Niklaus Wirth (1986).

```pascal
var x, y, z, q, r, n, f;

procedure multiply;
var a, b;
begin
  a := x;
  b := y;
  z := 0;
  while b > 0 do
  begin
    if odd b then z := z + a;
    a := 2 * a;
    b := b / 2
  end
end;

procedure divide;
var w;
begin
  r := x;
  q := 0;
  w := y;
  while w <= r do w := 2 * w;
  while w > y do
  begin
    q := 2 * q;
    w := w / 2;
    if w <= r then
    begin
      r := r - w;
      q := q + 1
    end
  end
end;

procedure gcd;
var f, g;
begin
  f := x;
  g := y;
  while f # g do
  begin
    if f < g then g := g - f;
    if g < f then f := f - g
  end;
  z := f
end;

procedure fact;
begin
  if n > 1 then
  begin
    f := n * f;
    n := n - 1;
    call fact
  end
end;

begin
  ? x; ? y; call multiply; ! z;
  ? x; ? y; call divide; ! q; ! r;
  ? x; ? y; call gcd; ! z;
  ? n; f := 1; call fact; ! f
end.
```

## Bibliografía y fuentes

- Niklaus Wirth, *Algorithms + Data Structures = Programs* (1976) — origen de
  PL/0 y de su compilador-intérprete.
- Wikipedia — PL/0: https://en.wikipedia.org/wiki/PL/0
- Rosetta Code — PL/0: https://rosettacode.org/wiki/Category:PL/0
- Matt Choy — PL0 Grammars (gramática concreta en EBNF):
  https://mattpchoy.com/uni/COMP4403/pl0-grammars/
- Repositorio classic-tools/PL-0 (fuentes originales de Wirth):
  https://github.com/classic-tools/PL-0
