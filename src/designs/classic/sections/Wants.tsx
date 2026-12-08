import { wants, wantsIntro } from '../../shared/copy'
import { SectionHeading } from '../SectionHeading'

/** "What we want": the seven demands. */
export function Wants() {
  return (
    <section id="wants" className="bg-white">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:py-20">
        <SectionHeading eyebrow={wantsIntro.eyebrow} title={wantsIntro.title} />
        <p className="mt-6 max-w-3xl text-xl leading-relaxed text-ink sm:text-2xl">{wantsIntro.text}</p>
        <ol className="mt-10 grid gap-5 md:grid-cols-2">
          {wants.map(({ title, text }, i) => (
            <li key={title} className="flex gap-4 rounded-xl bg-cream p-6 text-ink">
              <span
                aria-hidden="true"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-crimson text-lg font-semibold text-white"
              >
                {i + 1}
              </span>
              <div>
                <h3 className="text-lg font-bold tracking-wide text-crimson uppercase">{title}</h3>
                <p className="mt-1 text-lg leading-snug">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
