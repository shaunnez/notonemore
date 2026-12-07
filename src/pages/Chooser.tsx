import { Link } from 'react-router-dom'

const designs = [
  {
    path: '/design-1',
    title: 'Design 1',
    text: '“Not 1 More” with a landscape photo hero, a dark teal header and red buttons.',
  },
  {
    path: '/design-2',
    title: 'Design 2',
    text: '“#NotOneMore” with a cream background, brush lettering and hand-drawn details.',
  },
  {
    path: '/design-3',
    title: 'Design 3',
    text: 'Design 1 with the fern logo and the “People’s Movement” photo band.',
  },
]

/** The first page during the design review. It links to each design. */
export function Chooser() {
  return (
    <main className="min-h-screen bg-cream px-6 py-16 font-sans text-ink">
      <div className="mx-auto max-w-5xl">
        <h1 className="font-serif text-5xl font-bold">Not 1 More: design previews</h1>
        <p className="mt-4 max-w-2xl text-xl leading-relaxed">
          Open each design. The menu links scroll to each section. The text is draft copy and the photos are stock
          photos.
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {designs.map(({ path, title, text }) => (
            <div key={path} className="flex flex-col rounded-xl bg-white p-6 shadow-sm">
              <h2 className="font-serif text-3xl font-bold">{title}</h2>
              <p className="mt-2 grow text-lg leading-snug">{text}</p>
              <Link to={path} className="mt-5 rounded-md bg-ink px-5 py-2.5 text-center text-lg text-white hover:bg-ink-deep">
                Open {title.toLowerCase()}
              </Link>
              <Link to={`${path}/donate`} className="mt-3 text-center text-lg underline">
                Donate page
              </Link>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
