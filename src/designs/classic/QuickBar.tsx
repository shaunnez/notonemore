import { FileText, HeartHandshake, Leaf, MapPin, Users } from 'lucide-react'
import { ExternalLink } from '../../components/ExternalLink'
import { Koru } from '../../components/Koru'
import { SectionLink } from '../../components/SectionLink'
import { links } from '../../links'

const item = 'flex items-center gap-3 lg:px-5 lg:first:pl-0'

/** The bar of shortcuts under "Different voices". */
export function QuickBar() {
  return (
    <nav aria-label="Shortcuts" className="relative overflow-hidden bg-ink text-white">
      <Koru className="pointer-events-none absolute right-0 bottom-0 h-24 text-[#a9cdc9] opacity-30 xl:h-full xl:opacity-100" />
      <div className="relative mx-auto max-w-[90rem] px-6 py-6 xl:pr-60">
        <div className="grid gap-y-5 sm:grid-cols-2 lg:grid-cols-[repeat(5,auto)] lg:divide-x lg:divide-white/25">
        <SectionLink hash="local-marches" className={item}>
          <MapPin className="h-8 w-8 shrink-0" strokeWidth={1.5} aria-hidden="true" />
          <Label title="Find a March" text="In Your Region" />
        </SectionLink>
        <ExternalLink href={links.petition} className={item}>
          <FileText className="h-8 w-8 shrink-0" strokeWidth={1.5} aria-hidden="true" />
          <Label title="Petitions" text="Add your voice" />
        </ExternalLink>
        <SectionLink hash="get-involved" className={item}>
          <Users className="h-8 w-8 shrink-0" strokeWidth={1.5} aria-hidden="true" />
          <Label title="Get Involved" text="Volunteer & support" />
        </SectionLink>
        <SectionLink hash="resources" className={item}>
          <HeartHandshake className="h-8 w-8 shrink-0" strokeWidth={1.5} aria-hidden="true" />
          <Label title="Support & Resources" text="Help, healing & reporting" />
        </SectionLink>
        <SectionLink hash="kaupapa" className={item}>
          <Leaf className="h-8 w-8 shrink-0" strokeWidth={1.5} aria-hidden="true" />
          <Label title="Our Kaupapa" text="& Conduct" />
        </SectionLink>
        </div>
      </div>
    </nav>
  )
}

function Label({ title, text }: { title: string; text: string }) {
  return (
    <span>
      <span className="block text-lg leading-tight font-semibold">{title}</span>
      <span className="block leading-tight text-white/80">{text}</span>
    </span>
  )
}
