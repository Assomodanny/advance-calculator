import { useState } from "react";
import type { AngleMode } from "../types/calculator";
import { closeBrackets, evaluate } from "../utils/evaluate";
import { formatExpression, numberToExpression } from "../utils/format";
import { initialState, insertResult, pressKey } from "../utils/input";

function getValue(expression: string, mode: AngleMode): number | null {
  if (!expression) return null;
  try {
    return evaluate(closeBrackets(expression), mode);
  } catch {
    return null;
  }
}

export function useCalculator(
  onCalculated: (expression: string, result: string) => void,
) {
  const [state, setState] = useState(initialState);
  const [angleMode, setAngleMode] = useState<AngleMode>("deg");

  const press = (key: string) => {
    const next = pressKey(state, key, angleMode);
    setState(next);
    if (key === "=" && next.done && !state.done) {
      onCalculated(next.summary, next.expression);
    }
  };

  const reuse = (result: string) => setState(insertResult(state, result));

  const toggleAngleMode = () =>
    setAngleMode((mode) => (mode === "deg" ? "rad" : "deg"));

  const currentValue = getValue(state.expression, angleMode);
  const isPlainNumber = /^-?\d+(\.\d*)?(E[+-]?\d+)?$/.test(state.expression);
  const preview =
    currentValue === null || isPlainNumber
      ? ""
      : `= ${formatExpression(numberToExpression(currentValue))}`;

  return {
    topLine: state.error || (state.done ? state.summary : preview),
    display: formatExpression(state.expression) || "0",
    currentValue,
    press,
    reuse,
    angleMode,
    toggleAngleMode,
  };
}