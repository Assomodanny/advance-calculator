import { useState } from "react";

export function useMemory() {
  const [memory, setMemory] = useState<number | null>(null);

  const change = (amount: number) =>
    setMemory((current) => Number(((current ?? 0) + amount).toPrecision(12)));

  const clear = () => setMemory(null);

  return { memory, change, clear };
}