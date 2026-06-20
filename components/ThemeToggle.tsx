"use client";

import { useEffect, useState } from "react";
import Icon from "@/components/Icon";

/**
 * Toggles the `dark` class on <html>. Persists the choice in localStorage.
 * The blocking inline script in app/layout.tsx applies the saved theme
 * before paint so there's no flash of the wrong theme on load.
 */
export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggleTheme = () => {
    const root = document.documentElement;
    const nextIsDark = !root.classList.contains("dark");
    root.classList.toggle("dark", nextIsDark);
    localStorage.setItem("theme", nextIsDark ? "dark" : "light");
    setIsDark(nextIsDark);
  };

  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle theme"
      className="p-xs rounded-full hover:bg-surface-container-high transition-colors text-on-surface-variant"
    >
      <Icon name={isDark ? "dark_mode" : "light_mode"} />
    </button>
  );
}
