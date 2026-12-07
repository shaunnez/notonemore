import { Spark } from './Sketch'

type Props = { title: string; script: string }

/** A section heading: a bold title with a brush-script line under it. */
export function BrushHeading({ title, script }: Props) {
  return (
    <div className="relative inline-block">
      <Spark className="absolute -top-4 -left-7 h-7 w-7 text-clay" />
      <h2 className="text-4xl font-bold text-forest-deep sm:text-5xl">{title}</h2>
      <p className="-mt-1 ml-10 -rotate-2 font-script text-4xl text-clay sm:ml-24 sm:text-5xl">{script}</p>
    </div>
  )
}
