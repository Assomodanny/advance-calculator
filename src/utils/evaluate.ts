import type { AngleMode } from "../types/calculator";

interface Term {
  value: number;
  isPercent: boolean;
}

export function closeBrackets(expression: string): string {
  const open = expression.split("(").length - expression.split(")").length;
  return expression + ")".repeat(Math.max(open, 0));
}

function factorial(n: number): number {
  if (!Number.isInteger(n) || n < 0 || n > 170) {
    throw new Error("Factorial needs a whole number from 0 to 170");
  }
  let result = 1;
  for (let i = 2; i <= n; i++) result *= i;
  return result;
}

function applyFunction(name: string, x: number, mode: AngleMode): number {
  const angle = mode === "deg" ? (x * Math.PI) / 180 : x;
  const clean = (n: number) => (Math.abs(n) < 1e-12 ? 0 : n);

  if (name === "sin") return clean(Math.sin(angle));
  if (name === "cos") return clean(Math.cos(angle));
  if (name === "tan") {
    if (clean(Math.cos(angle)) === 0) throw new Error("Tan is undefined here");
    return clean(Math.tan(angle));
  }
  if (name === "sqrt") {
    if (x < 0) throw new Error("Can't take the root of a negative number");
    return Math.sqrt(x);
  }
  if (x <= 0) throw new Error("Log needs a positive number");
  return name === "log" ? Math.log10(x) : Math.log(x);
}

export function evaluate(expression: string, mode: AngleMode): number {
  const tokens: string[] =
    expression.match(
      /\d+(\.\d*)?(E[+-]?\d+)?|sqrt|sin|cos|tan|log|ln|[πe+\-*/%()^!]/g,
    ) ?? [];
  if (tokens.join("") !== expression) throw new Error("Invalid expression");
  let position = 0;

  const peek = () => tokens[position];
  const next = () => tokens[position++];

  function parseExpression(): number {
    let total = parseTerm().value;
    while (peek() === "+" || peek() === "-") {
      const operator = next();
      const term = parseTerm();
      const amount = term.isPercent ? total * term.value : term.value;
      total = operator === "+" ? total + amount : total - amount;
    }
    return total;
  }

  function parseTerm(): Term {
    let { value, isPercent } = parseUnary();
    // 2π or 3(4) means multiply
    const implied = () => /^(\d|\(|π|e|sqrt|sin|cos|tan|log|ln)/.test(peek() ?? "");

    while (peek() === "*" || peek() === "/" || implied()) {
      const operator = implied() ? "*" : next();
      const right = parseUnary().value;
      if (operator === "/" && right === 0) throw new Error("Can't divide by zero");
      value = operator === "*" ? value * right : value / right;
      isPercent = false;
    }
    return { value, isPercent };
  }

  function parseUnary(): Term {
    if (peek() === "-") {
      next();
      const term = parseUnary();
      return { ...term, value: -term.value };
    }
    const base = parsePostfix();
    if (peek() !== "^") return base;
    next();
    return { value: base.value ** parseUnary().value, isPercent: false };
  }

  function parsePostfix(): Term {
    let value = parsePrimary();
    let isPercent = false;
    while (peek() === "%" || peek() === "!") {
      if (next() === "%") {
        value /= 100;
        isPercent = true;
      } else {
        value = factorial(value);
      }
    }
    return { value, isPercent };
  }

  function parseGroup(): number {
    const value = parseExpression();
    if (next() !== ")") throw new Error("Missing bracket");
    return value;
  }

  function parsePrimary(): number {
    const token = next();
    if (token === "(") return parseGroup();
    if (token === "π") return Math.PI;
    if (token === "e") return Math.E;
    if (/^(sqrt|sin|cos|tan|log|ln)$/.test(token ?? "")) {
      if (next() !== "(") throw new Error("Invalid expression");
      return applyFunction(token, parseGroup(), mode);
    }
    const value = Number(token);
    if (Number.isNaN(value)) throw new Error("Invalid expression");
    return value;
  }

  const result = parseExpression();
  if (position < tokens.length) throw new Error("Invalid expression");
  if (Number.isNaN(result)) throw new Error("Not a real number");
  if (!Number.isFinite(result)) throw new Error("Number is too large");
  return Number(result.toPrecision(12));
}