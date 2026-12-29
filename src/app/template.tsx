'use client'

import { motion, useReducedMotion } from 'framer-motion'

// Next.js re-mounts template.tsx on every navigation, so this gives each
// route a subtle "rise in" reveal as the transition cover lifts away.
export default function Template({ children }: { children: React.ReactNode }) {
  const reduceMotion = useReducedMotion()

  if (reduceMotion) return <>{children}</>

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
    >
      {children}
    </motion.div>
  )
}
