import type { AngleMode } from "../types/calculator";
import { closeBrackets, evaluate } from "./evaluate";
import { formatExpression, numberToExpression } from "./format";

export interface CalculatorState {
  expression: string;
  summary: string;
  error: string;
  done: boolean;
}

export const initialState: CalculatorState = {
  expression: "",
  summary: "",
  error: "",
  done: false,
};

const currentNumber = /\d+(\.\d*)?(E[+-]?\d+)?$/;
const operand = /(\d+(\.\d*)?(E[+-]?\d+)?%?|[πe])$/;
const canFollow = /[\d.πe)%!]$/;
const operators = ["+", "-", "*", "/"];

function edit(expression: string): CalculatorState {
  return { ...initialState, expression };
}

function isUnaryMinus(before: string): boolean {
  return (
    before.endsWith("-") &&
    (before.length === 1 || "+-*/(^".includes(before[before.length - 2]))
  );
}

function addDigit(expression: string, digit: string): string {
  if (expression.endsWith("%")) return `${expression}*${digit}`;
  const current = expression.match(currentNumber)?.[0];
  return current === "0" ? expression.slice(0, -1) + digit : expression + digit;
}

function addDecimal(expression: string): string {
  if (/E[+-]$/.test(expression)) return expression;
  if (expression.endsWith("%")) return `${expression}*0.`;
  const current = expression.match(currentNumber)?.[0];
  if (!current) return `${expression}0.`;
  return /[.E]/.test(current) ? expression : `${expression}.`;
}

function addOperator(expression: string, operator: string): string {
  if (expression === "") return operator === "-" ? "-" : `0${operator}`;
  if (expression === "-") return operator === "-" ? expression : "";
  if (/E[+-]$/.test(expression)) {
    return /[+-]/.test(operator) ? expression.slice(0, -1) + operator : expression;
  }
  if (operator === "-" && /[*/^(]$/.test(expression)) return `${expression}-`;
  const trimmed = expression.replace(/[+\-*/^]+$/, "");
  if (trimmed.endsWith("(")) return operator === "-" ? `${trimmed}-` : trimmed;
  return trimmed + operator;
}

function addPostfix(expression: string, suffix: string): string {
  if (!canFollow.test(expression)) return expression;
  const number = expression.match(operand)?.[0];
  if (number) {
    const before = expression.slice(0, -number.length);
    // keeps (-5)² positive
    if (isUnaryMinus(before)) return `${before.slice(0, -1)}(-${number})${suffix}`;
  }
  return expression + suffix;
}

function toggleSign(expression: string): string {
  if (expression === "") return "-";
  if (expression === "-") return "";
  const number = expression.match(operand)?.[0];
  if (!number) return expression;
  const before = expression.slice(0, -number.length);
  return isUnaryMinus(before) ? before.slice(0, -1) + number : `${before}-${number}`;
}

function calculate(state: CalculatorState, mode: AngleMode): CalculatorState {
  if (state.done || state.expression === "") return state;
  try {
    const full = closeBrackets(state.expression);
    return {
      expression: numberToExpression(evaluate(full, mode)),
      summary: `${formatExpression(full)} =`,
      error: "",
      done: true,
    };
  } catch (error) {
    return { ...state, error: (error as Error).message };
  }
}

export function pressKey(
  state: CalculatorState,
  key: string,
  mode: AngleMode,
): CalculatorState {
  const { expression, done } = state;
  const fresh = done ? "" : expression;

  if (/^\d$/.test(key)) return edit(addDigit(fresh, key));
  if (key === ".") return edit(addDecimal(fresh));
  if (operators.includes(key) || key === "^") {
    if (key === "^" && !canFollow.test(expression)) return state;
    return edit(
      key === "^" ? addPostfix(expression, "^") : addOperator(expression, key),
    );
  }
  if (key === "^2" || key === "^3" || key === "!") {
    return edit(addPostfix(expression, key));
  }
  if (key === "(" || key === "π" || key === "e") return edit(fresh + key);
  if (key.endsWith("(")) {
    // after a result, wrap it: sin(result)
    return edit(done ? `${key}${expression})` : expression + key);
  }
  if (key === ")") {
    const isOpen = closeBrackets(expression) !== expression;
    return isOpen && canFollow.test(expression) ? edit(`${expression})`) : state;
  }
  if (key === "EE") {
    const current = expression.match(currentNumber)?.[0];
    return current && !current.includes("E") ? edit(`${expression}E+`) : state;
  }
  if (key === "%") {
    return canFollow.test(expression) ? edit(`${expression}%`) : state;
  }
  if (key === "delete") {
    if (done) return initialState;
    return edit(expression.replace(/(sqrt\(|sin\(|cos\(|tan\(|log\(|ln\(|E[+-]|.)$/, ""));
  }
  if (key === "negate") return edit(toggleSign(expression));
  if (key === "clear") return initialState;
  if (key === "=") return calculate(state, mode);
  return state;
}

export function insertResult(
  state: CalculatorState,
  result: string,
): CalculatorState {
  const { expression, done } = state;
  const canAppend =
    !done && /[+\-*/^(]$/.test(expression) && !/E[+-]$/.test(expression);

  if (!canAppend) return edit(result);
  return edit(expression + (result.startsWith("-") ? `(${result})` : result));
}