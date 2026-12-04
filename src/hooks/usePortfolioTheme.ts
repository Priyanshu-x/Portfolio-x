import { useCallback, useEffect, useState } from "react";

export type PortfolioTheme = "light" | "dark";

const THEME_STORAGE_KEY = "portfolioTheme";
const THEME_META_COLOR: Record<PortfolioTheme, string> = {
  light: "#FFF9EB",
  dark: "#171510",
};

function getInitialTheme(): PortfolioTheme {
  if (typeof window === "undefined") {
    return "light";
  }

  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === "light" || stored === "dark") {
      return stored;
    }
  } catch {
    // Ignore storage access errors in restricted browser contexts.
  }

  if (document.documentElement.classList.contains("dark")) {
    return "dark";
  }

  if (
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
  ) {
    return "dark";
  }

  return "light";
}

function applyThemeToDocument(theme: PortfolioTheme) {
  const root = document.documentElement;
  root.classList.toggle("dark", theme === "dark");
  root.style.colorScheme = theme;

  const metaThemeColor = document.querySelector('meta[name="theme-color"]');
  if (metaThemeColor) {
    metaThemeColor.setAttribute("content", THEME_META_COLOR[theme]);
  }
}

/**
 * Manages Light/Dark theme state, system fallback, localStorage persistence,
 * and document class / meta theme-color synchronization.
 */
export function usePortfolioTheme() {
  const [theme, setThemeState] = useState<PortfolioTheme>(getInitialTheme);

  useEffect(() => {
    applyThemeToDocument(theme);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage access errors in restricted browser contexts.
    }
  }, [theme]);

  const setTheme = useCallback((next: PortfolioTheme) => {
    setThemeState(next);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => (prev === "dark" ? "light" : "dark"));
  }, []);

  return { theme, setTheme, toggleTheme };
}
