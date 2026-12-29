'use client'

import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

const HOVER_SELECTOR = 'a, button, [data-cursor], input, textarea, [role="button"]'

export default function CustomCursor() {
  const [isHover, setIsHover] = useState(false)
  const [isDown, setIsDown] = useState(false)
  const [hidden, setHidden] = useState(true)
  const [mounted, setMounted] = useState(false)

  // Precise dot tracks the pointer exactly.
  const dotX = useMotionValue(-100)
  const dotY = useMotionValue(-100)

  // Ring trails with a soft spring for the premium "lag" feel.
  const ringXRaw = useMotionValue(-100)
  const ringYRaw = useMotionValue(-100)
  const ringX = useSpring(ringXRaw, { stiffness: 220, damping: 24, mass: 0.45 })
  const ringY = useSpring(ringYRaw, { stiffness: 220, damping: 24, mass: 0.45 })

  useEffect(() => {
    setMounted(true)

    // Skip entirely on touch / coarse pointers — a custom cursor there is noise.
    if (window.matchMedia('(pointer: coarse)').matches) return
    document.documentElement.classList.add('has-cursor')

    const onMove = (e: MouseEvent) => {
      dotX.set(e.clientX)
      dotY.set(e.clientY)
      ringXRaw.set(e.clientX)
      ringYRaw.set(e.clientY)
      setHidden(false)
    }
    const onOver = (e: MouseEvent) => {
      const t = e.target
      if (t instanceof Element && t.closest(HOVER_SELECTOR)) setIsHover(true)
    }
    const onOut = (e: MouseEvent) => {
      const t = e.target
      if (t instanceof Element && t.closest(HOVER_SELECTOR)) setIsHover(false)
    }
    const onDown = () => setIsDown(true)
    const onUp = () => setIsDown(false)
    const onWindowLeave = () => setHidden(true)

    window.addEventListener('mousemove', onMove)
    document.addEventListener('mouseover', onOver)
    document.addEventListener('mouseout', onOut)
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)
    document.documentElement.addEventListener('mouseleave', onWindowLeave)

    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseover', onOver)
      document.removeEventListener('mouseout', onOut)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
      document.documentElement.removeEventListener('mouseleave', onWindowLeave)
      document.documentElement.classList.remove('has-cursor')
    }
  }, [dotX, dotY, ringXRaw, ringYRaw])

  if (!mounted) return null

  const ringClass = [
    'cursor-ring',
    isHover && 'is-hover',
    isDown && 'is-down',
    hidden && 'is-hidden',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <>
      <motion.div className={ringClass} style={{ x: ringX, y: ringY }} aria-hidden />
      <motion.div
        className={`cursor-dot${hidden ? ' is-hidden' : ''}${isHover ? ' is-hover' : ''}`}
        style={{ x: dotX, y: dotY }}
        aria-hidden
      />
    </>
  )
}
