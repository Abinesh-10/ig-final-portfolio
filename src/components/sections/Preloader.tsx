'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const LETTERS = 'ABINESH M'.split('')

export default function Preloader() {
  const [count, setCount] = useState(0)
  const [done, setDone] = useState(false)
  const [show, setShow] = useState(true)

  useEffect(() => {
    // Animate counter 0 → 100
    let start = 0
    const interval = setInterval(() => {
      start += Math.ceil(Math.random() * 6)
      if (start >= 100) {
        start = 100
        clearInterval(interval)
        // Short pause then exit
        setTimeout(() => setDone(true), 400)
        setTimeout(() => setShow(false), 1800)
      }
      setCount(start)
    }, 30)
    return () => clearInterval(interval)
  }, [])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9998,
            display: 'flex',
            overflow: 'hidden',
          }}
        >
          {/* Three dark panels */}
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              initial={{ y: 0 }}
              animate={done ? { y: '-100%' } : { y: 0 }}
              transition={{
                duration: 0.8,
                delay: done ? i * 0.07 : 0,
                ease: [0.76, 0, 0.24, 1],
              }}
              style={{
                flex: 1,
                background: i === 0 ? '#0C1016' : i === 1 ? '#111820' : '#0C1016',
              }}
            />
          ))}

          {/* Centered content */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '1rem',
            }}
          >
            {/* Letters */}
            <div style={{ display: 'flex', gap: '0.1em' }}>
              {LETTERS.map((letter, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  animate={done ? { opacity: 0, y: -60 } : { opacity: 1, y: 0 }}
                  transition={
                    done
                      ? { duration: 0.4, delay: i * 0.04, ease: [0.76, 0, 0.24, 1] }
                      : { duration: 0.5, delay: 0.2 + i * 0.05, ease: [0.16, 1, 0.3, 1] }
                  }
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: 'clamp(2.5rem, 8vw, 5rem)',
                    fontWeight: 700,
                    color: '#F0F6F8',
                    letterSpacing: letter === ' ' ? '0.4em' : '0.02em',
                    lineHeight: 1,
                    display: 'inline-block',
                  }}
                >
                  {letter === ' ' ? ' ' : letter}
                </motion.span>
              ))}
            </div>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={done ? { opacity: 0 } : { opacity: 0.5 }}
              transition={{ duration: 0.4, delay: 0.9 }}
              style={{
                color: '#8899A6',
                fontSize: '0.75rem',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                fontFamily: 'var(--font-sans)',
              }}
            >
              Software Engineer · Portfolio © 2026
            </motion.p>

            {/* Counter */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={done ? { opacity: 0 } : { opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.3 }}
              style={{
                position: 'absolute',
                bottom: '2rem',
                right: '2rem',
                fontFamily: 'var(--font-heading)',
                fontSize: '3rem',
                fontWeight: 700,
                color: '#27b7a5',
                lineHeight: 1,
              }}
            >
              {count}
            </motion.div>

            {/* Bottom bar */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={done ? { scaleX: 0 } : { scaleX: count / 100 }}
              style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                height: '2px',
                background: '#27b7a5',
                transformOrigin: 'left',
              }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
