'use client'

import { useMemo, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { PROJECTS, ALL_TAGS, type TagFilter, type Project } from '@/data/projects'
import TransitionLink from '@/components/shared/TransitionLink'

type View = 'grid' | 'list'

const EASE = [0.16, 1, 0.3, 1] as const
const EXPO = 'cubic-bezier(0.19, 1, 0.22, 1)'

// ── Grid card ─────────────────────────────────────────────────
function GridCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const [hover, setHover] = useState(false)

  return (
    <TransitionLink
      href={`/work/${project.id}`}
      data-cursor
      data-cursor-label="View →"
      style={{ textDecoration: 'none', display: 'block' }}
    >
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 36 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.55, delay: index * 0.06, ease: EASE }}
      >
        <div
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          style={{
            background: 'var(--p-bg)',
            border: '1px solid var(--p-faint)',
            borderColor: hover ? `${project.accent}66` : 'var(--p-faint)',
            borderRadius: '1.25rem',
            overflow: 'hidden',
            transform: hover ? 'translateY(-6px)' : 'translateY(0)',
            boxShadow: hover ? '0 26px 55px rgba(8,14,20,0.18)' : '0 1px 2px rgba(8,14,20,0.04)',
            transition: `transform 0.45s ${EXPO}, box-shadow 0.45s ease, border-color 0.3s ease`,
          }}
        >
          {/* Media frame — unified dark backdrop so every screenshot reads clean */}
          <div
            style={{
              position: 'relative',
              aspectRatio: '16 / 10',
              background: `radial-gradient(120% 120% at 78% 12%, ${project.accent}2e 0%, rgba(0,0,0,0) 55%), #0b0f15`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1.75rem',
              overflow: 'hidden',
              borderBottom: '1px solid var(--p-faint)',
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={project.image}
              alt={project.title}
              style={{
                maxHeight: '100%',
                maxWidth: '100%',
                objectFit: 'contain',
                transform: hover ? 'scale(1.045)' : 'scale(1)',
                filter: 'drop-shadow(0 14px 26px rgba(0,0,0,0.4))',
                transition: `transform 0.55s ${EXPO}`,
              }}
            />
            <span
              aria-hidden
              style={{
                position: 'absolute',
                top: '0.9rem',
                left: '0.9rem',
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: project.accent,
                boxShadow: `0 0 0 4px ${project.accent}22`,
              }}
            />
          </div>

          {/* Body */}
          <div style={{ padding: '1.4rem 1.5rem 1.6rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '1rem', marginBottom: '0.5rem' }}>
              <h3
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.4rem',
                  fontWeight: 700,
                  color: 'var(--p-text)',
                  letterSpacing: '-0.01em',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                }}
              >
                {project.title}
                <span
                  aria-hidden
                  style={{
                    color: project.accent,
                    display: 'inline-block',
                    transform: hover ? 'translate(3px, -3px)' : 'none',
                    transition: `transform 0.4s ${EXPO}`,
                  }}
                >
                  ↗
                </span>
              </h3>
              <span style={{ fontSize: '0.78rem', color: 'var(--p-muted)', flexShrink: 0 }}>{project.year}</span>
            </div>
            <p style={{ fontSize: '0.82rem', color: 'var(--p-muted)', letterSpacing: '0.03em', marginBottom: '1rem' }}>
              {project.tagline}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  style={{
                    fontSize: '0.66rem',
                    fontWeight: 600,
                    padding: '0.22rem 0.6rem',
                    borderRadius: '999px',
                    background: 'var(--p-faint)',
                    color: 'var(--p-muted)',
                    letterSpacing: '0.04em',
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </TransitionLink>
  )
}

// ── List row ──────────────────────────────────────────────────
function ListRow({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const [hover, setHover] = useState(false)

  return (
    <TransitionLink
      href={`/work/${project.id}`}
      data-cursor
      data-cursor-label="View →"
      style={{ textDecoration: 'none', display: 'block' }}
    >
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: index * 0.05, ease: EASE }}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1.5rem',
          padding: 'clamp(1.1rem, 3vw, 1.7rem) clamp(0.75rem, 2vw, 1.5rem)',
          borderRadius: '1rem',
          borderBottom: '1px solid var(--p-faint)',
          background: hover ? 'var(--p-faint)' : 'transparent',
          paddingLeft: hover ? '1.5rem' : 'clamp(0.75rem, 2vw, 1.5rem)',
          transition: `background 0.3s ease, padding-left 0.4s ${EXPO}`,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', minWidth: 0 }}>
          {/* Thumbnail */}
          <div
            style={{
              flexShrink: 0,
              width: 64,
              height: 48,
              borderRadius: '0.6rem',
              background: `radial-gradient(120% 120% at 70% 20%, ${project.accent}30 0%, rgba(0,0,0,0) 60%), #0b0f15`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '0.4rem',
              border: '1px solid var(--p-faint)',
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={project.image} alt="" style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '1rem', flexWrap: 'wrap', minWidth: 0 }}>
            <span style={{ fontSize: '0.8rem', color: project.accent, fontWeight: 700, fontFamily: 'var(--font-heading)' }}>
              0{index + 1}
            </span>
            <h3
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(1.4rem, 4vw, 2.1rem)',
                fontWeight: 700,
                color: 'var(--p-text)',
                letterSpacing: '-0.02em',
              }}
            >
              {project.title}
            </h3>
            <span style={{ fontSize: '0.82rem', color: 'var(--p-muted)' }}>{project.tagline}</span>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', flexShrink: 0 }}>
          <span style={{ fontSize: '0.82rem', color: 'var(--p-muted)' }}>{project.year}</span>
          <span
            aria-hidden
            style={{
              fontSize: '1.4rem',
              color: project.accent,
              transform: hover ? 'translate(3px, -3px)' : 'none',
              transition: `transform 0.4s ${EXPO}`,
            }}
          >
            ↗
          </span>
        </div>
      </motion.div>
    </TransitionLink>
  )
}

