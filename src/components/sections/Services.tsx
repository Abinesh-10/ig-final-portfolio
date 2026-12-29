'use client'

import { createRef, useRef } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'

interface Service {
  titleTop: string
  titleBottom: string
  description: string
  tags: string[]
  bg: string
}

const SERVICES: Service[] = [
  {
    titleTop: 'Full-Stack',
    titleBottom: 'Development',
    description:
      'Responsive frontends, resilient APIs, and automated CI/CD — engineered end to end with the standards of a production team.',
    tags: ['React.js', 'Next.js', 'Node.js', 'Firebase', 'REST APIs', 'Docker'],
    bg: '#0E1116',
  },
  {
    titleTop: 'AI',
    titleBottom: 'Engineering',
    description:
      'Practical AI systems with measurable impact — like Sentinel, a multi-provider LLM assistant that triages and prioritises noisy SOC alert queues in real time.',
    tags: ['LLM Integration', 'Claude · Groq · Gemini', 'Streaming', 'Prompt Design'],
    bg: '#161C26',
  },
  {
    titleTop: 'Cyber',
    titleBottom: 'Security',
    description:
      'Security designed in from the start — from media-forensics engines to alert-triage tooling, grounded in IBM, Cisco, Deloitte, and Mastercard training programs.',
    tags: ['SOC Tooling', 'Media Forensics', 'Networking', 'IBM & Cisco Certified'],
    bg: '#232B38',
  },
  {
    titleTop: 'Data',
    titleBottom: 'Science',
    description:
      'A BS in Data Science at IIT Madras — the statistical and data-engineering foundations behind every product decision I make.',
    tags: ['Python', 'SQL', 'Big Data', 'Data Warehousing'],
    bg: '#313B4A',
  },
]

function StackCard({
  service,
  index,
  selfRef,
  nextRef,
  isLast,
}: {
  service: Service
  index: number
  selfRef: React.RefObject<HTMLElement | null>
  nextRef: React.RefObject<HTMLElement | null>
  isLast: boolean
}) {
  // As the NEXT card rises and covers this one, shrink it slightly —
  // the layered "deck" depth from the original portfolio.
  const { scrollYProgress } = useScroll({
    target: nextRef,
    offset: ['start end', 'start 20%'],
  })
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.95])

  return (
    <motion.article
      ref={selfRef}
      style={{
        position: 'sticky',
        top: `calc(5.5rem + ${index} * 1.1rem)`,
        scale: isLast ? 1 : scale,
        transformOrigin: 'center top',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: '3rem',
        minHeight: 'min(78vh, 700px)',
        padding: 'clamp(1.75rem, 4.5vw, 3.75rem)',
        borderRadius: 'clamp(1.5rem, 3vw, 2.5rem)',
        background: service.bg,
        color: '#F0F6F8',
        willChange: 'transform',
        boxShadow: '0 -8px 40px rgba(0,0,0,0.25)',
      }}
    >
      <h3
        style={{
          fontFamily: 'var(--font-heading)',
          fontWeight: 600,
          fontSize: 'clamp(2.6rem, 7.5vw, 5.5rem)',
          lineHeight: 1.02,
          letterSpacing: '-0.015em',
        }}
      >
        {service.titleTop}
        <br />
        <span style={{ color: 'rgba(240, 246, 248, 0.42)' }}>{service.titleBottom}</span>
      </h3>

      <div>
        <ul
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.6rem',
            marginBottom: '1.75rem',
            listStyle: 'none',
            padding: 0,
          }}
        >
          {service.tags.map((tag) => (
            <li
              key={tag}
              style={{
                fontSize: '0.85rem',
                letterSpacing: '0.02em',
                padding: '0.5rem 1.15rem',
                borderRadius: '999px',
                background: 'rgba(240, 246, 248, 0.09)',
                color: 'rgba(240, 246, 248, 0.85)',
              }}
            >
              {tag}
            </li>
          ))}
        </ul>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', maxWidth: '62ch' }}>
          <span style={{ fontSize: '1.5rem', lineHeight: 1.2, color: '#27b7a5', flexShrink: 0 }}>✻</span>
          <p
            style={{
              color: 'rgba(240, 246, 248, 0.8)',
              fontSize: 'clamp(1rem, 1.6vw, 1.25rem)',
              lineHeight: 1.55,
            }}
          >
            {service.description}
          </p>
        </div>
      </div>
    </motion.article>
  )
}

export default function Services() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  // Stable ref per card so each can watch the next one's scroll position.
  const cardRefs = useRef(SERVICES.map(() => createRef<HTMLElement>())).current

  return (
    <section
      ref={ref}
      id="services"
      data-nav-label="Services"
      style={{
        padding: 'clamp(3rem, 5.5vw, 4.5rem) clamp(1.5rem, 5vw, 4rem)',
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
        02 — What I Do
      </motion.p>

      {/* Intro */}
      <div style={{ overflow: 'hidden', marginBottom: '3rem' }}>
        <motion.h2
          initial={{ y: '110%' }}
          animate={inView ? { y: 0 } : {}}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(1.6rem, 4vw, 2.8rem)',
            fontWeight: 700,
            color: 'var(--p-text)',
            maxWidth: '600px',
            lineHeight: 1.15,
            letterSpacing: '-0.02em',
          }}
        >
          Four disciplines.{' '}
          <span style={{ fontWeight: 300, color: 'var(--p-muted)' }}>One engineer.</span>
        </motion.h2>
      </div>

      {/* Sticky scroll stack — covered cards shrink as the next rises over them */}
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        {SERVICES.map((service, i) => (
          <StackCard
            key={service.titleTop}
            service={service}
            index={i}
            selfRef={cardRefs[i]}
            nextRef={cardRefs[Math.min(i + 1, SERVICES.length - 1)]}
            isLast={i === SERVICES.length - 1}
          />
        ))}
      </div>
    </section>
  )
}
