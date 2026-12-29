'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

function Counter({
  target,
  suffix = '',
  start,
}: {
  target: number
  suffix?: string
  start: boolean
}) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!start) return
    const duration = 1400
    const startTime = performance.now()

    const animate = (now: number) => {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(eased * target))
      if (progress < 1) {
        requestAnimationFrame(animate)
      } else {
        setCount(target)
      }
    }

    const raf = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(raf)
  }, [target, start])

  return (
    <>
      {count}
      {suffix}
    </>
  )
}

function RotatingBadge() {
  return (
    <a
      href="#contact"
      data-cursor
      data-cursor-label="Let's talk"
      style={{
        position: 'absolute',
        bottom: '5rem',
        right: '2rem',
        width: '100px',
        height: '100px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textDecoration: 'none',
      }}
      aria-label="Let's work together"
    >
      <svg
        viewBox="0 0 100 100"
        width="100"
        height="100"
        style={{ position: 'absolute', animation: 'rotate-badge 10s linear infinite' }}
        aria-hidden
      >
        <defs>
          <path
            id="circle-text"
            d="M 50,50 m -37,0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
          />
        </defs>
        <text style={{ fill: 'var(--p-accent)', fontSize: '10.5px', fontWeight: 600, letterSpacing: '1.5px' }}>
          <textPath href="#circle-text">
            Let&apos;s work together · Get in touch ·
          </textPath>
        </text>
      </svg>
      <span style={{ fontSize: '1.2rem', color: 'var(--p-accent)', zIndex: 1 }}>↗</span>
    </a>
  )
}

const titleLines = [
  { text: 'Ideas,', delay: 0.2 },
  { text: 'engineered', delay: 0.32 },
  { text: 'into impact.', delay: 0.44 },
]

const STATS = [
  { target: 4, suffix: '+', label: 'Years exp.' },
  { target: 12, suffix: '+', label: 'Projects shipped' },
  { target: 2, suffix: '', label: 'Hackathon wins' },
]

