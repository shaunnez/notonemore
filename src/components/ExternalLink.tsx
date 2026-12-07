import type { ReactNode } from 'react'

type Props = { href: string; className?: string; children: ReactNode }

/** A link to another site. If the URL is not set yet, it shows a "coming soon" state. */
export function ExternalLink({ href, className = '', children }: Props) {
  if (!href) {
    return (
      <span className={`${className} cursor-not-allowed`} title="Link coming soon" aria-disabled="true">
        {children}
      </span>
    )
  }
  const newTab = href.startsWith('http')
  return (
    <a href={href} className={className} target={newTab ? '_blank' : undefined} rel={newTab ? 'noreferrer' : undefined}>
      {children}
    </a>
  )
}
