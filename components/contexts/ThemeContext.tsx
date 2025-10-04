'use client'

import { createContext, useContext, useEffect, useState } from 'react'

type Theme = 'light' | 'dark'

type ThemeContextType = {
  theme: Theme
  toggleTheme: () => void
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>('dark')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    
    // Force dark theme by default
    const savedTheme = localStorage.getItem('theme') as Theme | null
    if (savedTheme && savedTheme === 'dark') {
      setTheme(savedTheme)
      applyTheme(savedTheme)
    } else {
      // Always default to dark theme
      const defaultTheme = 'dark'
      setTheme(defaultTheme)
      applyTheme(defaultTheme)
      localStorage.setItem('theme', defaultTheme)
    }
  }, [])

  const applyTheme = (newTheme: Theme) => {
    document.documentElement.classList.remove('light', 'dark')
    document.documentElement.classList.add(newTheme)
    
    // Update body class for immediate visual feedback
    if (newTheme === 'light') {
      document.body.className = document.body.className
        .replace('bg-dark-bg', 'bg-white')
        .replace('text-white', 'text-gray-900')
    } else {
      document.body.className = document.body.className
        .replace('bg-white', 'bg-dark-bg')
        .replace('text-gray-900', 'text-white')
    }
  }

  useEffect(() => {
    if (mounted && theme) {
      applyTheme(theme)
      localStorage.setItem('theme', theme)
    }
  }, [theme, mounted])

  const toggleTheme = () => {
    setTheme(prev => {
      const newTheme = prev === 'light' ? 'dark' : 'light'
      return newTheme
    })
  }

  // Always render children, theme effects happen after mount
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}