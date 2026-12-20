"use client";

import { Moon, Sun } from "lucide-react";

export function ThemeToggle({ label }: { label: string }) {
  function toggle() {
    const root = document.documentElement;
    const next = !root.classList.contains("dark");
    root.classList.toggle("dark", next);
    try {
      localStorage.setItem("uvie-theme", next ? "dark" : "light");
    } catch {
      // storage unavailable - theme just won't persist
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      className="nav-action"
    >
      <Moon className="size-4 dark:hidden" />
      <Sun className="hidden size-4 dark:block" />
    </button>
  );
}
