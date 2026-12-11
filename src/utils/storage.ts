import type { HistoryItem } from "../types/calculator";

const HISTORY_KEY = "calculator-history";

export function loadHistory(): HistoryItem[] {
  try {
    const data: unknown = JSON.parse(localStorage.getItem(HISTORY_KEY) ?? "[]");
    return Array.isArray(data) ? (data as HistoryItem[]) : [];
  } catch {
    return [];
  }
}

export function saveHistory(items: HistoryItem[]): void {
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(items));
  } catch {
    // storage is full or blocked: history still works until refresh
  }
}