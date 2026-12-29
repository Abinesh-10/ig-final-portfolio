'use client'

import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'

interface GithubRepo {
  id: number
  name: string
  language: string | null
  stargazers_count: number
  html_url: string
}

function GitHubStrip() {
  const [repos, setRepos] = useState<GithubRepo[]>([])

  useEffect(() => {
    fetch('https://api.github.com/users/Abinesh-10/repos?sort=updated&per_page=3')
      .then((r) => r.json())
      .then((data: GithubRepo[]) => {
        if (Array.isArray(data)) setRepos(data.slice(0, 3))
      })
      .catch(() => {
        // GitHub API unavailable — fail silently
      })
  }, [])

  if (repos.length === 0) return null

  return (
    <div style={{ marginTop: '2.5rem' }}>
      <p
        style={{
          fontSize: '0.68rem',
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          color: 'var(--p-accent)',
          fontWeight: 700,
          marginBottom: '0.75rem',
        }}
      >
        Recent GitHub Activity
      </p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
        {repos.map((repo) => (
          <a
            key={repo.id}
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '0.3rem',
              padding: '0.75rem 1rem',
              borderRadius: '0.75rem',
              background: 'var(--p-faint)',
              border: '1px solid var(--p-faint)',
              textDecoration: 'none',
              minWidth: '160px',
              transition: 'border-color 0.2s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'var(--p-accent)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'var(--p-faint)'
            }}
          >
            <span
              style={{
                fontFamily: 'var(--font-heading)',
                fontWeight: 600,
                fontSize: '0.85rem',
                color: 'var(--p-text)',
              }}
            >
              {repo.name}
            </span>
            <div style={{ display: 'flex', gap: '0.75rem', fontSize: '0.7rem', color: 'var(--p-muted)' }}>
              {repo.language && <span>● {repo.language}</span>}
              <span>★ {repo.stargazers_count}</span>
            </div>
          </a>
        ))}
      </div>
    </div>
  )
}

export default function Contact() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      ref={ref}
      id="contact"
      data-nav-label="Contact"
      style={{
        padding: 'clamp(4rem, 8vw, 7rem) clamp(1.5rem, 5vw, 4rem)',
        background: 'var(--p-bg)',
      }}
    >
      {/* Label */}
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
        04 — Contact
      </motion.p>

      {/* Big title */}
      <div style={{ overflow: 'hidden', marginBottom: '0.5rem' }}>
        <motion.h2
          initial={{ y: '110%' }}
          animate={inView ? { y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(2.5rem, 7vw, 5.5rem)',
            fontWeight: 700,
            lineHeight: 1.05,
            letterSpacing: '-0.03em',
            color: 'var(--p-text)',
          }}
        >
          Let&apos;s work <br />
          <em style={{ fontStyle: 'italic', color: 'var(--p-accent)' }}>together.</em>
        </motion.h2>
      </div>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.4, delay: 0.35 }}
        style={{
          fontSize: '0.95rem',
          color: 'var(--p-muted)',
          marginBottom: '2.5rem',
          maxWidth: '480px',
          lineHeight: 1.6,
        }}
      >
        Have a role, a project, or a problem worth solving? I&apos;m always open to a conversation.
      </motion.p>

      {/* CTA buttons */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.4, delay: 0.45 }}
        style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1.5rem' }}
      >
        {/* Email */}
        <a
          href="mailto:abineshvas@gmail.com"
          style={{
            padding: '0.75rem 1.75rem',
            borderRadius: '999px',
            background: 'var(--p-accent)',
            color: '#0C1016',
            fontWeight: 700,
            fontSize: '0.9rem',
            textDecoration: 'none',
            letterSpacing: '0.01em',
            transition: 'opacity 0.2s ease',
          }}
          onMouseEnter={(e) => { e.currentTarget.style.opacity = '0.85' }}
          onMouseLeave={(e) => { e.currentTarget.style.opacity = '1' }}
        >
          ✉ Email me
        </a>

        {/* LinkedIn */}
        <a
          href="https://linkedin.com/in/abinesh-m10"
          target="_blank"
          rel="noopener noreferrer"
          className="fill-btn"
          style={{
            ['--fill-color' as string]: 'var(--p-accent)',
            padding: '0.75rem 1.75rem',
            borderRadius: '999px',
            border: '1px solid var(--p-faint)',
            background: 'var(--p-faint)',
            color: 'var(--p-text)',
            fontWeight: 700,
            fontSize: '0.9rem',
            textDecoration: 'none',
            letterSpacing: '0.01em',
          } as React.CSSProperties}
        >
          in LinkedIn
        </a>

        {/* Resume Download */}
        <a
          href="/resume.pdf"
          download
          className="fill-btn"
          style={{
            ['--fill-color' as string]: 'var(--p-accent)',
            padding: '0.75rem 1.75rem',
            borderRadius: '999px',
            border: '1px solid var(--p-text)',
            background: 'transparent',
            color: 'var(--p-text)',
            fontWeight: 700,
            fontSize: '0.9rem',
            textDecoration: 'none',
            letterSpacing: '0.01em',
          } as React.CSSProperties}
        >
          ↓ Resume
        </a>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.4, delay: 0.55 }}
        style={{ fontSize: '0.82rem', color: 'var(--p-muted)' }}
      >
        Or reach me directly at{' '}
        <a
          href="mailto:abineshvas@gmail.com"
          style={{ color: 'var(--p-accent)', textDecoration: 'none', fontWeight: 600 }}
        >
          abineshvas@gmail.com
        </a>
      </motion.p>

      <GitHubStrip />
    </section>
  )
}
