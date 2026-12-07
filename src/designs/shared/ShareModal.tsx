import { useState } from 'react'
import { Link2, Mail } from 'lucide-react'
import { siFacebook, siWhatsapp, siX } from 'simple-icons'
import { ExternalLink } from '../../components/ExternalLink'
import { Modal } from '../../components/Modal'
import { useSite } from '../../site'
import { shareIntro } from './copy'
import type { ModalTheme } from './modalTypes'

type Props = { theme: ModalTheme; onClose: () => void }

function BrandIcon({ path }: { path: string }) {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" fill="currentColor" aria-hidden="true">
      <path d={path} />
    </svg>
  )
}

/** The "Spread the Word" window: share this page with a ready-made message. */
export function ShareModal({ theme, onClose }: Props) {
  const { home, region } = useSite()
  const [copy, setCopy] = useState<'idle' | 'copied' | 'failed'>('idle')

  const url = `${window.location.origin}${home}`
  const message = `${shareIntro} Join the march on ${region.marchDate}.`
  const encodedUrl = encodeURIComponent(url)
  const encodedMessage = encodeURIComponent(message)

  const platforms = [
    {
      name: 'Facebook',
      icon: <BrandIcon path={siFacebook.path} />,
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    },
    {
      name: 'WhatsApp',
      icon: <BrandIcon path={siWhatsapp.path} />,
      href: `https://wa.me/?text=${encodeURIComponent(`${message} ${url}`)}`,
    },
    {
      name: 'X',
      icon: <BrandIcon path={siX.path} />,
      href: `https://twitter.com/intent/tweet?text=${encodedMessage}&url=${encodedUrl}`,
    },
    {
      name: 'Email',
      icon: <Mail className="h-6 w-6 shrink-0" aria-hidden="true" />,
      href: `mailto:?subject=${encodeURIComponent('Not 1 More: a march for child safety')}&body=${encodeURIComponent(`${message}\n\n${url}`)}`,
    },
  ]

  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(`${message} ${url}`)
      setCopy('copied')
    } catch (error) {
      console.error('The browser refused to copy the message.', error)
      setCopy('failed')
    }
  }

  const tile = `flex cursor-pointer items-center gap-3 px-4 py-3 text-lg font-semibold ${theme.field}`

  return (
    <Modal title="Spread the word" onClose={onClose} panelClass={theme.panel} headingClass={theme.heading}>
      <p className="mt-2 text-lg leading-snug">Share this message with your whānau, friends and community.</p>

      <blockquote className="mt-4 rounded-md bg-black/5 p-4 text-lg leading-snug">
        {message}
        <span className="mt-1 block break-all opacity-80">{url}</span>
      </blockquote>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {platforms.map(({ name, icon, href }) => (
          <ExternalLink key={name} href={href} className={tile}>
            {icon} {name}
          </ExternalLink>
        ))}
      </div>

      <button
        type="button"
        onClick={copyMessage}
        className={`mt-3 flex w-full cursor-pointer items-center justify-center gap-3 px-6 py-3 text-lg ${theme.button}`}
      >
        <Link2 className="h-6 w-6" aria-hidden="true" /> {copy === 'copied' ? 'Copied' : 'Copy the message and link'}
      </button>
      {copy === 'failed' && (
        <p role="alert" className="mt-2 text-lg">
          The copy did not work. Select the message above and copy it.
        </p>
      )}

      <p className="mt-5 text-lg">
        <ExternalLink href={region.facebookUrl} className="underline">
          Follow our Facebook page
        </ExternalLink>
      </p>
    </Modal>
  )
}
