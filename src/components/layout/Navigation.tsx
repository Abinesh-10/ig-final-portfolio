'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { AnimatePresence, motion } from 'framer-motion'
import ThemeToggle from '@/components/shared/ThemeToggle'
import TransitionLink from '@/components/shared/TransitionLink'

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Work', href: '/work' },
  { label: 'Studio', href: '/#studio' },
  { label: 'Contact', href: '/#contact' },
]

const EASE = [0.16, 1, 0.3, 1] as const
const EXPO = [0.19, 1, 0.22, 1] as const

const listVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.12 } },
  exit: { transition: { staggerChildren: 0.04, staggerDirection: -1 } },
}

const itemVariants = {
  hidden: { y: 28, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.55, ease: EASE } },
  exit: { y: 28, opacity: 0, transition: { duration: 0.3, ease: EASE } },
}

// ── Icons ─────────────────────────────────────────────────────
function ChatIcon() {
  return (
    <svg viewBox="0 0 24 24" width="13" height="13" fill="none" aria-hidden>
      <path
        d="M21 12c0 4.4-4 8-9 8-1 0-2-.1-2.9-.4L3 21l1.5-4.5C3.6 15.2 3 13.7 3 12c0-4.4 4-8 9-8s9 3.6 9 8z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function DotsIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden>
      <circle cx="5.5" cy="12" r="1.9" />
      <circle cx="12" cy="12" r="1.9" />
      <circle cx="18.5" cy="12" r="1.9" />
    </svg>
  )
}

