"use client";

import { DarkModeOutlined, LightModeOutlined } from "@mui/icons-material";
import { useTranslations } from "next-intl";

type Theme = "light" | "dark";

// Icon swap: both icons share one grid cell and cross-fade with scale + blur.
const ICON_SWAP =
  "col-start-1 row-start-1 transition-[opacity,transform,filter] duration-(--duration-fast) ease-(--ease-in-out) motion-reduce:transition-none";
// Visibility follows the `dark` class the theme-bootstrap script sets on <html>
// before paint, so server and client render identical markup (no hydration mismatch).
const LIGHT_ICON = "opacity-0 scale-50 blur-[2px] dark:opacity-100 dark:scale-100 dark:blur-none";
const DARK_ICON = "opacity-100 scale-100 blur-none dark:opacity-0 dark:scale-50 dark:blur-[2px]";

interface ThemeToggleProps {
  readonly variant?: "icon" | "switch";
}

function toggleTheme() {
  const theme: Theme = document.documentElement.classList.contains("dark") ? "light" : "dark";
  document.documentElement.classList.toggle("dark", theme === "dark");
  globalThis.window.localStorage.setItem("theme", theme);
}

export default function ThemeToggle({ variant = "icon" }: ThemeToggleProps) {
  const t = useTranslations("ThemeToggle");

  if (variant === "switch") {
    return (
      <div className="flex items-center gap-3 bg-gray-100 dark:bg-slate-800/50 px-4 py-2 rounded-xl border border-transparent dark:border-slate-700/50">
        <LightModeOutlined className="text-slate-600 dark:text-slate-300" />
        <button
          aria-label={t("ariaLabel")}
          className="relative flex h-6 w-11 cursor-pointer items-center rounded-full bg-gray-300 dark:bg-slate-700 p-1 transition-colors"
          onClick={toggleTheme}
          type="button"
        >
          <span
            className="h-4.5 w-4.5 rounded-full bg-white shadow-sm translate-x-0 dark:translate-x-5 transition-transform duration-(--duration-medium) ease-(--ease-bounce) motion-reduce:transition-none"
          />
        </button>
        <DarkModeOutlined className="text-slate-600 dark:text-slate-300" />
      </div>
    );
  }

  return (
    <button
      aria-label={t("ariaLabel")}
      className="flex items-center justify-center p-2 rounded-xl hover:bg-slate-200 dark:hover:bg-slate-800/60 text-slate-600 dark:text-slate-300 transition-colors"
      onClick={toggleTheme}
      type="button"
    >
      <span className="grid size-6 place-items-center">
        <LightModeOutlined
          aria-hidden="true"
          className={`${ICON_SWAP} ${LIGHT_ICON}`}
        />
        <DarkModeOutlined
          aria-hidden="true"
          className={`${ICON_SWAP} ${DARK_ICON}`}
        />
      </span>
    </button>
  );
}
