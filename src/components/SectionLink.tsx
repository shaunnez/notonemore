import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { useSite } from '../site'

type Props = { hash: string; className?: string; onClick?: () => void; children: ReactNode }

/** A menu link that scrolls to a section of the home page. It also works from the donate page. */
export function SectionLink({ hash, className, onClick, children }: Props) {
  const { home } = useSite()
  return (
    <Link to={{ pathname: home, hash: `#${hash}` }} className={className} onClick={onClick}>
      {children}
    </Link>
  )
}
