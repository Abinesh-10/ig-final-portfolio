'use client'

import { createContext, useContext, useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { ThemeProvider } from 'next-themes'
import { AnimatePresence, motion } from 'framer-motion'
import Lenis from 'lenis'

// ── Lenis context ─────────────────────────────────────────────
// Exposes the shared smooth-scroll instance so links/menus can
// drive same-page anchor scrolling through it.
const LenisContext = createContext<Lenis | null>(null)
export const useLenis = () => useContext(LenisContext)

// ── Konami code sequence ──────────────────────────────────────
const KONAMI = [
  'ArrowUp', 'ArrowUp',
  'ArrowDown', 'ArrowDown',
  'ArrowLeft', 'ArrowRight',
  'ArrowLeft', 'ArrowRight',
  'b', 'a',
]

// ── Easter Egg Overlay ────────────────────────────────────────
function EasterEggOverlay({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      key="easter-egg"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 99997,
        background: 'rgba(0,0,0,0.85)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.8, opacity: 0, y: 20 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        onClick={(e) => e.stopPropagation()}
        style={{
          background: '#0C1016',
          border: '1px solid #27b7a5',
          borderRadius: '1rem',
          padding: '2.5rem 3rem',
          maxWidth: 420,
          textAlign: 'center',
          color: '#F0F6F8',
        }}
      >
        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎮</div>
        <h2
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '1.5rem',
            fontWeight: 700,
            color: '#27b7a5',
            marginBottom: '0.5rem',
          }}
        >
          You found it!
        </h2>
        <p style={{ fontSize: '0.9rem', color: '#8899A6', marginBottom: '0.5rem' }}>
          Easter egg unlocked.
        </p>
        <p
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '1rem',
            fontWeight: 600,
            color: '#F0F6F8',
          }}
        >
          Abinesh M · Software Engineer · 2026
        </p>
        <button
          onClick={onClose}
          style={{
            marginTop: '1.5rem',
            padding: '0.5rem 1.5rem',
            background: '#27b7a5',
            color: '#0C1016',
            border: 'none',
            borderRadius: '999px',
            fontWeight: 700,
            cursor: 'pointer',
            fontSize: '0.875rem',
          }}
        >
          Close
        </button>
      </motion.div>
    </motion.div>
  )
}

// ── Main Providers ────────────────────────────────────────────
export function Providers({ children }: { children: React.ReactNode }) {
  const [easterEgg, setEasterEgg] = useState(false)
  const [lenis, setLenis] = useState<Lenis | null>(null)
  const konamiIndex = useRef(0)
  const pathname = usePathname()

  // Lenis smooth scroll
  useEffect(() => {
    const instance = new Lenis({
      duration: 1.35,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    })
    setLenis(instance)

    function raf(time: number) {
      instance.raf(time)
      requestAnimationFrame(raf)
    }
    const rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      instance.destroy()
      setLenis(null)
    }
  }, [])

  // On route change, jump to the hash target (if any) or back to the top —
  // mirrors how each sohub route opens at the top.
  useEffect(() => {
    if (!lenis) return
    const hash = window.location.hash
    if (hash) {
      const el = document.querySelector(hash)
      if (el) {
        lenis.scrollTo(el as HTMLElement, { offset: -80 })
        return
      }
    }
    lenis.scrollTo(0, { immediate: true })
  }, [pathname, lenis])

  // Konami code listener
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      const key = e.key
      if (key === KONAMI[konamiIndex.current]) {
        konamiIndex.current += 1
        if (konamiIndex.current === KONAMI.length) {
          setEasterEgg(true)
          konamiIndex.current = 0
        }
      } else {
        konamiIndex.current = key === KONAMI[0] ? 1 : 0
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [])

  return (
    <ThemeProvider attribute="class" defaultTheme="light" disableTransitionOnChange>
      <LenisContext.Provider value={lenis}>
        {children}
        <AnimatePresence>
          {easterEgg && <EasterEggOverlay onClose={() => setEasterEgg(false)} />}
        </AnimatePresence>
      </LenisContext.Provider>
    </ThemeProvider>
  )
}
