import { Fern } from '../../../components/Fern'
import { message } from '../../shared/copy'
import { SectionHeading } from '../SectionHeading'

/** "Our message": the statement of why people march. */
export function Message() {
  return (
    <section id="message" className="relative overflow-hidden bg-ink text-white">
      <Fern className="pointer-events-none absolute -right-10 -bottom-12 h-72 w-72 text-white/10" />
      <div className="relative mx-auto max-w-4xl px-6 py-16 lg:py-20">
        <SectionHeading eyebrow="Why we march" title={message.title} light />
        <div className="mt-8 space-y-5 text-xl leading-relaxed">
          {message.intro.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
        <ul className="mt-8 space-y-3 border-l-4 border-crimson pl-6 font-serif text-2xl leading-snug italic">
          {message.marchFor.map((text) => (
            <li key={text}>{text}</li>
          ))}
        </ul>
        <div className="mt-8 space-y-3 text-2xl leading-snug font-semibold">
          {message.closing.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
      </div>
    </section>
  )
}
