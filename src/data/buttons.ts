import type { CalcButton } from "../types/calculator";

export const standardButtons: CalcButton[] = [
  { label: "AC", value: "clear", variant: "function", ariaLabel: "Clear all" },
  { label: "⌫", value: "delete", variant: "function", ariaLabel: "Delete last digit" },
  { label: "%", value: "%", variant: "function", ariaLabel: "Percent" },
  { label: "÷", value: "/", variant: "operator", ariaLabel: "Divide" },
  { label: "7", value: "7", variant: "number" },
  { label: "8", value: "8", variant: "number" },
  { label: "9", value: "9", variant: "number" },
  { label: "×", value: "*", variant: "operator", ariaLabel: "Multiply" },
  { label: "4", value: "4", variant: "number" },
  { label: "5", value: "5", variant: "number" },
  { label: "6", value: "6", variant: "number" },
  { label: "−", value: "-", variant: "operator", ariaLabel: "Subtract" },
  { label: "1", value: "1", variant: "number" },
  { label: "2", value: "2", variant: "number" },
  { label: "3", value: "3", variant: "number" },
  { label: "+", value: "+", variant: "operator", ariaLabel: "Add" },
  { label: "±", value: "negate", variant: "number", ariaLabel: "Positive or negative" },
  { label: "0", value: "0", variant: "number" },
  { label: ".", value: ".", variant: "number", ariaLabel: "Decimal point" },
  { label: "=", value: "=", variant: "equals", ariaLabel: "Equals" },
];

const toKey = ([label, value, ariaLabel]: string[]): CalcButton => ({
  label,
  value,
  ariaLabel,
  variant: "function",
});

export const scientificButtons: CalcButton[] = [
  ["(", "(", "Open bracket"],
  [")", ")", "Close bracket"],
  ["π", "π", "Pi"],
  ["e", "e", "Euler's number"],
  ["EE", "EE", "Scientific notation"],
  ["sin", "sin(", "Sine"],
  ["cos", "cos(", "Cosine"],
  ["tan", "tan(", "Tangent"],
  ["log", "log(", "Logarithm"],
  ["ln", "ln(", "Natural logarithm"],
  ["x²", "^2", "Square"],
  ["x³", "^3", "Cube"],
  ["xʸ", "^", "Power"],
  ["√", "sqrt(", "Square root"],
  ["n!", "!", "Factorial"],
].map(toKey);