import { useRef, useState } from "react";

const SOUND_KEY = "calculator-sound";

function loadSetting(): boolean {
  try {
    return localStorage.getItem(SOUND_KEY) === "on";
  } catch {
    return false;
  }
}

export function useSound() {
  const [enabled, setEnabled] = useState(loadSetting);
  const audio = useRef<AudioContext | null>(null);

  const beep = () => {
    audio.current ??= new AudioContext();
    const context = audio.current;
    void context.resume();

    const tone = context.createOscillator();
    const volume = context.createGain();
    tone.frequency.value = 600;
    volume.gain.setValueAtTime(0.08, context.currentTime);
    volume.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.06);
    tone.connect(volume).connect(context.destination);
    tone.start();
    tone.stop(context.currentTime + 0.06);
  };

  const play = () => {
    if (enabled) beep();
  };

  const toggle = () => {
    const next = !enabled;
    setEnabled(next);
    if (next) beep();
    try {
      localStorage.setItem(SOUND_KEY, next ? "on" : "off");
    } catch {
      // the setting just won't be remembered
    }
  };

  return { enabled, play, toggle };
}