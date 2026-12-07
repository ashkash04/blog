"use client";

import { useTheme } from 'next-themes';
import { Sun, Moon } from 'lucide-react';

export default function ModeToggle() {
    const { resolvedTheme, setTheme } = useTheme();

    return (
        <button
            type="button"
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
            aria-label="Toggle theme"
            className="p-2 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
            >
            <Sun aria-hidden="true" className="hidden dark:block h-4 w-4" />
            <Moon aria-hidden="true" className="block dark:hidden h-4 w-4" />
        </button>
    )
}