export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      ref={ref}
      id="hero"
      style={{
        minHeight: '100dvh',
        background: 'var(--p-bg)',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: 'clamp(7rem, 14vh, 9.5rem) clamp(1.5rem, 5vw, 4rem) clamp(3rem, 5vw, 4rem)',
        overflow: 'hidden',
      }}
    >
      {/* Top info bar */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.4, delay: 0.05 }}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '0.75rem',
          marginBottom: '1.1rem',
        }}
      >
        <span
          style={{
            fontSize: '0.7rem',
            fontWeight: 700,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: 'var(--p-muted)',
          }}
        >
          Software Engineer
        </span>
        <span
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            fontSize: '0.7rem',
            fontWeight: 600,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: 'var(--p-muted)',
          }}
        >
          <span
            style={{
              width: 7,
              height: 7,
              borderRadius: '50%',
              background: 'var(--p-accent)',
              display: 'inline-block',
              animation: 'pulse-dot 2.6s ease-in-out infinite',
            }}
          />
          Available for opportunities
        </span>
      </motion.div>

      {/* Horizontal rule — top */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : {}}
        transition={{ duration: 0.75, delay: 0.1, ease: [0.19, 1, 0.22, 1] }}
        style={{
          height: '1px',
          background: 'var(--p-faint)',
          transformOrigin: 'left center',
          marginBottom: 'clamp(2.5rem, 5vh, 4rem)',
        }}
      />

      {/* Main headline */}
      <h1
        style={{
          fontFamily: 'var(--font-heading)',
          fontSize: 'clamp(3.2rem, 9.5vw, 7.5rem)',
          fontWeight: 700,
          lineHeight: 0.95,
          letterSpacing: '-0.045em',
          color: 'var(--p-text)',
          marginBottom: 'clamp(2.5rem, 5vh, 4rem)',
          maxWidth: '980px',
        }}
      >
        {titleLines.map((line, i) => (
          <div key={i} style={{ overflow: 'hidden', display: 'block' }}>
            <motion.span
              initial={{ y: '115%' }}
              animate={inView ? { y: 0 } : {}}
              transition={{
                duration: 0.85,
                delay: line.delay,
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{ display: 'block' }}
            >
              {i === 2 ? (
                <>
                  into{' '}
                  <em style={{ fontStyle: 'italic', color: 'var(--p-accent)' }}>impact.</em>
                </>
              ) : (
                line.text
              )}
            </motion.span>
          </div>
        ))}
      </h1>

      {/* Description + Stats row */}
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '2.5rem',
          marginBottom: 'clamp(2.5rem, 5vh, 4rem)',
        }}
      >
        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.7 }}
          style={{
            fontSize: 'clamp(0.9rem, 1.6vw, 1.05rem)',
            color: 'var(--p-muted)',
            lineHeight: 1.75,
            maxWidth: '360px',
            letterSpacing: '-0.005em',
          }}
        >
          Full-stack engineer building AI-powered products and security-grade tooling.
          <br />
          <span style={{ opacity: 0.6, fontSize: '0.9em' }}>IIT Madras · SIMATS</span>
        </motion.p>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.82 }}
          style={{ display: 'flex', gap: 'clamp(2rem, 4vw, 3.5rem)' }}
        >
          {STATS.map(({ target, suffix, label }) => (
            <div key={label}>
              <div
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'clamp(2.2rem, 4.5vw, 3.2rem)',
                  fontWeight: 700,
                  letterSpacing: '-0.04em',
                  color: 'var(--p-text)',
                  lineHeight: 1,
                  marginBottom: '0.35rem',
                  fontVariantNumeric: 'tabular-nums',
                }}
              >
                <Counter target={target} suffix={suffix} start={inView} />
              </div>
              <div
                style={{
                  fontSize: '0.65rem',
                  color: 'var(--p-muted)',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  fontWeight: 600,
                }}
              >
                {label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Horizontal rule — bottom */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : {}}
        transition={{ duration: 0.75, delay: 0.6, ease: [0.19, 1, 0.22, 1] }}
        style={{
          height: '1px',
          background: 'var(--p-faint)',
          transformOrigin: 'left center',
          marginBottom: 'clamp(1.75rem, 3.5vh, 2.5rem)',
        }}
      />

      {/* CTA row */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.45, delay: 0.9 }}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          flexWrap: 'wrap',
        }}
      >
        <a
          href="#work"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.75rem 1.6rem',
            borderRadius: '999px',
            background: 'var(--p-text)',
            color: 'var(--p-bg)',
            fontWeight: 600,
            fontSize: '0.875rem',
            textDecoration: 'none',
            letterSpacing: '0.01em',
            transition: 'opacity 0.2s ease',
          }}
          onMouseEnter={(e) => { e.currentTarget.style.opacity = '0.8' }}
          onMouseLeave={(e) => { e.currentTarget.style.opacity = '1' }}
        >
          View work <span aria-hidden>↗</span>
        </a>
        <a
          href="#contact"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.75rem 1.6rem',
            borderRadius: '999px',
            border: '1px solid var(--p-faint)',
            color: 'var(--p-muted)',
            fontWeight: 500,
            fontSize: '0.875rem',
            textDecoration: 'none',
            letterSpacing: '0.01em',
            transition: 'color 0.2s ease, border-color 0.2s ease',
            background: 'transparent',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = 'var(--p-text)'
            e.currentTarget.style.borderColor = 'var(--p-text)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = 'var(--p-muted)'
            e.currentTarget.style.borderColor = 'var(--p-faint)'
          }}
        >
          Get in touch
        </a>

        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginLeft: 'auto' }}>
          {['IIT Madras', 'SIMATS', 'Hackathon Winner'].map((cred) => (
            <span
              key={cred}
              style={{
                fontSize: '0.68rem',
                padding: '0.4rem 0.85rem',
                borderRadius: '999px',
                border: '1px solid var(--p-faint)',
                color: 'var(--p-muted)',
                fontWeight: 500,
                letterSpacing: '0.04em',
              }}
            >
              {cred}
            </span>
          ))}
        </div>
      </motion.div>

      {/* Rotating badge */}
      <RotatingBadge />

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.5, delay: 1.2 }}
        style={{
          position: 'absolute',
          bottom: '2.5rem',
          left: 'clamp(1.5rem, 5vw, 4rem)',
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
        }}
      >
        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          style={{ width: '1px', height: '32px', background: 'var(--p-accent)', opacity: 0.7 }}
        />
        <span
          style={{
            fontSize: '0.62rem',
            letterSpacing: '0.18em',
            color: 'var(--p-muted)',
            textTransform: 'uppercase',
            fontWeight: 600,
          }}
        >
          Scroll
        </span>
      </motion.div>
    </section>
  )
}
