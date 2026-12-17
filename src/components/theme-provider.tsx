"use client";

import { createContext, useContext } from "react";

type ThemeContextValue = { toggleTheme: () => void };
const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  function toggleTheme() {
    const root = document.documentElement;
    const theme = root.classList.contains("light") ? "dark" : "light";
    root.classList.toggle("light", theme === "light");
    root.style.colorScheme = theme;
    try {
      localStorage.setItem("theme", theme);
    } catch {
      // The current page still changes theme even if storage is unavailable.
    }
  }

  return <ThemeContext.Provider value={{ toggleTheme }}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used within ThemeProvider");
  return context;
}
