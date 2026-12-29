'use client'

import { useState, useRef, useCallback, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { PROJECTS, type Project } from '@/data/projects'
import TransitionLink from '@/components/shared/TransitionLink'

// ── HoverImages ───────────────────────────────────────────────
interface HoverPos { x: number; y: number }

function HoverImages({
  accentColor,
  label,
}: {
  accentColor: string
  label: string
}) {
  const [visible, setVisible] = useState(false)
  const [pos, setPos] = useState<HoverPos>({ x: 0, y: 0 })
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  const onMove = useCallback((e: React.MouseEvent) => {
    setPos({ x: e.clientX, y: e.clientY })
  }, [])

  const OFFSETS = [
    { x: -80, y: -160, rotate: -12 },
    { x: 15, y: -150, rotate: 4 },
    { x: 90, y: -140, rotate: 14 },
  ]

  return (
    <>
      <strong
        style={{ color: accentColor, cursor: 'default' }}
        onMouseEnter={() => setVisible(true)}
        onMouseLeave={() => setVisible(false)}
        onMouseMove={onMove}
        dangerouslySetInnerHTML={{ __html: label }}
      />
      {mounted &&
        createPortal(
          <AnimatePresence>
            {visible &&
              OFFSETS.map((off, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.8, rotate: off.rotate - 5 }}
                  animate={{ opacity: 1, scale: 1, rotate: off.rotate }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.2, delay: i * 0.04 }}
                  style={{
                    position: 'fixed',
                    left: pos.x + off.x,
                    top: pos.y + off.y,
                    width: 90,
                    height: 120,
                    borderRadius: '0.5rem',
                    overflow: 'hidden',
                    zIndex: 9990,
                    pointerEvents: 'none',
                    border: `2px solid ${accentColor}`,
                    background: `linear-gradient(135deg, ${accentColor}22, ${accentColor}44)`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <svg viewBox="0 0 90 120" width="90" height="120" aria-hidden>
                    <rect x="0" y="0" width="90" height="16" fill={accentColor} opacity="0.8" />
                    <circle cx="8" cy="8" r="3" fill="white" opacity="0.6" />
                    <circle cx="18" cy="8" r="3" fill="white" opacity="0.6" />
                    <circle cx="28" cy="8" r="3" fill="white" opacity="0.6" />
                    <rect x="6" y="24" width="78" height="8" rx="3" fill={accentColor} opacity="0.4" />
                    <rect x="6" y="38" width="55" height="6" rx="3" fill={accentColor} opacity="0.25" />
                    <rect x="6" y="52" width="78" height="22" rx="4" fill={accentColor} opacity="0.15" />
                    <rect x="6" y="82" width="34" height="6" rx="3" fill={accentColor} opacity="0.3" />
                    <rect x="44" y="82" width="40" height="6" rx="3" fill={accentColor} opacity="0.2" />
                    {[0, 1, 2, 3].map((d) => (
                      <circle
                        key={d}
                        cx={38 + d * 5}
                        cy={110}
                        r="2.5"
                        fill={d === 0 ? accentColor : 'white'}
                        opacity="0.6"
                      />
                    ))}
                  </svg>
                </motion.div>
              ))}
          </AnimatePresence>,
          document.body
        )}
    </>
  )
}

