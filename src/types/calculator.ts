export type AngleMode = "deg" | "rad";

export type Theme = "dark" | "light";

export type ButtonVariant = "number" | "operator" | "function" | "equals";

export interface CalcButton {
  label: string;
  value: string;
  variant: ButtonVariant;
  ariaLabel?: string;
}

export interface HistoryItem {
  id: string;
  expression: string;
  result: string;
  createdAt: number;
}