import { Heart, Scale, ShieldCheck, Users } from 'lucide-react'
import { SectionLink } from '../../components/SectionLink'

const quickLinks = [
  { hash: 'why', icon: ShieldCheck, title: 'Our Why', text: 'The change we need and why it matters.' },
  { hash: 'wants', icon: Scale, title: 'Our Wants', text: 'The key actions we’re calling for.' },
  { hash: 'get-involved', icon: Users, title: 'Get Involved', text: 'March, volunteer, share and support.' },
  { hash: 'resources', icon: Heart, title: 'Resources', text: 'Support, information and safe pathways.', accent: true },
]

/** The four shortcut tiles under the hero. */
export function QuickLinks() {
  return (
    <div className="bg-cream">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-8 px-6 py-8 lg:grid-cols-4 lg:divide-x lg:divide-ink/15">
        {quickLinks.map(({ hash, icon: Icon, title, text, accent }) => (
          <SectionLink key={hash} hash={hash} className="group block px-4 text-center text-ink">
            <Icon
              className={`mx-auto h-11 w-11 ${accent ? 'text-crimson' : ''}`}
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <span className="mt-2 block font-serif text-2xl font-bold group-hover:underline sm:text-3xl">{title}</span>
            <span className="mx-auto mt-1 block max-w-52 text-lg leading-snug">{text}</span>
          </SectionLink>
        ))}
      </div>
    </div>
  )
}
