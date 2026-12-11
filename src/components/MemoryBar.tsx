interface MemoryBarProps {
  hasMemory: boolean;
  onClear: () => void;
  onRecall: () => void;
  onAdd: () => void;
  onSubtract: () => void;
}

export default function MemoryBar({
  hasMemory,
  onClear,
  onRecall,
  onAdd,
  onSubtract,
}: MemoryBarProps) {
  const keys = [
    { label: "MC", action: onClear, disabled: !hasMemory },
    { label: "MR", action: onRecall, disabled: !hasMemory },
    { label: "M+", action: onAdd, disabled: false },
    { label: "M−", action: onSubtract, disabled: false },
  ];

  return (
    <div className="mb-3 grid grid-cols-4 gap-3">
      {keys.map((key) => (
        <button
          key={key.label}
          type="button"
          disabled={key.disabled}
          onMouseDown={(e) => e.preventDefault()}
          onClick={key.action}
          className="cursor-pointer rounded-xl border border-line py-1.5 font-display text-sm text-muted disabled:cursor-default disabled:opacity-40"
        >
          {key.label}
        </button>
      ))}
    </div>
  );
}