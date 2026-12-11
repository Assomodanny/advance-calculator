import { Trash2, X } from "lucide-react";
import type { HistoryItem } from "../types/calculator";
import { formatExpression } from "../utils/format";

interface HistoryPanelProps {
  items: HistoryItem[];
  onReuse: (result: string) => void;
  onDelete: (id: string) => void;
  onClear: () => void;
  onClose: () => void;
}

export default function HistoryPanel({
  items,
  onReuse,
  onDelete,
  onClear,
  onClose,
}: HistoryPanelProps) {
  return (
    <aside
      aria-label="Calculation history"
      className="absolute inset-0 z-10 flex flex-col rounded-3xl border border-line bg-bg p-5"
    >
      <header className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold">History</h2>
        <button
          type="button"
          autoFocus
          onClick={onClose}
          aria-label="Close history"
          className="cursor-pointer rounded-full p-2 text-muted"
        >
          <X size={20} />
        </button>
      </header>

      {items.length === 0 ? (
        <p className="text-muted">No calculations yet. Press = to save one.</p>
      ) : (
        <ul className="flex-1 space-y-2 overflow-y-auto">
          {items.map((item) => (
            <li key={item.id} className="glass flex items-center gap-2 rounded-2xl p-3">
              <button
                type="button"
                onClick={() => onReuse(item.result)}
                className="min-w-0 flex-1 cursor-pointer break-all text-right"
              >
                <span className="block text-sm text-muted">{item.expression}</span>
                <span className="font-display text-2xl text-accent">
                  {formatExpression(item.result)}
                </span>
              </button>
              <button
                type="button"
                onClick={() => onDelete(item.id)}
                aria-label={`Delete ${item.expression}`}
                className="cursor-pointer p-2 text-muted"
              >
                <Trash2 size={18} />
              </button>
            </li>
          ))}
        </ul>
      )}

      {items.length > 0 && (
        <button
          type="button"
          onClick={onClear}
          className="mt-4 cursor-pointer rounded-2xl border border-line py-3 text-equals"
        >
          Clear all history
        </button>
      )}
    </aside>
  );
}