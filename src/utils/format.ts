const symbols: Record<string, string> = { "*": "×", "/": "÷", "-": "−" };

export function numberToExpression(value: number): string {
  return String(value).replace("e", "E");
}

export function formatExpression(expression: string): string {
  return expression
    .replace(/\d+(\.\d*)?(E[+-]?\d+)?/g, (number) => {
      const [whole] = number.match(/^\d+/)!;
      const grouped = whole.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
      return grouped + number.slice(whole.length);
    })
    .replace(/sqrt/g, "√")
    .replace(/[*/-]/g, (operator) => symbols[operator]);
}