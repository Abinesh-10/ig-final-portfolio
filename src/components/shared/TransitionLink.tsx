'use client'

import { usePathname } from 'next/navigation'
import { usePageTransition } from '@/components/shared/PageTransition'
import { useLenis } from '@/components/providers'

type TransitionLinkProps = {
  href: string
  children: React.ReactNode
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'>

const isExternal = (href: string) =>
  /^(https?:|mailto:|tel:)/.test(href) || href.startsWith('//')

export default function TransitionLink({
  href,
  children,
  onClick,
  ...rest
}: TransitionLinkProps) {
  const { navigate } = usePageTransition()
  const lenis = useLenis()
  const pathname = usePathname()

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // Let the browser handle new-tab / modified clicks and external links.
    if (
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      e.button !== 0 ||
      isExternal(href)
    ) {
      onClick?.(e)
      return
    }

    e.preventDefault()
    onClick?.(e)

    const [rawPath, hash] = href.split('#')
    const targetPath = rawPath === '' ? pathname : rawPath

    // Same route → just scroll (to the hash target, or the top).
    if (targetPath === pathname) {
      if (hash) {
        const el = document.getElementById(hash)
        if (el && lenis) lenis.scrollTo(el, { offset: -80 })
        else el?.scrollIntoView({ behavior: 'smooth' })
      } else if (lenis) {
        lenis.scrollTo(0)
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
      return
    }

    // Different route → play the covering-panel transition.
    navigate(href)
  }

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  )
}
