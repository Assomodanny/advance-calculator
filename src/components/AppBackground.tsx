import { motion } from "framer-motion";
import type { ReactNode } from "react";

const drift = (duration: number) => ({
  duration,
  repeat: Infinity,
  repeatType: "mirror" as const,
  ease: "easeInOut" as const,
});

export default function AppBackground({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, 80], y: [0, 60] }}
        transition={drift(12)}
        className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-(--glow-a) opacity-50 blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, -70], y: [0, -50] }}
        transition={drift(15)}
        className="absolute -right-32 -bottom-32 h-96 w-96 rounded-full bg-(--glow-b) opacity-40 blur-3xl"
      />
      <main className="relative grid min-h-screen place-items-center p-4">
        {children}
      </main>
    </div>
  );
}