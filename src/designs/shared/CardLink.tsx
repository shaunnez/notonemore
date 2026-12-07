import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ExternalLink } from '../../components/ExternalLink'
import { links } from '../../links'
import { useSite } from '../../site'
import type { Action } from './getInvolved'

type CardLinkProps = { action: Action; className?: string; children: ReactNode }

/** Wraps a card in the correct link for its action. */
export function CardLink({ action, className, children }: CardLinkProps) {
  const { donate, region } = useSite()
  if (action === 'donate') {
    return (
      <Link to={donate} className={className}>
        {children}
      </Link>
    )
  }
  const contact = links.contactEmail ? `mailto:${links.contactEmail}` : ''
  return (
    <ExternalLink href={action === 'share' ? region.facebookUrl : contact} className={className}>
      {children}
    </ExternalLink>
  )
}
