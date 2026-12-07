import { Spark } from '../Sketch'

// Placeholders. The organisers supply real stories, each with the consent of the person.
const stories = ['Story 1', 'Story 2', 'Story 3']

export function Stories() {
  return (
    <section id="stories" className="mx-auto max-w-7xl px-6 py-16">
      <div className="flex items-center gap-6">
        <div className="h-0.5 grow bg-forest/40" />
        <h2 className="relative text-4xl font-bold text-forest-deep sm:text-5xl">
          Voices for Change
          <Spark className="absolute -top-5 -right-8 h-7 w-7 -scale-x-100 text-clay" />
        </h2>
        <div className="h-0.5 grow bg-forest/40" />
      </div>
      <p className="mx-auto mt-5 max-w-2xl text-center text-xl leading-relaxed">
        Survivors, whānau and supporters tell us why this movement matters to them.
      </p>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {stories.map((story) => (
          <figure key={story} className="rounded-2xl border-2 border-dashed border-forest/30 p-6">
            <span className="font-script text-6xl leading-none text-clay">“</span>
            <blockquote className="text-lg leading-snug">
              [{story} to come. The organisers supply the words and the name, with consent.]
            </blockquote>
          </figure>
        ))}
      </div>
    </section>
  )
}
