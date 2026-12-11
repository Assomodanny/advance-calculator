import { useEffect, useState } from "react";
import type { HistoryItem } from "../types/calculator";
import { loadHistory, saveHistory } from "../utils/storage";

export function useHistory() {
  const [items, setItems] = useState<HistoryItem[]>(loadHistory);

  useEffect(() => saveHistory(items), [items]);

  const add = (expression: string, result: string) => {
    const createdAt = Date.now();
    const item = { id: `${createdAt}-${Math.random()}`, expression, result, createdAt };
    setItems((current) => [item, ...current].slice(0, 50));
  };

  const remove = (id: string) =>
    setItems((current) => current.filter((item) => item.id !== id));

  const clear = () => setItems([]);

  return { items, add, remove, clear };
}