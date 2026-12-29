'use client'

import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'
import { Sun, Moon } from 'lucide-react'

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  if (!mounted) return null

  const isDark = theme === 'dark'

  return (
    <button
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      aria-label="Toggle theme"
      data-cursor
      data-cursor-label="Theme"
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.4rem',
        padding: '0.35rem 0.75rem',
        borderRadius: '999px',
        border: '1px solid var(--p-faint)',
        background: 'var(--p-faint)',
        color: 'var(--p-text)',
        cursor: 'pointer',
        fontSize: '0.8rem',
        fontWeight: 500,
        transition: 'all 0.2s ease',
      }}
    >
      <span
        style={{
          display: 'flex',
          alignItems: 'center',
          transition: 'transform 0.3s ease',
          transform: isDark ? 'rotate(20deg)' : 'rotate(0deg)',
        }}
      >
        {isDark ? <Moon size={14} /> : <Sun size={14} />}
      </span>
      {isDark ? 'Dark' : 'Light'}
    </button>
  )
}
