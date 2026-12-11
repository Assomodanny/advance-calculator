import { useEffect } from "react";

const keyMap: Record<string, string> = {
  Enter: "=",
  "=": "=",
  Backspace: "delete",
  Escape: "clear",
  p: "π",
  e: "e",
};

const directKeys = "0123456789+-*/.%^()!";

export function useKeyboard(onPress: (key: string) => void) {
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      // leave browser shortcuts such as Ctrl+R alone
      if (event.ctrlKey || event.metaKey || event.altKey) return;

      // let Enter activate a button or link reached with Tab
      const target = event.target as HTMLElement;
      if (event.key === "Enter" && target.closest("button, a")) return;

      const key =
        keyMap[event.key] ??
        (event.key.length === 1 && directKeys.includes(event.key) ? event.key : null);
      if (!key) return;

      event.preventDefault();
      onPress(key);
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onPress]);
}