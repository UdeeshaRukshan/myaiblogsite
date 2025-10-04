'use client'

import { useState, useEffect } from 'react'
import { Moon } from 'lucide-react'

export default function ThemeToggle() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  // Prevent rendering until mounted to avoid hydration mismatch
  if (!mounted) {
    return (
      <div className="p-2 rounded-lg bg-dark-card w-9 h-9" />
    )
  }

  // Always show dark mode icon since site is always dark
  return (
    <div
      className="p-2 rounded-lg bg-dark-card"
      title="Dark mode (always on)"
    >
      <Moon className="h-5 w-5 text-gray-300" />
    </div>
  )
}