export default function WorkPage() {
  const [view, setView] = useState<View>('grid')
  const [filter, setFilter] = useState<TagFilter>('All')

  const filtered = useMemo(
    () => (filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.tags.includes(filter))),
    [filter]
  )

  return (
    <main
      style={{
        minHeight: '100dvh',
        background: 'var(--p-bg)',
        padding: 'clamp(7rem, 13vw, 9.5rem) clamp(1.5rem, 5vw, 4rem) clamp(4rem, 8vw, 6rem)',
      }}
    >
      {/* Header */}
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{
          fontSize: '0.72rem',
          fontWeight: 700,
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          color: 'var(--p-accent)',
          marginBottom: '1rem',
        }}
      >
        Selected Work
      </motion.p>
      <div style={{ overflow: 'hidden', marginBottom: '1.25rem' }}>
        <motion.h1
          initial={{ y: '110%' }}
          animate={{ y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(2.5rem, 8vw, 5.5rem)',
            fontWeight: 700,
            color: 'var(--p-text)',
            lineHeight: 1.02,
            letterSpacing: '-0.03em',
            maxWidth: '900px',
          }}
        >
          Things I&apos;ve{' '}
          <span style={{ fontWeight: 300, color: 'var(--p-muted)' }}>built.</span>
        </motion.h1>
      </div>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.35 }}
        style={{ fontSize: '0.95rem', color: 'var(--p-muted)', maxWidth: '540px', lineHeight: 1.7, marginBottom: '2.5rem' }}
      >
        Products spanning full-stack engineering, AI, mobile and security — each designed and shipped end to end.
      </motion.p>

      {/* Controls */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          marginBottom: '2.5rem',
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          {ALL_TAGS.map((tag) => (
            <button
              key={tag}
              onClick={() => setFilter(tag)}
              data-cursor
              style={{
                padding: '0.4rem 0.95rem',
                borderRadius: '999px',
                border: '1px solid var(--p-faint)',
                background: filter === tag ? 'var(--p-text)' : 'transparent',
                color: filter === tag ? 'var(--p-bg)' : 'var(--p-muted)',
                fontSize: '0.78rem',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                letterSpacing: '0.03em',
              }}
            >
              {tag}
            </button>
          ))}
        </div>

        <div
          style={{
            display: 'inline-flex',
            gap: '0.25rem',
            padding: '0.25rem',
            borderRadius: '999px',
            background: 'var(--p-faint)',
            border: '1px solid var(--p-faint)',
          }}
        >
          {(['grid', 'list'] as View[]).map((v) => (
            <button
              key={v}
              onClick={() => setView(v)}
              data-cursor
              aria-pressed={view === v}
              style={{
                padding: '0.4rem 1rem',
                borderRadius: '999px',
                border: 'none',
                background: view === v ? 'var(--p-text)' : 'transparent',
                color: view === v ? 'var(--p-bg)' : 'var(--p-muted)',
                fontSize: '0.78rem',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                textTransform: 'capitalize',
              }}
            >
              {v}
            </button>
          ))}
        </div>
      </div>

      {/* Projects */}
      {view === 'grid' ? (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 360px), 1fr))',
            gap: '1.75rem',
          }}
        >
          {filtered.map((project, i) => (
            <GridCard key={project.id} project={project} index={i} />
          ))}
        </div>
      ) : (
        <div>
          {filtered.map((project, i) => (
            <ListRow key={project.id} project={project} index={i} />
          ))}
        </div>
      )}
    </main>
  )
}
