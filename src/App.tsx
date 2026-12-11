import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { useState } from "react";
import { BrowserRouter } from "react-router-dom";
import AnimatedRoutes from "./components/AnimatedRoutes";
import AppBackground from "./components/AppBackground";
import Display from "./components/Display";
import HistoryPanel from "./components/HistoryPanel";
import MemoryBar from "./components/MemoryBar";
import ModeBar from "./components/ModeBar";
import { useCalculator } from "./hooks/useCalculator";
import { useHistory } from "./hooks/useHistory";
import { useKeyboard } from "./hooks/useKeyboard";
import { useMemory } from "./hooks/useMemory";
import { useSound } from "./hooks/useSound";
import { useTheme } from "./hooks/useTheme";
import { numberToExpression } from "./utils/format";

export default function App() {
  const history = useHistory();
  const { topLine, display, currentValue, press, reuse, angleMode, toggleAngleMode } =
    useCalculator(history.add);
  const [showHistory, setShowHistory] = useState(false);
  const sound = useSound();
  const { theme, toggle: toggleTheme } = useTheme();
  const { memory, change, clear } = useMemory();

  const handlePress = (key: string) => {
    sound.play();
    press(key);
  };

  const addToMemory = (sign: 1 | -1) => {
    sound.play();
    if (currentValue !== null) change(sign * currentValue);
  };

  useKeyboard((key) => {
    if (!showHistory) handlePress(key);
    else if (key === "clear") setShowHistory(false);
  });

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <AppBackground>
          <motion.section
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 120, damping: 16 }}
            className="glass relative w-full max-w-sm md:max-w-md overflow-hidden rounded-3xl p-5"
          >
            <ModeBar
              angleMode={angleMode}
              onToggleAngle={toggleAngleMode}
              onOpenHistory={() => setShowHistory(true)}
              soundOn={sound.enabled}
              onToggleSound={sound.toggle}
              theme={theme}
              onToggleTheme={toggleTheme}
            />
            <Display expression={topLine} value={display} copyValue={currentValue} />
            <MemoryBar
              hasMemory={memory !== null}
              onClear={clear}
              onRecall={() => {
                if (memory !== null) reuse(numberToExpression(memory));
              }}
              onAdd={() => addToMemory(1)}
              onSubtract={() => addToMemory(-1)}
            />
            <AnimatedRoutes onPress={handlePress} />

            <AnimatePresence>
              {showHistory && (
                <motion.div
                  initial={{ x: "100%" }}
                  animate={{ x: 0 }}
                  exit={{ x: "100%" }}
                  transition={{ type: "tween", duration: 0.25 }}
                  className="absolute inset-0 z-10"
                >
                  <HistoryPanel
                    items={history.items}
                    onReuse={(result) => {
                      reuse(result);
                      setShowHistory(false);
                    }}
                    onDelete={history.remove}
                    onClear={history.clear}
                    onClose={() => setShowHistory(false)}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.section>
        </AppBackground>
      </BrowserRouter>
    </MotionConfig>
  );
}