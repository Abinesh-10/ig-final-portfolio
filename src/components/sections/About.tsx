'use client'

import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'

// ── Animated counter ─────────────────────────────────────────
function Counter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })
  const [val, setVal] = useState(0)

  useEffect(() => {
    if (!inView) return
    let start = 0
    const step = Math.ceil(target / 40)
    const timer = setInterval(() => {
      start += step
      if (start >= target) {
        setVal(target)
        clearInterval(timer)
      } else {
        setVal(start)
      }
    }, 35)
    return () => clearInterval(timer)
  }, [inView, target])

  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  )
}

// ── Certification badge ───────────────────────────────────────
function CertBadge({ org, name, color }: { org: string; name: string; color: string }) {
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.4rem',
        padding: '0.3rem 0.8rem 0.3rem 0.5rem',
        borderRadius: '999px',
        border: '1px solid var(--p-faint)',
        background: 'var(--p-faint)',
        whiteSpace: 'nowrap',
        fontSize: '0.75rem',
        fontWeight: 600,
        color: 'var(--p-text)',
      }}
    >
      <span
        style={{
          width: '22px',
          height: '22px',
          borderRadius: '50%',
          background: color,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '0.6rem',
          color: '#fff',
          fontWeight: 700,
          flexShrink: 0,
        }}
      >
        {org[0]}
      </span>
      {name}
    </span>
  )
}

const CERTS = [
  { org: 'IBM', name: 'IBM Cybersecurity Analyst', color: '#006699' },
  { org: 'Cisco', name: 'Cisco Networking', color: '#1BA0D7' },
  { org: 'Google', name: 'Google Cloud', color: '#4285F4' },
  { org: 'Deloitte', name: 'Deloitte Cyber Simulation', color: '#86BC25' },
  { org: 'Mastercard', name: 'Mastercard Cybersecurity', color: '#EB001B' },
  { org: 'Postman', name: 'Postman Student Expert', color: '#FF6C37' },
  { org: 'Microsoft', name: 'Azure Fundamentals', color: '#0078D4' },
  { org: 'AWS', name: 'AWS Cloud Practitioner', color: '#FF9900' },
  { org: 'Meta', name: 'Meta Front-End Dev', color: '#0668E1' },
  { org: 'Coursera', name: 'Data Science Professional', color: '#2A73CC' },
  { org: 'EC-Council', name: 'EHE Essentials', color: '#C8202A' },
  { org: 'Palo Alto', name: 'Cybersecurity Fundamentals', color: '#FA582D' },
  { org: 'CompTIA', name: 'CompTIA Security+', color: '#C8202A' },
  { org: 'Accenture', name: 'Tech Virtual Experience', color: '#A100FF' },
  { org: 'NPTEL', name: 'Cloud Computing', color: '#27b7a5' },
]

// ── Avatar (same as Hero) ─────────────────────────────────────
function AvatarSVG() {
  return (
    <svg
      viewBox="0 0 200 240"
      width="140"
      height="168"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Abinesh M avatar illustration"
      style={{ display: 'block' }}
    >
      <rect x="40" y="155" width="120" height="85" rx="20" fill="var(--p-text)" />
      <path d="M80 155 L100 185 L120 155" fill="none" stroke="var(--p-accent)" strokeWidth="3" strokeLinejoin="round" />
      <rect x="55" y="60" width="90" height="100" rx="30" fill="var(--p-text)" />
      <rect x="62" y="100" width="30" height="18" rx="5" fill="none" stroke="var(--p-accent)" strokeWidth="2.5" />
      <rect x="108" y="100" width="30" height="18" rx="5" fill="none" stroke="var(--p-accent)" strokeWidth="2.5" />
      <line x1="92" y1="109" x2="108" y2="109" stroke="var(--p-accent)" strokeWidth="2" />
      <path d="M97 118 Q100 124 103 118" fill="none" stroke="var(--p-muted)" strokeWidth="1.5" />
      <path d="M90 132 Q100 140 110 132" fill="none" stroke="var(--p-muted)" strokeWidth="2" strokeLinecap="round" />
      <path d="M55 80 Q55 55 100 55 Q145 55 145 80 L145 72 Q130 42 100 42 Q70 42 55 72 Z" fill="var(--p-text)" />
    </svg>
  )
}

const STATS = [
  { value: 4, suffix: '+', label: 'Hackathon wins' },
  { value: 2, suffix: '', label: 'Degrees in parallel' },
  { value: 15, suffix: '+', label: 'Certifications & badges' },
  { value: 4, suffix: '', label: 'Products built & shipped' },
]

