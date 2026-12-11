import type { CalcButton } from "../types/calculator";
import CalculatorButton from "./CalculatorButton";

interface KeypadProps {
  buttons: CalcButton[];
  onPress: (value: string) => void;
  compact?: boolean;
}

export default function Keypad({ buttons, onPress, compact }: KeypadProps) {
  return (
    <div className={`grid gap-3 ${compact ? "mb-3 grid-cols-5" : "grid-cols-4"}`}>
      {buttons.map((button) => (
        <CalculatorButton
          key={button.value}
          button={button}
          onPress={onPress}
          compact={compact}
        />
      ))}
    </div>
  );
}