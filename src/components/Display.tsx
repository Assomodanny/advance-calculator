import { motion } from "framer-motion";
import { Check, Copy } from "lucide-react";
import { useState } from "react";

interface DisplayProps {
  expression: string;
  value: string;
  copyValue: number | null;
}

export default function Display({ expression, value, copyValue }: DisplayProps) {
  const [copied, setCopied] = useState(false);
  const size = value.length > 14 ? "text-2xl" : value.length > 9 ? "text-3xl" : "text-5xl";

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(String(copyValue));
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="mb-3 rounded-2xl border border-line bg-black/20 p-4 text-right">
      <div className="flex items-start justify-between gap-2">
        <button
          type="button"
          disabled={copyValue === null}
          onMouseDown={(e) => e.preventDefault()}
          onClick={copy}
          aria-label={copied ? "Copied" : "Copy result"}
          className="cursor-pointer text-muted disabled:opacity-30"
        >
          {copied ? <Check size={18} /> : <Copy size={18} />}
        </button>
        <p className="min-h-6 min-w-0 flex-1 break-all text-sm text-muted">{expression}</p>
      </div>
      <output
        aria-live="polite"
        className={`block min-h-12 break-all font-display text-accent ${size}`}
      >
        <motion.span
          key={value}
          initial={{ opacity: 0.4, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.15 }}
          className="block"
        >
          {value}
        </motion.span>
      </output>
    </div>
  );
}