export default function Navigation() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [sectionLabel, setSectionLabel] = useState('')
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  // Live section label under the logo (sohub "abinesh / Work").
  useEffect(() => {
    if (pathname.startsWith('/work')) {
      setSectionLabel('Work')
      return
    }
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-nav-label]'))
    if (els.length === 0) {
      setSectionLabel('')
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setSectionLabel(e.target.getAttribute('data-nav-label') || '')
          }
        })
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
    )
    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [pathname])

  const isActive = (href: string) => {
    if (href === '/work') return pathname.startsWith('/work')
    if (href === '/') return pathname === '/'
    return false
  }

  return (
    <>
      <header
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 8000,
          transition: 'all 0.3s ease',
          padding: '1.1rem 2rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: scrolled ? 'rgba(240,246,248,0.7)' : 'transparent',
          backdropFilter: scrolled ? 'blur(16px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(16px)' : 'none',
          borderBottom: scrolled
            ? '1px solid rgba(39,183,165,0.1)'
            : '1px solid transparent',
        }}
        className="dark:[background:rgba(12,16,22,0.7)] transition-all"
      >
        {/* Logo + live section label */}
        <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
          <TransitionLink
            href="/"
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '1.1rem',
              fontWeight: 700,
              color: 'var(--p-text)',
              textDecoration: 'none',
              letterSpacing: '-0.01em',
            }}
          >
            abinesh
            <span style={{ color: 'var(--p-accent)' }}>.</span>
            m
          </TransitionLink>
          <AnimatePresence mode="wait">
            {sectionLabel && (
              <motion.span
                key={sectionLabel}
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 0.55, y: 0 }}
                exit={{ opacity: 0, y: 4 }}
                transition={{ duration: 0.3, ease: EXPO }}
                style={{
                  fontSize: '0.6rem',
                  fontWeight: 600,
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  color: 'var(--p-muted)',
                  marginTop: '0.15rem',
                }}
              >
                {sectionLabel}
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        {/* Right actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          {/* Chat — ghost pill */}
          <span style={{ display: 'inline-flex' }}>
            <a
              href="mailto:abineshvas@gmail.com"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.7rem',
                padding: '0.3rem 0.35rem 0.3rem 1.1rem',
                borderRadius: '999px',
                background: 'var(--p-faint)',
                border: '1px solid var(--p-faint)',
                color: 'var(--p-text)',
                fontSize: '0.72rem',
                fontWeight: 600,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                textDecoration: 'none',
                whiteSpace: 'nowrap',
              }}
            >
              Chat with Abinesh
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 30,
                  height: 30,
                  borderRadius: '50%',
                  background: 'var(--p-bg)',
                  color: 'var(--p-text)',
                  flexShrink: 0,
                }}
              >
                <ChatIcon />
              </span>
            </a>
          </span>

          {/* Menu — dark filled pill */}
          <span style={{ display: 'inline-flex' }}>
            <button
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
              aria-controls="overlay-menu"
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.08)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)'
              }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.7rem',
                padding: '0.3rem 0.35rem 0.3rem 1.1rem',
                borderRadius: '999px',
                background: '#0C1016',
                color: '#F0F6F8',
                fontSize: '0.72rem',
                fontWeight: 600,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                border: 'none',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                transition: 'transform 500ms cubic-bezier(0.22, 0.68, 0, 1)',
              }}
            >
              {menuOpen ? 'Close' : 'Menu'}
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 30,
                  height: 30,
                  borderRadius: '50%',
                  background: 'rgba(255,255,255,0.12)',
                  color: '#F0F6F8',
                  flexShrink: 0,
                  fontSize: '0.8rem',
                }}
              >
                {menuOpen ? '✕' : <DotsIcon />}
              </span>
            </button>
          </span>
        </div>
      </header>

      {/* Overlay menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="overlay-menu"
            id="overlay-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 7990,
              display: 'flex',
              justifyContent: 'flex-end',
              alignItems: 'flex-start',
              overflow: 'hidden',
            }}
          >
            {/* Backdrop */}
            <div
              onClick={() => setMenuOpen(false)}
              style={{
                position: 'absolute',
                inset: 0,
                background: 'rgba(8, 14, 20, 0.4)',
                backdropFilter: 'blur(6px)',
                WebkitBackdropFilter: 'blur(6px)',
              }}
            />

            {/* Panel — slides in from the right with a slight tilt (sohub move) */}
            <motion.nav
              initial={{ x: '115%', rotate: 8, opacity: 0.5 }}
              animate={{ x: '0%', rotate: 0, opacity: 1 }}
              exit={{ x: '115%', rotate: 8, opacity: 0.4 }}
              transition={{ duration: 0.75, ease: EXPO }}
              aria-label="Primary"
              className="glass"
              style={{
                position: 'relative',
                transformOrigin: 'top right',
                margin: 'clamp(5rem, 9vw, 7rem) clamp(1rem, 4vw, 3rem) 0 0',
                width: 'min(440px, calc(100vw - 2rem))',
                borderRadius: '1.5rem',
                padding: 'clamp(1.75rem, 4vw, 2.75rem)',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.25rem',
                boxShadow: '0 30px 80px rgba(0,0,0,0.25)',
                willChange: 'transform',
              }}
            >
              <motion.ul
                variants={listVariants}
                initial="hidden"
                animate="show"
                exit="exit"
                style={{ listStyle: 'none', margin: 0, padding: 0 }}
              >
                {NAV_LINKS.map((link) => {
                  const active = isActive(link.href)
                  return (
                    <motion.li
                      key={link.label}
                      variants={itemVariants}
                      style={{ borderBottom: '1px solid var(--p-faint)' }}
                    >
                      {active ? (
                        <span
                          aria-current="page"
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '1rem',
                            fontFamily: 'var(--font-heading)',
                            fontSize: 'clamp(2rem, 6vw, 3.25rem)',
                            fontWeight: 600,
                            color: 'var(--p-text)',
                            opacity: 0.38,
                            padding: '0.5rem 0',
                            cursor: 'default',
                            letterSpacing: '-0.02em',
                          }}
                        >
                          {link.label}
                        </span>
                      ) : (
                        <TransitionLink
                          href={link.href}
                          onClick={() => setMenuOpen(false)}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '1rem',
                            fontFamily: 'var(--font-heading)',
                            fontSize: 'clamp(2rem, 6vw, 3.25rem)',
                            fontWeight: 600,
                            color: 'var(--p-text)',
                            textDecoration: 'none',
                            padding: '0.5rem 0',
                            letterSpacing: '-0.02em',
                            transition: 'color 0.2s ease, padding-left 0.3s cubic-bezier(0.19,1,0.22,1)',
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.color = 'var(--p-accent)'
                            e.currentTarget.style.paddingLeft = '0.75rem'
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.color = 'var(--p-text)'
                            e.currentTarget.style.paddingLeft = '0'
                          }}
                        >
                          <span aria-hidden style={{ color: 'var(--p-accent)', fontSize: '1.1rem' }}>
                            →
                          </span>
                          {link.label}
                        </TransitionLink>
                      )}
                    </motion.li>
                  )
                })}
              </motion.ul>

              <motion.div
                variants={itemVariants}
                initial="hidden"
                animate="show"
                exit="exit"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginTop: '1.5rem',
                }}
              >
                <span
                  style={{
                    fontSize: '0.72rem',
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    color: 'var(--p-muted)',
                    fontWeight: 600,
                  }}
                >
                  Theme
                </span>
                <ThemeToggle />
              </motion.div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
