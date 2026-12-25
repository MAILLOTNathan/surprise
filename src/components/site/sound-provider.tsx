"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

type SoundContextValue = {
  enabled: boolean;
  toggle: () => void;
  playChime: () => void;
};

const SoundContext = createContext<SoundContextValue | null>(null);

const CHIME_NOTES = [523.25, 659.25, 783.99, 1046.5, 1318.51];

export function SoundProvider({ children }: { children: React.ReactNode }) {
  const [enabled, setEnabled] = useState(true);
  const contextRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    return () => {
      void contextRef.current?.close();
      contextRef.current = null;
    };
  }, []);

  const getContext = useCallback(() => {
    if (typeof window === "undefined") return null;

    if (!contextRef.current) {
      const AudioCtor =
        window.AudioContext ??
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtor) return null;
      contextRef.current = new AudioCtor();
    }

    if (contextRef.current.state === "suspended") {
      void contextRef.current.resume();
    }

    return contextRef.current;
  }, []);

  const playChime = useCallback(() => {
    if (!enabled) return;
    const context = getContext();
    if (!context) return;

    const now = context.currentTime + 0.04;

    const playBell = (frequency: number, start: number, duration: number) => {
      const fundamental = context.createOscillator();
      const partial = context.createOscillator();
      const fundamentalGain = context.createGain();
      const partialGain = context.createGain();

      fundamental.type = "sine";
      fundamental.frequency.value = frequency;
      partial.type = "triangle";
      partial.frequency.value = frequency * 2;

      fundamentalGain.gain.setValueAtTime(0.0001, start);
      fundamentalGain.gain.exponentialRampToValueAtTime(0.11, start + 0.02);
      fundamentalGain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

      partialGain.gain.setValueAtTime(0.0001, start);
      partialGain.gain.exponentialRampToValueAtTime(0.022, start + 0.015);
      partialGain.gain.exponentialRampToValueAtTime(0.0001, start + duration * 0.55);

      fundamental.connect(fundamentalGain).connect(context.destination);
      partial.connect(partialGain).connect(context.destination);

      fundamental.start(start);
      partial.start(start);
      fundamental.stop(start + duration + 0.05);
      partial.stop(start + duration + 0.05);
    };

    CHIME_NOTES.forEach((frequency, index) => {
      playBell(frequency, now + index * 0.11, 1.3 - index * 0.12);
    });
  }, [enabled, getContext]);

  const toggle = useCallback(() => setEnabled((value) => !value), []);

  const value = useMemo(
    () => ({ enabled, toggle, playChime }),
    [enabled, toggle, playChime],
  );

  return (
    <SoundContext.Provider value={value}>{children}</SoundContext.Provider>
  );
}

export function useSound() {
  const context = useContext(SoundContext);
  if (!context) {
    throw new Error("useSound must be used inside a SoundProvider");
  }
  return context;
}
