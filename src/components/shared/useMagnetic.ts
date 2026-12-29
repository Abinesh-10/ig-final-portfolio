'use client'

import { useEffect, useRef } from 'react'

/**
 * Magnetic hover — the element drifts toward the cursor while hovered and
 * springs back on leave. Mirrors sohub's `data-magnetic` buttons.
 *
 * Attach the returned ref to a wrapper element (keep inner scale/hover
 * transforms on a child so they don't fight this translate).
 */
export function useMagnetic<T extends HTMLElement>(strength = 0.3) {
  const ref = useRef<T>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(pointer: coarse)').matches) return

    const onEnter = () => {
      el.style.transition = 'transform 0.12s ease-out'
    }
    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect()
      const dx = (e.clientX - (r.left + r.width / 2)) * strength
      const dy = (e.clientY - (r.top + r.height / 2)) * strength
      el.style.transform = `translate(${dx}px, ${dy}px)`
    }
    const onLeave = () => {
      el.style.transition = 'transform 0.6s cubic-bezier(0.19, 1, 0.22, 1)'
      el.style.transform = 'translate(0px, 0px)'
    }

    el.addEventListener('mouseenter', onEnter)
    el.addEventListener('mousemove', onMove)
    el.addEventListener('mouseleave', onLeave)
    return () => {
      el.removeEventListener('mouseenter', onEnter)
      el.removeEventListener('mousemove', onMove)
      el.removeEventListener('mouseleave', onLeave)
    }
  }, [strength])

  return ref
}
