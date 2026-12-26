import { useState, useCallback } from "react";

export const BACKGROUNDS = Array.from(
  { length: 30 },
  (_, i) => `/backgrounds/bg-${String(i + 1).padStart(2, "0")}.jpg`
);

const STORAGE_KEY = "focus-background";

function getInitialBackground() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved && BACKGROUNDS.includes(saved)) return saved;
  const random = BACKGROUNDS[Math.floor(Math.random() * BACKGROUNDS.length)];
  localStorage.setItem(STORAGE_KEY, random);
  return random;
}

export function useBackground() {
  const [background, setBackgroundState] = useState(getInitialBackground);

  const setBackground = useCallback((next) => {
    localStorage.setItem(STORAGE_KEY, next);
    setBackgroundState(next);
  }, []);

  const randomBackground = useCallback(() => {
    const candidates = BACKGROUNDS.filter((bg) => bg !== background);
    const next = candidates[Math.floor(Math.random() * candidates.length)];
    setBackground(next);
  }, [background, setBackground]);

  return { background, setBackground, randomBackground };
}