// ── Project Card (preview → links to detail page) ─────────────
function ProjectCard({ project }: { project: Project }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  // Extract the strong text and surrounding text from description HTML
  const descParts = project.description.split(/<strong[^>]*>|<\/strong>/)

  return (
    <TransitionLink
      href={`/work/${project.id}`}
      data-cursor
      data-cursor-label="View →"
      style={{ textDecoration: 'none', display: 'block' }}
    >
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        whileHover={{ y: -4 }}
        style={{
          background: 'var(--p-faint)',
          borderRadius: '1rem',
          overflow: 'hidden',
          border: '1px solid var(--p-faint)',
          borderTop: `3px solid ${project.accent}`,
          padding: '1.5rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem',
        }}
      >
        {/* Project image */}
        <div
          style={{
            height: '180px',
            borderRadius: '0.75rem',
            background: `linear-gradient(135deg, ${project.accent}15, ${project.accent}30)`,
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem',
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={project.image}
            alt={project.title}
            style={{ maxHeight: '140px', width: '100%', objectFit: 'contain' }}
          />
        </div>

        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <h3
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.25rem',
                fontWeight: 700,
                color: 'var(--p-text)',
                marginBottom: '0.2rem',
              }}
            >
              {project.title} <span style={{ color: 'var(--p-accent)' }}>↗</span>
            </h3>
            <p style={{ fontSize: '0.72rem', color: 'var(--p-muted)', letterSpacing: '0.05em' }}>
              {project.tagline}
            </p>
          </div>
          <span
            style={{
              fontSize: '0.72rem',
              color: 'var(--p-muted)',
              background: 'var(--p-bg)',
              padding: '0.2rem 0.6rem',
              borderRadius: '999px',
            }}
          >
            {project.year}
          </span>
        </div>

        {/* Tags */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
          {project.tags.map((tag) => (
            <span
              key={tag}
              style={{
                fontSize: '0.68rem',
                fontWeight: 600,
                padding: '0.2rem 0.6rem',
                borderRadius: '999px',
                background: `${project.accent}18`,
                color: project.accent,
                letterSpacing: '0.04em',
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Description with HoverImages on strong */}
        <p style={{ fontSize: '0.85rem', color: 'var(--p-muted)', lineHeight: 1.7 }}>
          {descParts.length === 3 ? (
            <>
              <span dangerouslySetInnerHTML={{ __html: descParts[0] }} />
              <HoverImages accentColor={project.accent} label={descParts[1]} />
              <span dangerouslySetInnerHTML={{ __html: descParts[2] }} />
            </>
          ) : (
            <span dangerouslySetInnerHTML={{ __html: project.description }} />
          )}
        </p>
      </motion.div>
    </TransitionLink>
  )
}

// ── Work Section (homepage preview) ───────────────────────────
export default function Work() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  // Homepage shows a brief preview — first three projects.
  const preview = PROJECTS.slice(0, 3)

  return (
    <section
      ref={ref}
      id="work"
      data-nav-label="Work"
      style={{
        padding: 'clamp(3rem, 5.5vw, 4.5rem) clamp(1.5rem, 5vw, 4rem)',
        background: 'var(--p-bg)',
      }}
    >
      {/* Section label */}
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.4 }}
        style={{
          fontSize: '0.72rem',
          fontWeight: 700,
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          color: 'var(--p-accent)',
          marginBottom: '1rem',
        }}
      >
        01 — Selected Work
      </motion.p>

      {/* Intro */}
      <div style={{ overflow: 'hidden', marginBottom: '2.5rem' }}>
        <motion.h2
          initial={{ y: '110%' }}
          animate={inView ? { y: 0 } : {}}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(1.6rem, 4vw, 2.8rem)',
            fontWeight: 700,
            color: 'var(--p-text)',
            maxWidth: '700px',
            lineHeight: 1.15,
            letterSpacing: '-0.02em',
          }}
        >
          I design and ship production-grade software — from offline-first mobile apps to AI-driven security tools — built to solve real problems, not demos.
        </motion.h2>
      </div>

      {/* Preview cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 320px), 1fr))',
          gap: '1.5rem',
          marginBottom: '2.5rem',
        }}
      >
        {preview.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      {/* View all work */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.4, delay: 0.3 }}
      >
          <TransitionLink
            href="/work"
            data-cursor
            data-cursor-label="Open →"
            className="fill-btn"
            style={{
              ['--fill-color' as string]: 'var(--p-text)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.6rem',
              padding: '0.8rem 1.6rem',
              borderRadius: '999px',
              border: '1px solid var(--p-text)',
              color: 'var(--p-text)',
              fontWeight: 600,
              fontSize: '0.9rem',
              textDecoration: 'none',
              letterSpacing: '0.01em',
              transition: 'color 0.3s ease',
            } as React.CSSProperties}
            onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--p-bg)' }}
            onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--p-text)' }}
          >
            View all work
            <span aria-hidden>→</span>
          </TransitionLink>
      </motion.div>
    </section>
  )
}
