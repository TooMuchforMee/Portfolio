/**
 * components/layout/ThemeProvider.tsx
 *
 * Wraps next-themes' ThemeProvider so the rest of the app can use
 * useTheme() and support system / light / dark switching.
 *
 * ─── HOW TO USE ─────────────────────────────────────────────────────────────
 * 1. This file is already imported in app/layout.tsx.
 * 2. In any client component, read/set the theme:
 *
 *    "use client";
 *    import { useTheme } from "next-themes";
 *
 *    const { theme, setTheme } = useTheme();
 *    // setTheme("light") | setTheme("dark") | setTheme("system")
 *
 * 3. To add a UI toggle button, install the shadcn toggle:
 *      npx shadcn@latest add dropdown-menu
 *    Then create a <ThemeToggle /> component that calls setTheme().
 * ────────────────────────────────────────────────────────────────────────────
 */

"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import type { ComponentProps } from "react";

type ThemeProviderProps = ComponentProps<typeof NextThemesProvider>;

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>;
}
