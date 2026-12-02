"use client"

import { useSyncExternalStore } from "react"
import { useTheme } from "next-themes"
import { Moon, Sun } from "lucide-react"

import { Button } from "@/components/ui/button"

// Tidak ada subscription eksternal; hanya untuk mendeteksi render di klien.
const emptySubscribe = () => () => {}
const getSnapshot = () => true
const getServerSnapshot = () => false

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const mounted = useSyncExternalStore(
    emptySubscribe,
    getSnapshot,
    getServerSnapshot
  )

  if (!mounted) {
    return (
      <Button
        variant="outline"
        size="icon"
        aria-label="Ganti tema"
        className="size-9"
        disabled
      >
        <Sun className="size-4" />
      </Button>
    )
  }

  const isDark = theme === "dark"

  return (
    <Button
      variant="outline"
      size="icon"
      aria-label={isDark ? "Aktifkan light mode" : "Aktifkan dark mode"}
      className="size-9"
      onClick={() => setTheme(isDark ? "light" : "dark")}
    >
      {isDark ? <Sun className="size-4" /> : <Moon className="size-4" />}
      <span className="sr-only">Ganti tema</span>
    </Button>
  )
}
