'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { motion, useReducedMotion } from 'framer-motion'

// ── Context ───────────────────────────────────────────────────
interface TransitionContextValue {
  navigate: (href: string) => void
}

const TransitionContext = createContext<TransitionContextValue>({
  navigate: () => {},
})

export const usePageTransition = () => useContext(TransitionContext)

// ── Phases ────────────────────────────────────────────────────
// idle      → panels parked below the viewport
// in        → panels sweep up to cover the screen
// covered   → hold while the new route mounts
// out       → panels sweep up & off, revealing the new route
type Phase = 'idle' | 'in' | 'covered' | 'out'

const EASE = [0.76, 0, 0.24, 1] as const
const PANELS = [0, 1, 2]

const panelVariants = {
  idle: { y: '101%', transition: { duration: 0 } },
  in: (i: number) => ({
    y: '0%',
    transition: { duration: 0.5, ease: EASE, delay: i * 0.08 },
  }),
  covered: { y: '0%', transition: { duration: 0 } },
  out: (i: number) => ({
    y: '-101%',
    transition: { duration: 0.5, ease: EASE, delay: i * 0.08 },
  }),
}

const stripHash = (href: string) => href.split('#')[0] || '/'

export function PageTransition({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const reduceMotion = useReducedMotion()

  const [phase, setPhase] = useState<Phase>('idle')
  const pendingHrefRef = useRef<string | null>(null)
  const targetPathRef = useRef<string | null>(null)

  const navigate = useCallback(
    (href: string) => {
      // Reduced motion: skip the cover entirely.
      if (reduceMotion) {
        router.push(href)
        return
      }
      pendingHrefRef.current = href
      targetPathRef.current = stripHash(href)
      setPhase('in')
    },
    [reduceMotion, router]
  )

  // Once the new route has actually committed, reveal it.
  useEffect(() => {
    if (
      phase === 'covered' &&
      targetPathRef.current &&
      pathname === targetPathRef.current
    ) {
      setPhase('out')
    }
  }, [phase, pathname])

  // Fires after the last (deepest-delayed) panel finishes each phase.
  const handlePanelComplete = (definition: string) => {
    if (definition === 'in') {
      if (pendingHrefRef.current) {
        router.push(pendingHrefRef.current)
        pendingHrefRef.current = null
      }
      setPhase('covered')
    } else if (definition === 'out') {
      setPhase('idle')
      targetPathRef.current = null
    }
  }

  return (
    <TransitionContext.Provider value={{ navigate }}>
      {children}

      <div
        aria-hidden
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 9996,
          display: 'flex',
          pointerEvents: phase === 'idle' ? 'none' : 'auto',
        }}
      >
        {PANELS.map((i) => (
          <motion.div
            key={i}
            custom={i}
            variants={panelVariants}
            initial="idle"
            animate={phase}
            onAnimationComplete={
              i === PANELS.length - 1
                ? (def) => handlePanelComplete(def as string)
                : undefined
            }
            style={{
              flex: 1,
              background: i === 1 ? '#111820' : '#0C1016',
            }}
          />
        ))}
      </div>
    </TransitionContext.Provider>
  )
}
