import { Phone } from 'lucide-react'
import { helplines, telHref } from '../../shared/helplines'
import { BrushHeading } from '../BrushHeading'

export function About() {
  return (
    <section id="about" className="bg-sage/50">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-2">
        <div>
          <BrushHeading title="About Us" script="Who we are" />
          <p className="mt-6 text-xl leading-relaxed">
            #NotOneMore is a movement of parents, survivors, whānau and supporters from across Aotearoa. We are
            peaceful, and every community is welcome.
          </p>
          <p className="mt-4 rounded-2xl border-2 border-dashed border-forest/30 p-4 text-lg">
            [The organisers add their story here: who started the movement, and why.]
          </p>
          <img
            src="/images/beach-pohutukawa-tree.jpg"
            alt="A pōhutukawa tree beside a sandy beach"
            className="mt-6 h-56 w-full rounded-[2rem_1rem_2.5rem_1rem] object-cover"
          />
        </div>

        <div className="rounded-2xl bg-white/70 p-8">
          <h3 className="text-3xl font-bold text-forest-deep">Need help now?</h3>
          <p className="mt-3 rounded-xl bg-clay px-5 py-3 text-lg font-semibold text-parchment">
            If you or a child are in immediate danger, call{' '}
            <a href="tel:111" className="underline">
              111
            </a>{' '}
            and ask for the Police.
          </p>
          <ul className="mt-5 divide-y-2 divide-forest/10">
            {helplines.map(({ name, who, phone, text }) => (
              <li key={name} className="py-4">
                <h4 className="text-xl font-bold text-forest-deep">{name}</h4>
                <p className="text-lg leading-snug">{who}</p>
                <p className="mt-1 flex flex-wrap items-center gap-x-3 text-lg">
                  <a href={telHref(phone)} className="flex items-center gap-2 text-xl font-bold text-clay-dark">
                    <Phone className="h-5 w-5" aria-hidden="true" /> {phone}
                  </a>
                  {text && <span>or text {text}</span>}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
