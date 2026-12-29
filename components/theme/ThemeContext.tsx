'use client'

import React, { createContext, useState, useContext, useEffect, useRef, useCallback } from 'react'
import { THEME_STORAGE_KEY } from './themeScript'

export enum Theme {
  LIGHT = 'light',
  DARK = 'dark',
  SYSTEM = 'system',
}

interface ThemeContextProps {
  theme: Theme
  setTheme: (theme: Theme) => void
  mounted: boolean
}

const ThemeContext = createContext<ThemeContextProps | undefined>(undefined)

const isTheme = (value: string | null): value is Theme =>
  Object.values(Theme).includes(value as Theme)

// keep in sync with themeScript, which applies the same thing before hydration
const applyTheme = (resolved: Theme.LIGHT | Theme.DARK) => {
  const root = document.documentElement
  root.classList.toggle('dark', resolved === Theme.DARK)
  root.style.colorScheme = resolved
}

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<Theme>(Theme.SYSTEM)
  const[, setResolvedTheme] = useState<Theme.LIGHT | Theme.DARK>(Theme.LIGHT)
  const [mounted, setMounted] = useState<boolean>(false)
  const isInitialMount = useRef(true)

  const updateTheme = useCallback((newTheme: Theme) => {
    setTheme(newTheme)
    const resolved =
      newTheme === Theme.SYSTEM
        ? window.matchMedia('(prefers-color-scheme: dark)').matches
          ? Theme.DARK
          : Theme.LIGHT
        : newTheme
    setResolvedTheme(resolved)
    applyTheme(resolved)
    localStorage.setItem(THEME_STORAGE_KEY, newTheme)
  }, [])

  useEffect(() => {
    if (isInitialMount.current) {
      const savedTheme = localStorage.getItem(THEME_STORAGE_KEY)
      updateTheme(isTheme(savedTheme) ? savedTheme : Theme.SYSTEM)
      setMounted(true)
      isInitialMount.current = false
    }
  }, [updateTheme])

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    const handleChange = () => {
      if (theme === Theme.SYSTEM) {
        updateTheme(Theme.SYSTEM)
      }
    }
    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [theme, updateTheme])

  return (
    <ThemeContext.Provider value={{ theme, setTheme: updateTheme, mounted }}>
      {children}
    </ThemeContext.Provider>
  )
}


export const useTheme = (): ThemeContextProps => {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}