export default function About() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      ref={ref}
      id="studio"
      data-nav-label="Studio"
      style={{
        padding: 'clamp(4rem, 8vw, 7rem) clamp(1.5rem, 5vw, 4rem)',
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
          marginBottom: '2.5rem',
        }}
      >
        03 — Studio
      </motion.p>

      {/* ── A. Stats row ── */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
          gap: '1.5rem',
          marginBottom: '4rem',
        }}
      >
        {STATS.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.45, delay: 0.1 + i * 0.08 }}
            style={{
              background: 'var(--p-faint)',
              borderRadius: '1rem',
              padding: '1.5rem',
              border: '1px solid var(--p-faint)',
            }}
          >
            <p
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '2.5rem',
                fontWeight: 700,
                color: 'var(--p-accent)',
                lineHeight: 1,
                marginBottom: '0.4rem',
              }}
            >
              <Counter target={stat.value} suffix={stat.suffix} />
            </p>
            <p style={{ fontSize: '0.8rem', color: 'var(--p-muted)', fontWeight: 500 }}>
              {stat.label}
            </p>
          </motion.div>
        ))}
      </div>

      {/* ── B. About grid ── */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 320px), 1fr))',
          gap: '3rem',
          marginBottom: '4rem',
          alignItems: 'start',
        }}
      >
        {/* Left: Bio */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.2 }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '1.5rem' }}>
            <div
              style={{
                background: 'var(--p-faint)',
                borderRadius: '1rem',
                padding: '0.5rem',
                border: '1px solid var(--p-faint)',
              }}
            >
              <AvatarSVG />
            </div>
          </div>
          <h2
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(1.6rem, 3.5vw, 2.4rem)',
              fontWeight: 700,
              color: 'var(--p-text)',
              marginBottom: '1rem',
              letterSpacing: '-0.02em',
            }}
          >
            Studio
          </h2>
          <p
            style={{
              fontSize: '0.92rem',
              color: 'var(--p-muted)',
              lineHeight: 1.75,
              marginBottom: '1rem',
            }}
          >
            I&apos;m Abinesh M — a dual-degree engineer studying BSc in Data Science at{' '}
            <strong style={{ color: 'var(--p-text)' }}>IIT Madras</strong> and BTech in Computer Science at{' '}
            <strong style={{ color: 'var(--p-text)' }}>SIMATS</strong>. I build products at the intersection of full-stack engineering, AI, and cybersecurity.
          </p>
          <p
            style={{
              fontSize: '0.92rem',
              color: 'var(--p-muted)',
              lineHeight: 1.75,
            }}
          >
            I&apos;ve shipped offline-first Android apps and AI-driven security tools, and won national-level hackathons along the way — work that rewards both technical depth and speed of execution.
          </p>
        </motion.div>

        {/* Right: Facts */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.3 }}
          style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
        >
          {/* Education */}
          <div>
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
              Education
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {[
                {
                  school: 'IIT Madras',
                  degree: 'BSc in Data Science & Applications',
                  year: '2023 – Present',
                },
                {
                  school: 'SIMATS',
                  degree: 'BTech in Computer Science & Engineering',
                  year: '2023 – 2027',
                },
              ].map((edu) => (
                <div
                  key={edu.school}
                  style={{
                    padding: '1rem',
                    borderRadius: '0.75rem',
                    background: 'var(--p-faint)',
                    border: '1px solid var(--p-faint)',
                  }}
                >
                  <p
                    style={{
                      fontFamily: 'var(--font-heading)',
                      fontWeight: 700,
                      fontSize: '0.95rem',
                      color: 'var(--p-text)',
                      marginBottom: '0.2rem',
                    }}
                  >
                    {edu.school}
                  </p>
                  <p style={{ fontSize: '0.8rem', color: 'var(--p-muted)' }}>{edu.degree}</p>
                  <p style={{ fontSize: '0.72rem', color: 'var(--p-accent)', marginTop: '0.25rem' }}>
                    {edu.year}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Experience */}
          <div>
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
              Experience
            </p>
            <div
              style={{
                padding: '1rem',
                borderRadius: '0.75rem',
                background: 'var(--p-faint)',
                border: '1px solid var(--p-faint)',
              }}
            >
              <p
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontWeight: 700,
                  fontSize: '0.95rem',
                  color: 'var(--p-text)',
                  marginBottom: '0.2rem',
                }}
              >
                Cyber Security Intern
              </p>
              <p style={{ fontSize: '0.8rem', color: 'var(--p-muted)' }}>
                VDT Edu Tantra
              </p>
              <p style={{ fontSize: '0.72rem', color: 'var(--p-accent)', marginTop: '0.25rem' }}>
                Feb 2025 – Apr 2025
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* ── C. Certifications ── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.4 }}
        style={{ marginBottom: '3.5rem' }}
      >
        <p
          style={{
            fontSize: '0.68rem',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            color: 'var(--p-accent)',
            fontWeight: 700,
            marginBottom: '1rem',
          }}
        >
          Credentials & Badges
        </p>
        <div
          style={{
            overflowX: 'auto',
            display: 'flex',
            gap: '0.6rem',
            paddingBottom: '0.75rem',
            scrollbarWidth: 'thin',
          }}
        >
          {CERTS.map((cert) => (
            <CertBadge
              key={cert.name}
              org={cert.org}
              name={cert.name}
              color={cert.color}
            />
          ))}
        </div>
      </motion.div>

      {/* ── D. Beyond the Screen ── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        <p
          style={{
            fontSize: '0.68rem',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            color: 'var(--p-accent)',
            fontWeight: 700,
            marginBottom: '1rem',
          }}
        >
          Beyond the Screen
        </p>

        <div
          style={{
            display: 'flex',
            gap: '1.25rem',
            alignItems: 'center',
            padding: '1.25rem 1.5rem',
            borderRadius: '1rem',
            background: 'var(--p-faint)',
            border: '1px solid var(--p-faint)',
            maxWidth: '480px',
          }}
        >
          <span style={{ fontSize: '2rem' }}>🏸</span>
          <div>
            <p
              style={{
                fontFamily: 'var(--font-heading)',
                fontWeight: 700,
                fontSize: '1rem',
                color: 'var(--p-text)',
                marginBottom: '0.25rem',
              }}
            >
              Badminton
            </p>
            <p style={{ fontSize: '0.8rem', color: 'var(--p-muted)', lineHeight: 1.5 }}>
              CM Trophy Winner · South Zone National Representative
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
