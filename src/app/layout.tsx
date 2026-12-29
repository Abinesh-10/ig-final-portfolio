import type { Metadata, Viewport } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import './globals.css'
import { Providers } from '@/components/providers'
import { PageTransition } from '@/components/shared/PageTransition'
import Navigation from '@/components/layout/Navigation'
import Footer from '@/components/layout/Footer'
import Grain from '@/components/shared/Grain'
import ScrollProgress from '@/components/shared/ScrollProgress'
import AudioPlayer from '@/components/shared/AudioPlayer'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Abinesh M — Software Engineer',
  description:
    'Dual-degree engineer at IIT Madras & SIMATS. Full-stack, AI & Cybersecurity. 4+ hackathon wins.',
  keywords: [
    'Abinesh M',
    'Software Engineer',
    'Full Stack',
    'AI',
    'Cybersecurity',
    'IIT Madras',
    'SIMATS',
    'React',
    'Next.js',
    'Portfolio',
  ],
  authors: [{ name: 'Abinesh M', url: 'https://linkedin.com/in/abinesh-m10' }],
  creator: 'Abinesh M',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    title: 'Abinesh M — Software Engineer',
    description:
      'Dual-degree engineer at IIT Madras & SIMATS. Full-stack, AI & Cybersecurity. 4+ hackathon wins.',
    siteName: 'Abinesh M Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Abinesh M — Software Engineer',
    description:
      'Dual-degree engineer at IIT Madras & SIMATS. Full-stack, AI & Cybersecurity. 4+ hackathon wins.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  themeColor: '#F0F6F8',
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Abinesh M',
  jobTitle: 'Software Engineer',
  description:
    'Dual-degree engineer at IIT Madras & SIMATS. Full-stack, AI & Cybersecurity. 4+ hackathon wins.',
  url: 'https://abinesh.dev',
  sameAs: [
    'https://linkedin.com/in/abinesh-m10',
    'https://github.com/Abinesh-10',
  ],
  knowsAbout: [
    'React',
    'Next.js',
    'TypeScript',
    'Node.js',
    'AI Engineering',
    'Cybersecurity',
    'React Native',
  ],
  alumniOf: [
    { '@type': 'CollegeOrUniversity', name: 'IIT Madras' },
    { '@type': 'CollegeOrUniversity', name: 'SIMATS' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${spaceGrotesk.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="overflow-x-hidden antialiased" style={{ background: 'var(--p-bg)', color: 'var(--p-text)' }}>
        <Providers>
          <PageTransition>
            <Navigation />
            <Grain />
            <ScrollProgress />
            <AudioPlayer />
            {children}
            <Footer />
          </PageTransition>
        </Providers>
      </body>
    </html>
  )
}
