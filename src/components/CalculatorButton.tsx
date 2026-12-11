import { motion } from "framer-motion";
import type { ButtonVariant, CalcButton } from "../types/calculator";

const styles: Record<ButtonVariant, string> = {
  number: "bg-glass text-text",
  function: "bg-glass text-muted",
  operator: "bg-glass text-accent",
  equals: "bg-equals text-bg font-semibold",
};

interface CalculatorButtonProps {
  button: CalcButton;
  onPress: (value: string) => void;
  compact?: boolean;
}

export default function CalculatorButton({
  button,
  onPress,
  compact,
}: CalculatorButtonProps) {
  // shorter keys on short screens
  const size = compact
    ? "h-11 text-base [@media(max-height:800px)]:h-9"
    : "h-16 text-2xl [@media(max-height:800px)]:h-12";

  return (
    <motion.button
      type="button"
      aria-label={button.ariaLabel}
      onMouseDown={(event) => event.preventDefault()}
      onClick={() => onPress(button.value)}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.9 }}
      transition={{ type: "spring", stiffness: 500, damping: 25 }}
      className={`cursor-pointer rounded-2xl border border-line font-display transition-[filter] hover:brightness-125 ${size} ${styles[button.variant]}`}
    >
      {button.label}
    </motion.button>
  );
}