'use client'

import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiPostgresql,
  SiDocker,
  SiGit,
  SiPython,
  SiAnthropic,
  SiGooglegemini,
  SiFirebase,
  SiExpo,
  SiPrisma,
  SiFigma,
  SiLinux,
} from 'react-icons/si'
import LogoLoop from '@/components/shared/LogoLoop'

// Section background — keep the fade edges matching it so the loop blends in.
const SECTION_BG = '#08111A'

const ROW_1 = [
  { node: <SiReact />, title: 'React', href: 'https://react.dev' },
  { node: <SiNextdotjs />, title: 'Next.js', href: 'https://nextjs.org' },
  { node: <SiTypescript />, title: 'TypeScript', href: 'https://www.typescriptlang.org' },
  { node: <SiTailwindcss />, title: 'Tailwind CSS', href: 'https://tailwindcss.com' },
  { node: <SiNodedotjs />, title: 'Node.js', href: 'https://nodejs.org' },
  { node: <SiExpress />, title: 'Express', href: 'https://expressjs.com' },
  { node: <SiMongodb />, title: 'MongoDB', href: 'https://www.mongodb.com' },
  { node: <SiPostgresql />, title: 'PostgreSQL', href: 'https://www.postgresql.org' },
  { node: <SiDocker />, title: 'Docker', href: 'https://www.docker.com' },
  { node: <SiGit />, title: 'Git', href: 'https://git-scm.com' },
]

const ROW_2 = [
  { node: <SiPython />, title: 'Python', href: 'https://www.python.org' },
  { node: <SiAnthropic />, title: 'Anthropic', href: 'https://www.anthropic.com' },
  { node: <SiGooglegemini />, title: 'Google Gemini', href: 'https://gemini.google.com' },
  { node: <SiFirebase />, title: 'Firebase', href: 'https://firebase.google.com' },
  { node: <SiExpo />, title: 'Expo', href: 'https://expo.dev' },
  { node: <SiPrisma />, title: 'Prisma', href: 'https://www.prisma.io' },
  { node: <SiFigma />, title: 'Figma', href: 'https://www.figma.com' },
  { node: <SiLinux />, title: 'Linux', href: 'https://www.linux.org' },
]

export default function TechStack() {
  return (
    <section
      id="techstack"
      data-nav-label="Stack"
      style={{
        padding: 'clamp(2.5rem, 4.5vw, 4rem) 0',
        background: SECTION_BG,
        overflow: 'hidden',
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: '0 clamp(1.5rem, 5vw, 4rem)',
          marginBottom: '2rem',
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem',
        }}
      >
        <div>
          <p
            style={{
              fontSize: '0.72rem',
              fontWeight: 700,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: '#27b7a5',
              marginBottom: '0.5rem',
            }}
          >
            Tech Stack
          </p>
          <h2
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(1.6rem, 3.5vw, 2.6rem)',
              fontWeight: 700,
              color: '#F0F6F8',
              letterSpacing: '-0.02em',
              lineHeight: 1.1,
            }}
          >
            What I build{' '}
            <span style={{ fontWeight: 300, color: 'rgba(240,246,248,0.42)' }}>with</span>
          </h2>
        </div>
        <p style={{ fontSize: '0.82rem', color: 'rgba(240,246,248,0.4)', maxWidth: '280px', lineHeight: 1.6 }}>
          Full-stack, AI, mobile &amp; security — across every layer of the stack.
        </p>
      </div>

      {/* Two infinite LogoLoop rows, scrolling in opposite directions */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '2.5rem',
          // Monochrome light icons inherit this via currentColor
          color: 'rgba(240,246,248,0.82)',
        }}
      >
        <div style={{ position: 'relative', height: '64px' }}>
          <LogoLoop
            logos={ROW_1}
            speed={60}
            direction="left"
            logoHeight={40}
            gap={64}
            hoverSpeed={0}
            scaleOnHover
            fadeOut
            fadeOutColor={SECTION_BG}
            ariaLabel="Frontend and backend technologies"
          />
        </div>
        <div style={{ position: 'relative', height: '64px' }}>
          <LogoLoop
            logos={ROW_2}
            speed={60}
            direction="right"
            logoHeight={40}
            gap={64}
            hoverSpeed={0}
            scaleOnHover
            fadeOut
            fadeOutColor={SECTION_BG}
            ariaLabel="AI, mobile and tooling technologies"
          />
        </div>
      </div>
    </section>
  )
}
