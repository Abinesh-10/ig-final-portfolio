export interface Project {
  id: string
  title: string
  tags: string[]
  accent: string
  year: string
  tagline: string
  description: string
  hoverImages: string[]
  image: string
  link: string
  // ── Detail-page fields (optional) ──────────────────────────────
  role?: string
  features?: string[]
  stack?: string[]
  gallery?: string[]
  github?: string
  demo?: string
}

export const PROJECTS: Project[] = [
  {
    id: 'elleye',
    title: 'Elleye Alert',
    tags: ['AI', 'Mobile', 'Security'],
    accent: '#0E9A89',
    year: '2025',
    tagline: 'Maritime Safety · Android · Offline-first',
    description:
      'Offline-capable Android app enforcing <strong data-hover="true">India–Sri Lanka maritime boundaries</strong> with real-time GPS, Tamil-first alerts and offline map tiles — zero network needed.',
    hoverImages: ['/projects/elleye.svg', '/projects/elleye.svg', '/projects/elleye.svg'],
    image: '/projects/elleye.svg',
    link: '#',
    role: 'Solo build · Android · Full-stack', // TODO: confirm role/team
    features: [
      'Enforces the India–Sri Lanka maritime boundary with live GPS geofencing',
      'Fully offline-first — bundled map tiles, zero network dependency at sea',
      'Tamil-first alerts with haptic + audio warnings near the border',
      'Battery-aware background location tracking for long voyages',
    ], // TODO: refine to real feature set
    stack: ['Kotlin', 'Android SDK', 'Offline Maps', 'GPS / Geofencing'], // TODO: confirm stack
    gallery: ['/projects/elleye.svg', '/projects/elleye.svg', '/projects/elleye.svg'], // TODO: real screenshots
    github: '#', // TODO: real GitHub repo URL
    demo: '#', // TODO: real demo / APK link
  },
  {
    id: 'sentinel',
    title: 'Sentinel',
    tags: ['AI', 'Security', 'Web'],
    accent: '#8A9C00',
    year: '2025',
    tagline: 'AI · Security Operations · Node.js',
    description:
      'Multi-provider <strong data-hover="true">LLM triage assistant</strong> (Claude, Groq, Gemini) that classifies and prioritizes security alerts in real time over a streaming Express backend.',
    hoverImages: ['/projects/sentinel.svg', '/projects/sentinel.svg', '/projects/sentinel.svg'],
    image: '/projects/sentinel.svg',
    link: '#',
    role: 'Solo build · Full-stack · AI', // TODO: confirm role/team
    features: [
      'Routes alerts across multiple LLM providers (Claude, Groq, Gemini)',
      'Streams triage results in real time over an Express backend',
      'Classifies and prioritises noisy SOC alert queues automatically',
      'Provider fallback so a single outage never blocks triage',
    ], // TODO: refine to real feature set
    stack: ['Node.js', 'Express', 'Claude API', 'Groq', 'Gemini', 'SSE Streaming'], // TODO: confirm stack
    gallery: ['/projects/sentinel.svg', '/projects/sentinel.svg', '/projects/sentinel.svg'], // TODO: real screenshots
    github: '#', // TODO: real GitHub repo URL
    demo: '#', // TODO: real live demo link
  },
  {
    id: 'deepfake',
    title: 'Deepfake Detector',
    tags: ['AI', 'Web', 'Security'],
    accent: '#D4549A',
    year: '2025',
    tagline: 'Media Forensics · Web · Client-side',
    description:
      'Client-side forensics engine running real <strong data-hover="true">FFT frequency analysis</strong>, Error Level Analysis and Laplacian sharpness scoring — no mock data, all live.',
    hoverImages: ['/projects/deepfake.svg', '/projects/deepfake.svg', '/projects/deepfake.svg'],
    image: '/projects/deepfake.svg',
    link: '#',
    role: 'Solo build · Web · Forensics', // TODO: confirm role/team
    features: [
      'Runs real FFT frequency analysis fully client-side — no uploads',
      'Error Level Analysis (ELA) to surface manipulated regions',
      'Laplacian sharpness scoring to flag synthetic artefacts',
      'Live results on real media — no mock data or canned demos',
    ], // TODO: refine to real feature set
    stack: ['JavaScript', 'Canvas API', 'Web Workers', 'FFT / ELA'], // TODO: confirm stack
    gallery: ['/projects/deepfake.svg', '/projects/deepfake.svg', '/projects/deepfake.svg'], // TODO: real screenshots
    github: '#', // TODO: real GitHub repo URL
    demo: '#', // TODO: real live demo link
  },
  {
    id: 'studex',
    title: 'Studex',
    tags: ['Mobile', 'Web'],
    accent: '#E04E1F',
    year: '2024',
    tagline: 'Education · React Native · Expo',
    description:
      'A <strong data-hover="true">student companion app</strong> built with React Native and Expo — schedules, study tools and campus life in one clean Android experience.',
    hoverImages: ['/projects/studex.svg', '/projects/studex.svg', '/projects/studex.svg'],
    image: '/projects/studex.svg',
    link: '#',
    role: 'Solo build · Mobile', // TODO: confirm role/team
    features: [
      'Unified schedule, study tools and campus life in one Android app',
      'Built with React Native + Expo for fast iteration',
      'Clean, distraction-free student-first interface',
      'Offline-friendly access to timetables and notes',
    ], // TODO: refine to real feature set
    stack: ['React Native', 'Expo', 'TypeScript', 'Firebase'], // TODO: confirm stack
    gallery: ['/projects/studex.svg', '/projects/studex.svg', '/projects/studex.svg'], // TODO: real screenshots
    github: '#', // TODO: real GitHub repo URL
    demo: '#', // TODO: real demo / APK link
  },
]

export const ALL_TAGS = ['All', 'AI', 'Security', 'Mobile', 'Web'] as const
export type TagFilter = (typeof ALL_TAGS)[number]
