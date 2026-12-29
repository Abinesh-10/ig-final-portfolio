import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PROJECTS } from '@/data/projects'
import TransitionLink from '@/components/shared/TransitionLink'

const stripTags = (html: string) => html.replace(/<[^>]+>/g, '')

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.id }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const project = PROJECTS.find((p) => p.id === slug)
  if (!project) return { title: 'Work — Abinesh M' }
  const desc = stripTags(project.description)
  return {
    title: `${project.title} — Abinesh M`,
    description: desc,
    openGraph: { title: `${project.title} — Abinesh M`, description: desc },
  }
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const index = PROJECTS.findIndex((p) => p.id === slug)
  if (index === -1) notFound()

  const project = PROJECTS[index]
  const next = PROJECTS[(index + 1) % PROJECTS.length]
  const hasGithub = project.github && project.github !== '#'
  const hasDemo = project.demo && project.demo !== '#'

  return (
    <main
      style={{
        minHeight: '100dvh',
        background: 'var(--p-bg)',
        padding: 'clamp(7rem, 13vw, 9.5rem) clamp(1.5rem, 5vw, 4rem) clamp(4rem, 8vw, 6rem)',
      }}
    >
      {/* Back */}
      <TransitionLink
        href="/work"
        data-cursor
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.5rem',
          fontSize: '0.85rem',
          fontWeight: 600,
          color: 'var(--p-muted)',
          textDecoration: 'none',
          marginBottom: '2.5rem',
        }}
      >
        <span aria-hidden>←</span> All work
      </TransitionLink>

      {/* Title block */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem 1.5rem', alignItems: 'center', marginBottom: '0.75rem' }}>
        <span style={{ fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.08em', color: project.accent }}>
          {project.year}
        </span>
        {project.role && (
          <span style={{ fontSize: '0.78rem', color: 'var(--p-muted)' }}>{project.role}</span>
        )}
      </div>
      <h1
        style={{
          fontFamily: 'var(--font-heading)',
          fontSize: 'clamp(2.6rem, 9vw, 6rem)',
          fontWeight: 700,
          lineHeight: 1.0,
          letterSpacing: '-0.03em',
          color: 'var(--p-text)',
          marginBottom: '1rem',
        }}
      >
        {project.title}
      </h1>
      <p style={{ fontSize: '1rem', color: 'var(--p-muted)', letterSpacing: '0.04em', marginBottom: '2.5rem' }}>
        {project.tagline}
      </p>

      {/* Hero visual */}
      <div
        style={{
          height: 'clamp(220px, 42vw, 460px)',
          borderRadius: '1.5rem',
          background: `linear-gradient(135deg, ${project.accent}15, ${project.accent}33)`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '3rem',
          marginBottom: '3.5rem',
          border: `1px solid ${project.accent}22`,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.image}
          alt={project.title}
          style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }}
        />
      </div>

      {/* Overview + meta */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
          gap: '3rem',
          marginBottom: '3.5rem',
          alignItems: 'start',
        }}
      >
        {/* Left: overview + features */}
        <div style={{ gridColumn: 'span 2', minWidth: 0 }}>
          <h2
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '0.72rem',
              fontWeight: 700,
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: 'var(--p-accent)',
              marginBottom: '1rem',
            }}
          >
            Overview
          </h2>
          <p
            style={{ fontSize: '1.05rem', color: 'var(--p-text)', lineHeight: 1.75, marginBottom: '2.5rem' }}
            dangerouslySetInnerHTML={{ __html: project.description }}
          />

          {project.features && project.features.length > 0 && (
            <>
              <h2
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  color: 'var(--p-accent)',
                  marginBottom: '1rem',
                }}
              >
                Key Features
              </h2>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {project.features.map((feature) => (
                  <li key={feature} style={{ display: 'flex', gap: '0.75rem', fontSize: '0.95rem', color: 'var(--p-muted)', lineHeight: 1.6 }}>
                    <span style={{ color: project.accent, flexShrink: 0 }}>✦</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>

        {/* Right: meta panel */}
        <aside
          style={{
            background: 'var(--p-faint)',
            border: '1px solid var(--p-faint)',
            borderRadius: '1.25rem',
            padding: '1.75rem',
            position: 'sticky',
            top: '6rem',
          }}
        >
          <p style={{ fontSize: '0.68rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--p-muted)', fontWeight: 700, marginBottom: '0.75rem' }}>
            Tech Stack
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.75rem' }}>
            {(project.stack ?? project.tags).map((tech) => (
              <span
                key={tech}
                style={{
                  fontSize: '0.72rem',
                  fontWeight: 600,
                  padding: '0.3rem 0.7rem',
                  borderRadius: '999px',
                  background: `${project.accent}18`,
                  color: project.accent,
                }}
              >
                {tech}
              </span>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
            {/* TODO: replace project.github / project.demo with real URLs in src/data/projects.ts */}
            <a
              href={hasGithub ? project.github : undefined}
              target={hasGithub ? '_blank' : undefined}
              rel={hasGithub ? 'noopener noreferrer' : undefined}
              data-cursor={hasGithub ? '' : undefined}
              aria-disabled={!hasGithub}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0.7rem 1rem',
                borderRadius: '0.75rem',
                background: 'var(--p-bg)',
                color: hasGithub ? 'var(--p-text)' : 'var(--p-muted)',
                fontSize: '0.85rem',
                fontWeight: 600,
                textDecoration: 'none',
                opacity: hasGithub ? 1 : 0.5,
                pointerEvents: hasGithub ? 'auto' : 'none',
              }}
            >
              GitHub <span aria-hidden>↗</span>
            </a>
            <a
              href={hasDemo ? project.demo : undefined}
              target={hasDemo ? '_blank' : undefined}
              rel={hasDemo ? 'noopener noreferrer' : undefined}
              data-cursor={hasDemo ? '' : undefined}
              aria-disabled={!hasDemo}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0.7rem 1rem',
                borderRadius: '0.75rem',
                background: hasDemo ? 'var(--p-accent)' : 'var(--p-bg)',
                color: hasDemo ? '#0C1016' : 'var(--p-muted)',
                fontSize: '0.85rem',
                fontWeight: 700,
                textDecoration: 'none',
                opacity: hasDemo ? 1 : 0.5,
                pointerEvents: hasDemo ? 'auto' : 'none',
              }}
            >
              Live demo <span aria-hidden>↗</span>
            </a>
          </div>
        </aside>
      </div>

      {/* Gallery */}
      {project.gallery && project.gallery.length > 0 && (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))',
            gap: '1.25rem',
            marginBottom: '3.5rem',
          }}
        >
          {/* TODO: swap these placeholder SVGs for real screenshots */}
          {project.gallery.map((src, i) => (
            <div
              key={`${src}-${i}`}
              style={{
                height: '220px',
                borderRadius: '1rem',
                background: `linear-gradient(135deg, ${project.accent}12, ${project.accent}28)`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '1.5rem',
                border: '1px solid var(--p-faint)',
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt={`${project.title} screenshot ${i + 1}`} style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }} />
            </div>
          ))}
        </div>
      )}

      {/* Next project */}
      <TransitionLink
        href={`/work/${next.id}`}
        data-cursor
        data-cursor-label="Next →"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1.5rem',
          padding: 'clamp(1.5rem, 4vw, 2.5rem)',
          borderRadius: '1.25rem',
          background: 'var(--p-faint)',
          border: '1px solid var(--p-faint)',
          borderTop: `3px solid ${next.accent}`,
          textDecoration: 'none',
        }}
      >
        <div>
          <p style={{ fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--p-muted)', fontWeight: 700, marginBottom: '0.4rem' }}>
            Next project
          </p>
          <p style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.5rem, 4vw, 2.2rem)', fontWeight: 700, color: 'var(--p-text)', letterSpacing: '-0.02em' }}>
            {next.title}
          </p>
        </div>
        <span style={{ fontSize: '1.6rem', color: next.accent }} aria-hidden>→</span>
      </TransitionLink>
    </main>
  )
}
