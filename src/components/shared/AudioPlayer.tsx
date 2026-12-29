'use client'

import { useEffect, useRef, useState } from 'react'

function playClickSound() {
  try {
    const ctx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)()
    const oscillator = ctx.createOscillator()
    const gainNode = ctx.createGain()

    oscillator.connect(gainNode)
    gainNode.connect(ctx.destination)

    oscillator.type = 'sine'
    oscillator.frequency.setValueAtTime(880, ctx.currentTime)
    gainNode.gain.setValueAtTime(0.1, ctx.currentTime)
    gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1)

    oscillator.start(ctx.currentTime)
    oscillator.stop(ctx.currentTime + 0.1)
  } catch {
    // Web Audio API not available — fail silently
  }
}

export default function AudioPlayer() {
  const [playing, setPlaying] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    // Replace /audio/lofi.mp3 with your actual lofi audio file placed in public/audio/
    const audio = new Audio('/audio/lofi.mp3')
    audio.loop = true
    audio.volume = 0.35
    audioRef.current = audio

    audio.addEventListener('error', () => {
      // File not found — silent fail; user can add the file later
    })

    return () => {
      audio.pause()
      audio.src = ''
    }
  }, [])

  const toggle = () => {
    playClickSound()
    if (!audioRef.current) return

    if (playing) {
      audioRef.current.pause()
      setPlaying(false)
    } else {
      audioRef.current.play().catch(() => {
        // Autoplay blocked or file missing — fail silently
        setPlaying(false)
      })
      setPlaying(true)
    }
  }

  return (
    <button
      onClick={toggle}
      data-cursor
      aria-label={playing ? 'Pause lofi' : 'Play lofi'}
      style={{
        position: 'fixed',
        bottom: '1.5rem',
        right: '1.5rem',
        zIndex: 9000,
        display: 'flex',
        alignItems: 'center',
        gap: '0.4rem',
        padding: '0.45rem 0.9rem',
        borderRadius: '999px',
        background: 'var(--p-dark)',
        color: '#F0F6F8',
        border: '1px solid rgba(39,183,165,0.3)',
        cursor: 'pointer',
        fontSize: '0.78rem',
        fontWeight: 600,
        backdropFilter: 'blur(8px)',
        transition: 'all 0.2s ease',
        letterSpacing: '0.03em',
      }}
    >
      {playing ? (
        <>
          <WaveformBars />
          <span>⏸ lofi</span>
        </>
      ) : (
        <span>♪ lofi</span>
      )}
    </button>
  )
}

function WaveformBars() {
  return (
    <span
      style={{
        display: 'flex',
        alignItems: 'flex-end',
        gap: '2px',
        height: '14px',
      }}
    >
      {[1, 2, 3].map((i) => (
        <span
          key={i}
          style={{
            width: '3px',
            background: '#27b7a5',
            borderRadius: '1px',
            animation: `waveBar${i} 0.6s ease-in-out infinite alternate`,
            animationDelay: `${i * 0.1}s`,
            height: `${4 + i * 3}px`,
          }}
        />
      ))}
      <style>{`
        @keyframes waveBar1 { from { height: 4px } to { height: 12px } }
        @keyframes waveBar2 { from { height: 8px } to { height: 4px } }
        @keyframes waveBar3 { from { height: 6px } to { height: 14px } }
      `}</style>
    </span>
  )
}
