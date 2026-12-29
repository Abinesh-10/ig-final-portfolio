'use client'

import { useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import TransitionLink from '@/components/shared/TransitionLink'

const NAV = [
  { label: 'Work', href: '/work' },
  { label: 'Studio', href: '/#studio' },
  { label: 'Contact', href: '/#contact' },
]

const SOCIAL = [
  { label: 'LinkedIn', href: 'https://linkedin.com/in/abinesh-m10' },
  { label: 'GitHub', href: 'https://github.com/Abinesh-10' },
  { label: 'Email', href: 'mailto:abineshvas@gmail.com' },
]

function LocalTime() {
  const [time, setTime] = useState('')

  useEffect(() => {
    const update = () => {
      setTime(
        new Date().toLocaleTimeString('en-IN', {
          hour: '2-digit',
          minute: '2-digit',
          timeZone: 'Asia/Kolkata',
          hour12: false,
        })
      )
    }
    update()
    const id = setInterval(update, 1000)
    return () => clearInterval(id)
  }, [])

  return <span>{time} IST</span>
}

export default function Footer() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer
      ref={ref}
      style={{
        background: 'var(--p-dark, #0C1016)',
        color: '#F0F6F8',
        padding: 'clamp(3rem, 6vw, 5rem) clamp(1.5rem, 5vw, 4rem) 2rem',
      }}
    >
      {/* Top row */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          gap: '2.5rem',
          paddingBottom: '3rem',
          borderBottom: '1px solid rgba(240,246,248,0.08)',
          marginBottom: '2rem',
        }}
      >
        {/* Logo + tagline */}
        <div>
          <TransitionLink
            href="/"
            data-cursor
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '1.4rem',
              fontWeight: 700,
              color: '#F0F6F8',
              textDecoration: 'none',
              letterSpacing: '-0.01em',
              display: 'block',
              marginBottom: '0.5rem',
            }}
          >
            abinesh<span style={{ color: 'var(--p-accent)' }}>.</span>m
          </TransitionLink>
          <p style={{ fontSize: '0.8rem', color: 'rgba(240,246,248,0.45)', maxWidth: '220px', lineHeight: 1.6 }}>
            Engineering ideas into impact — full-stack, AI, and security.
          </p>
        </div>

        {/* Nav */}
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          <p style={{ fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(240,246,248,0.35)', marginBottom: '0.25rem' }}>
            Navigate
          </p>
          {NAV.map((link) => (
            <TransitionLink
              key={link.label}
              href={link.href}
              data-cursor
              style={{
                fontSize: '0.875rem',
                color: 'rgba(240,246,248,0.6)',
                textDecoration: 'none',
                transition: 'color 0.2s ease',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--p-accent)' }}
              onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(240,246,248,0.6)' }}
            >
              {link.label}
            </TransitionLink>
          ))}
        </nav>

        {/* Social */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          <p style={{ fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(240,246,248,0.35)', marginBottom: '0.25rem' }}>
            Connect
          </p>
          {SOCIAL.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              data-cursor
              style={{
                fontSize: '0.875rem',
                color: 'rgba(240,246,248,0.6)',
                textDecoration: 'none',
                transition: 'color 0.2s ease',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--p-accent)' }}
              onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(240,246,248,0.6)' }}
            >
              {link.label} ↗
            </a>
          ))}
        </div>

        {/* Go up */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.75rem' }}>
          <button
            onClick={scrollToTop}
            data-cursor
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.6rem 1.25rem',
              borderRadius: '999px',
              border: '1px solid rgba(240,246,248,0.15)',
              background: 'transparent',
              color: 'rgba(240,246,248,0.7)',
              fontSize: '0.8rem',
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'var(--p-accent)'
              e.currentTarget.style.color = 'var(--p-accent)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'rgba(240,246,248,0.15)'
              e.currentTarget.style.color = 'rgba(240,246,248,0.7)'
            }}
          >
            Back to top ↑
          </button>
        </div>
      </motion.div>

      {/* Bottom row */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.4, delay: 0.3 }}
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.75rem',
        }}
      >
        <p style={{ fontSize: '0.75rem', color: 'rgba(240,246,248,0.3)' }}>
          © {new Date().getFullYear()} Abinesh M. All rights reserved.
        </p>
        <p style={{ fontSize: '0.75rem', color: 'rgba(240,246,248,0.3)' }}>
          Local time — <LocalTime />
        </p>
      </motion.div>
    </footer>
  )
}
