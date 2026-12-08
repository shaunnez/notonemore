import { story } from '../../shared/copy'
import { SectionHeading } from '../SectionHeading'

/** "How NOT 1 MORE began": the story, with a call to take action. */
export function Story() {
  return (
    <section id="our-story" className="bg-cream text-ink">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-[1fr_1.6fr] lg:py-20">
        <div>
          <SectionHeading eyebrow={story.eyebrow} title={story.title} />
          <img
            src="/images/pohutukawa.jpg"
            alt="Red pōhutukawa flowers against a blue sky"
            className="mt-8 h-72 w-full rounded-xl object-cover lg:sticky lg:top-24"
          />
        </div>
        <div className="space-y-8 text-xl leading-relaxed">
          {story.parts.map(({ heading, paragraphs }) => (
            <div key={heading ?? 'start'} className="space-y-4">
              {heading && <h3 className="font-serif text-3xl font-bold text-crimson">{heading}</h3>}
              {paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
