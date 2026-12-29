'use client'

import type { CSSProperties, ReactNode } from 'react'
import { useMagnetic } from '@/components/shared/useMagnetic'

/**
 * Wraps children in a magnetic element (drifts toward the cursor, springs
 * back on leave). Use `block` for full-width items like cards.
 */
export default function Magnetic({
  children,
  strength = 0.25,
  block = false,
  style,
}: {
  children: ReactNode
  strength?: number
  block?: boolean
  style?: CSSProperties
}) {
  const ref = useMagnetic<HTMLSpanElement>(strength)
  return (
    <span
      ref={ref}
      style={{ display: block ? 'block' : 'inline-flex', willChange: 'transform', ...style }}
    >
      {children}
    </span>
  )
}
