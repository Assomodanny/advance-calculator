import { History, Moon, Sun, Volume2, VolumeX } from "lucide-react";
import { NavLink } from "react-router-dom";
import type { AngleMode, Theme } from "../types/calculator";

interface ModeBarProps {
  angleMode: AngleMode;
  onToggleAngle: () => void;
  onOpenHistory: () => void;
  soundOn: boolean;
  onToggleSound: () => void;
  theme: Theme;
  onToggleTheme: () => void;
}

const linkStyle = ({ isActive }: { isActive: boolean }) =>
  `rounded-full px-3 py-1 ${isActive ? "bg-glass text-accent" : "text-muted"}`;

const iconStyle = "cursor-pointer rounded-full border border-line p-1.5 text-muted";

export default function ModeBar({
  angleMode,
  onToggleAngle,
  onOpenHistory,
  soundOn,
  onToggleSound,
  theme,
  onToggleTheme,
}: ModeBarProps) {
  return (
    <nav className="mb-4 flex flex-wrap items-center gap-1.5 text-sm">
      <NavLink to="/" className={linkStyle} onMouseDown={(e) => e.preventDefault()}>
        Standard
      </NavLink>
      <NavLink to="/scientific" className={linkStyle} onMouseDown={(e) => e.preventDefault()}>
        Scientific
      </NavLink>

      <div className="ml-auto flex items-center gap-1.5">
        <button
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={onToggleAngle}
          aria-label={`Angle mode ${angleMode}. Switch`}
          className="cursor-pointer rounded-full border border-line px-3 py-1 font-display text-accent"
        >
          {angleMode.toUpperCase()}
        </button>
        <button
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={onToggleTheme}
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          className={iconStyle}
        >
          {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <button
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={onToggleSound}
          aria-label="Calculation sound"
          aria-pressed={soundOn}
          className={iconStyle}
        >
          {soundOn ? <Volume2 size={18} /> : <VolumeX size={18} />}
        </button>
        <button
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={onOpenHistory}
          aria-label="Open history"
          className={iconStyle}
        >
          <History size={18} />
        </button>
      </div>
    </nav>
  );
}